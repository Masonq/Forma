// Battle screen: replays server events, 3D dice throw, dice-to-slot assignment, hand of cards, live polling.
import gsap from 'gsap'
import { t, getLang } from './i18n.js'
import { CT, cardHTML, cardAHTML, cname, ename, enemyArt, avaArt, art, effects, effText, AV as AV_ } from './cards.js'
import { sfx } from './sfx.js'
import { api, toast, errToast, haptic, S, setState, rwHTML, esc, showCards, UI, fitN } from './main.js'
import { setSound, soundOn } from './sfx.js'
import { createDice, faceURL } from './dice3d.js'

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const wait = ms => new Promise(r => setTimeout(r, ms))
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }
export const die3 = v => `<img class="d3" src="${faceURL(v)}" alt="${v}">`
export const die2 = v => `<span class="d2">${Array.from({ length: 9 }, (_, i) => `<i${PIPS[v]?.includes(i) ? ' class="p"' : ''}></i>`).join('')}</span>`
const INTENT_ICO = { atk: 'sword', aoe: 'swords', def: 'shield', heal: 'heart', buff: 'up', poison: 'drop', weak: 'down' }

const U3 = n => art('ui3/' + n)
let B = null      // current battle controller

export function openBattle(bid, view, onEnd) {
  if (B) B.destroy()
  B = new Battle(bid, view, onEnd); window.__B = B
}

class Battle {
  constructor(bid, v, onEnd) {
    this.bid = bid; this.onEnd = onEnd; this.v = v; this.bornAt = Date.now(); this.lastE = 0; this.busy = false; this.alive = true
    this.slots = [0, 2, 1]          // dice index in [attack, defense, resource]
    this.sel = -1; this.cardSel = -1; this.tgt = -1; this.thrown = false; this.thrownTurn = -1
    this.el = document.createElement('div'); this.el.className = 'battle b3'
    const slot = (k, i) => `<button class="slot3 s3-${k}" data-s="${i}"><span class="tok" data-s="${i}"></span><b class="s3-l"></b></button>`
    this.el.innerHTML = `
      <div class="b3-zone" id="bTop">
        <div class="b3-tbar">
          <span class="b3-ava"><img class="b3-pic" src="${avaArt(S.st.ava)}" onerror="this.remove()"><img class="b3-ring" src="${U3('b_ava.png')}"></span>
          <div class="b3-plq"><img src="${U3('b_plaque.webp')}"><b id="bRound"></b><small id="bTimer"></small></div>
          <button class="b3-flag" id="bSur"><img src="${U3('b_flag.webp')}"></button>
        </div>
        <div class="b3-foes" id="bFoes"></div>
        <div class="b3-allies" id="bAllies"></div>
      </div>
      <div class="b3-pan">
        <div class="b3-tray" id="bTray"><div class="tray-hint" id="bHint"><i class="hand"></i><span>${t('throw_hint')}</span></div></div>
        <button class="b3-rr" id="bRe"><img src="${U3('b_reroll.webp')}"><b></b></button>
        <div class="b3-me" id="bMe"></div>
        ${slot('attack', 0)}${slot('defense', 1)}${slot('resource', 2)}
        <div class="b3-hand" id="bHand"></div>
        <button class="b3-act" id="bAct"><b id="bActL"></b></button>
      </div>
      <div class="b-turn" id="bTurn"></div>
      <div class="b-peek" id="bPeek"></div>
      <div class="b-tip" id="bTip"></div>`
    document.body.appendChild(this.el)
    document.body.classList.add('in-battle')
    this.D3 = createDice($('#bTray', this.el), {
      n: 3, onClack: v => sfx.clack(v), onPower: () => { haptic('heavy'); this.el.classList.add('pw'); setTimeout(() => this.el.classList.remove('pw'), 500) },
    })
    this.onResize = () => { const r = $('#bTray', this.el).getBoundingClientRect(); this.D3.resize(Math.max(1, r.width), Math.max(1, r.height), Math.round(r.height * .7)) }
    addEventListener('resize', this.onResize); this.onResize(); this.D3.rest([1, 2, 3].map(() => 1 + Math.floor(Math.random() * 6)))
    this.bindTray()
    $('#bSur', this.el).onclick = () => this.surrender()
    $('#bAct', this.el).onclick = () => this.mainAction()
    $('#bRe', this.el).onclick = () => this.reroll()
    this.timer = setInterval(() => this.tick(), 500)
    // first paint: no replay of old events, just the current state
    this.lastE = v.e; this.D = JSON.parse(JSON.stringify(v.f))
    this.render(true)
    gsap.fromTo(this.el, { opacity: 0 }, { opacity: 1, duration: .3 })
    this.after()
  }

  destroy() {
    this.alive = false; clearInterval(this.timer); removeEventListener('resize', this.onResize)
    this.el.remove(); document.body.classList.remove('in-battle'); if (B === this) B = null
  }

  get me() { return this.v.f[this.v.me] }
  get myTurn() { return this.v.turn === this.v.me && !this.v.over }
  foes() { return this.v.f.filter(f => f.team !== this.me.team) }
  allies() { return this.v.f.filter(f => f.team === this.me.team && f.i !== this.v.me) }
  fd(i) { return this.D[i] }

  // ---------------- rendering ----------------
  render(first) {
    const v = this.v
    $('#bRound', this.el).textContent = `${t('round')} ${v.round}`
    this.renderFoes(); this.renderMe(); this.renderZone(); this.renderHand(); this.renderBtns()
  }

  fighterName(f) { return f.kind === 'mob' ? ename(f.mob) : f.name }

  statusHTML(st) {
    return Object.entries(st || {}).filter(([, n]) => n).map(([k, n]) => `<span class="st st-${k}" title="${t('st_' + k)}"><i></i>${k === 'boost' ? '×2' : n}</span>`).join('')
  }

  renderFoes() {
    const foes = this.foes(), many = foes.length > 1
    const alive = foes.filter(f => this.fd(f.i).hp > 0)
    if (this.tgt < 0 || !alive.find(f => f.i === this.tgt)) this.tgt = alive.length ? alive.reduce((a, b) => this.fd(a.i).hp <= this.fd(b.i).hp ? a : b).i : -1
    const box = $('#bFoes', this.el); box.className = 'b3-foes n' + Math.min(3, foes.length)
    box.innerHTML = foes.map((f, k) => {
      const d = this.fd(f.i), mob = f.kind === 'mob', dead = d.hp <= 0
      const img = mob ? enemyArt(f.mob) : avaArt(f.ava)
      const it = mob && !dead ? `<div class="f3-int it-${f.intent[0]}"><img src="${U3('b_intent.webp')}"><i class="ii ii-${INTENT_ICO[f.intent[0]]}"></i>${['atk', 'aoe', 'def', 'heal', 'poison', 'buff', 'weak'].includes(f.intent[0]) ? `<b>${f.intent[1]}</b>` : ''}</div>` : ''
      const dz = (d.dice || f.dice || []).filter(x => x > 0)
      const pv = !mob ? `<div class="f3-pv">${dz.map(x => die3(x)).join('')}<span class="f3-mh"><i class="mi"></i>${d.mana ?? f.mana}<i class="hi"></i>${f.nh}</span></div>` : ''
      const isT = many && f.i === this.tgt && !dead
      return `<div class="foe3${mob ? '' : ' plr'}${f.boss ? ' boss' : ''}${dead ? ' dead' : ''}${isT ? ' tgt' : ''}${this.v.turn === f.i ? ' act' : ''}" data-i="${f.i}" style="--k:${k}">
        <div class="f3-art"><img src="${img}" onerror="this.remove()"></div>${it}${pv}
        <div class="f3-sts">${this.statusHTML(d.st)}</div>
        <div class="f3-name"><img src="${U3('b_name.webp')}"><b style="--nf:${this.fighterName(f).length > 13 ? 19 : this.fighterName(f).length > 10 ? 22 : 25}">${esc(this.fighterName(f))}</b></div>
        <div class="f3-hp"><img src="${U3('b_ehp.webp')}"><i style="width:calc(${Math.max(0, d.hp / f.mx) * 438} * var(--q))"></i><span>${Math.max(0, d.hp)} / ${f.mx}</span>${d.arm ? `<em>${d.arm}</em>` : ''}</div>
      </div>`
    }).join('')
    $$('.foe3', this.el).forEach(el => el.onclick = () => {
      const i = +el.dataset.i; if (this.fd(i).hp <= 0 || !many) return
      this.tgt = i; sfx.tap(); this.renderFoes()
    })
  }

  renderMe() {
    const f = this.me, d = this.fd(f.i)
    const mana = this.myTurn ? f.mana : 0
    $('#bMe', this.el).innerHTML = `<i class="m3-fill" style="width:calc(${Math.max(0, d.hp / f.mx) * 337} * var(--v))"></i><b class="m3-hp">${Math.max(0, d.hp)} / ${f.mx}</b>
      <b class="m3-arm armor">${d.arm}</b><b class="m3-mana mana">${mana}</b><div class="m3-sts">${this.statusHTML(d.st)}</div>`
    $('#bAllies', this.el).innerHTML = this.allies().map(a => { const x = this.fd(a.i); return `<div class="ally3${x.hp <= 0 ? ' dead' : ''}${this.v.turn === a.i ? ' act' : ''}" data-i="${a.i}"><span class="a3-ava"><img src="${avaArt(a.ava)}" onerror="this.remove()"></span><span class="a3-t"><b>${esc(a.name)}</b><span class="a3-hp"><i style="width:${Math.max(0, x.hp / a.mx * 100)}%"></i></span></span><small>${Math.max(0, x.hp)}</small></div>` }).join('')
  }

  renderZone() {
    const f = this.me, myTurn = this.myTurn, roll = myTurn && this.v.phase === 'roll'
    const showTray = roll && !this.thrown
    this.el.classList.toggle('throw', showTray)
    $('#bHint', this.el).style.display = showTray ? '' : 'none'
    if (showTray && this.D3.mode === 'rest' && this.restedFor !== this.turnKey()) { this.D3.rest([0, 0, 0].map(() => 1 + Math.floor(Math.random() * 6))); this.restedFor = this.turnKey() }
    const dice = f.dice || [1, 1, 1]
    this.el.classList.toggle('live', roll && this.thrown); this.el.classList.toggle('used', myTurn && this.v.phase === 'act')
    $$('.slot3', this.el).forEach((sl, s) => {
      const tok = $('.tok', sl), k = this.slots[s]
      const has = (roll && this.thrown) || (myTurn && this.v.phase === 'act')
      tok.innerHTML = has ? die3(dice[k]) : ''
      sl.classList.toggle('sel', roll && has && this.sel === s); sl.classList.toggle('has', has)
      $('.s3-l', sl).innerHTML = has ? this.preview(s, dice[k]) : t(['attack', 'defense', 'resource'][s])
      sl.onclick = () => this.tapToken(s)
    })
  }

  preview(s, val) {
    const st = this.fd(this.me.i).st || {}
    if (s === 0) { let a = val * (st.boost ? 2 : 1) + (st.atkplus || 0); const dc = this.me.dice; if (dc[0] === dc[1] && dc[1] === dc[2]) a = Math.floor(a * 1.5) + 2; return `${t('attack')} <em>${a}</em>` }
    if (s === 1) return `${t('defense')} <em>+${val}</em>`
    return `${t('resource')} <em>+${val}</em>`
  }

  renderHand() {
    const f = this.me, hand = f.hand || [], mana = this.myTurn ? f.mana : 0
    const el = $('#bHand', this.el)
    const n = hand.length, mid = (n - 1) / 2, st = n > 1 ? Math.min(140, 660 / (n - 1)) : 0
    el.innerHTML = hand.map((h, k) => {
      const c = CT.cards[h.c], ok = this.myTurn && c.cost <= mana && !this.busy
      const rot = (k - mid) * 3, y = Math.abs(k - mid) * Math.abs(k - mid) * 4
      const L = 432 - 64 + (k - mid) * st
      return `<div class="hc${ok ? ' ok' : ''}${this.cardSel === k ? ' sel' : ''}" data-k="${k}" style="left:calc(${L} * var(--v));--r:${rot}deg;--y:${y};--z:${k}">${cardAHTML(h.c, { lv: h.lv })}</div>`
    }).join('')
    el.style.setProperty('--n', n)
    $$('.hc', el).forEach(c => c.onclick = () => this.tapCard(+c.dataset.k))
    this.renderPeek()
  }

  renderPeek() {
    const pk = $('#bPeek', this.el), k = this.cardSel, h = this.me.hand?.[k]
    if (k < 0 || !h) { pk.classList.remove('on'); pk.innerHTML = ''; return }
    const c = CT.cards[h.c], ok = this.myTurn && c.cost <= this.me.mana
    pk.innerHTML = `<div class="pk-card">${cardHTML(h.c, { lv: h.lv })}</div>
      <div class="pk-act"><button class="btn dim" data-a="x">${t('close')}</button>
      ${this.myTurn ? `<button class="btn ${ok ? 'gold' : 'dim'}" data-a="play" ${ok ? '' : 'disabled'}>${ok ? t('play_card') : t('not_enough_mana')}</button>` : ''}</div>`
    pk.classList.add('on')
    pk.onclick = e => { if (e.target === pk) { this.cardSel = -1; this.renderHand() } }
    $('[data-a="x"]', pk).onclick = () => { this.cardSel = -1; sfx.tap(); this.renderHand() }
    const p = $('[data-a="play"]', pk); if (p) p.onclick = () => this.playCard(k)
  }

  renderBtns() {
    const f = this.me, v = this.v, L = $('#bActL', this.el), P = $('#bAct', this.el), R = $('#bRe', this.el)
    R.style.display = this.myTurn && v.phase === 'roll' && this.thrown && f.rr > 0 ? '' : 'none'
    R.disabled = this.busy; $('b', R).textContent = f.rr; R.classList.toggle('one', this.sel >= 0)
    P.className = 'b3-act'
    const fit = () => { const n = L.textContent.length; P.style.setProperty('--fs', n <= 8 ? 46 : n <= 10 ? 37 : n <= 13 ? 32 : 27) }
    queueMicrotask(fit)
    if (v.over) { L.textContent = ''; P.disabled = true; return }
    if (!this.myTurn) { const cur = v.f[v.turn]; L.textContent = cur?.team === f.team ? t('ally_turn') : t('enemy_turn'); P.disabled = true; P.classList.add('waiting'); return }
    P.disabled = this.busy
    if (v.phase === 'roll' && !this.thrown) { L.textContent = t('tap_throw'); return }
    if (v.phase === 'roll') { L.textContent = t('commit'); return }
    L.textContent = t('end_turn'); P.classList.add('end')
  }
  mainAction() {
    const v = this.v; if (!this.myTurn || this.busy || v.over) return
    if (v.phase === 'roll' && !this.thrown) return this.autoThrow()
    if (v.phase === 'roll') return this.commit()
    return this.endTurn()
  }

  tick() {
    const v = this.v, el = $('#bTimer', this.el)
    if (!v || v.over || !v.dl) { el.textContent = ''; return }
    const cur = v.f[v.turn]
    if (!cur || cur.kind !== 'human') { el.textContent = ''; return }
    const left = Math.max(0, Math.round(v.dl - Date.now() / 1000 + this.skew))
    el.textContent = left > 0 ? `⌛ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : ''; el.classList.toggle('low', left <= 10)
  }
  get skew() { return this._skew ?? 0 }

  // ---------------- tray / throw ----------------
  bindTray() {
    const tray = $('#bTray', this.el)
    let down = false
    tray.addEventListener('pointerdown', e => {
      if (!this.canThrow()) return
      down = true; tray.setPointerCapture(e.pointerId); this.D3.grab(e.clientX, e.clientY); sfx.dice(); $('#bHint', this.el).style.display = 'none'
    })
    tray.addEventListener('pointermove', e => { if (down) this.D3.move(e.clientX, e.clientY) })
    const up = () => { if (!down) return; down = false; const tops = this.D3.release(); if (tops) this.landed() }
    tray.addEventListener('pointerup', up); tray.addEventListener('pointercancel', up)
  }
  canThrow() { return this.myTurn && this.v.phase === 'roll' && !this.thrown && !this.busy && this.D3.mode !== 'fly' }
  autoThrow() { if (!this.canThrow()) return; sfx.dice(); $('#bHint', this.el).style.display = 'none'; if (this.D3.throwAuto()) this.landed() }
  async landed() {
    this.busy = true; this.renderBtns()
    this.D3.setResult(this.me.dice)
    await this.D3.done()
    this.thrown = true; this.thrownTurn = this.turnKey()
    this.autoSlots()
    await this.flyTokens()
    this.busy = false; this.render()
    this.tip(2)
  }
  turnKey() { return this.v.round + ':' + this.v.turn }
  autoSlots() {
    const d = this.me.dice, o = [0, 1, 2].sort((a, b) => d[b] - d[a])
    const low = this.fd(this.me.i).hp < this.me.mx * .35
    this.slots = low ? [o[1], o[0], o[2]] : [o[0], o[2], o[1]]
  }
  async flyTokens() {
    const tray = $('#bTray', this.el).getBoundingClientRect(), pos = this.D3.screenPos()
    const fl = []
    this.slots.forEach((k, s) => {
      const tok = $(`.tok[data-s="${s}"]`, this.el).getBoundingClientRect()
      const e = document.createElement('div'); e.className = 'flytok'; e.innerHTML = die3(this.me.dice[k]); document.body.appendChild(e)
      const sz = tok.width
      gsap.set(e, { left: tray.left + pos[k].x - sz / 2, top: tray.top + pos[k].y - sz / 2, width: sz, height: sz, rotation: -20 + Math.random() * 40 })
      fl.push(gsap.to(e, { left: tok.left, top: tok.top, rotation: 0, duration: .45, delay: .08 * s, ease: 'power3.inOut', onComplete: () => e.remove() }))
    })
    await wait(600)
  }

  tapToken(s) {
    if (!this.myTurn || this.v.phase !== 'roll' || !this.thrown || this.busy) return
    sfx.tap()
    if (this.sel < 0) { this.sel = s }
    else if (this.sel === s) { this.sel = -1 }
    else { const a = this.slots[this.sel]; this.slots[this.sel] = this.slots[s]; this.slots[s] = a; this.sel = -1; haptic() }
    this.renderZone(); this.renderBtns()
  }

  // ---------------- actions ----------------
  async send(op, extra = {}) {
    this.busy = true; this.renderBtns(); this.renderHand()
    try {
      const v = await api('battle/act', { bid: this.bid, op, tgt: this.tgt, ...extra })
      await this.apply(v)
    } catch (e) {
      errToast(e)
      try { await this.apply(await api('battle/get', { bid: this.bid, seq: -9 })) } catch (x) {}
    }
    this.busy = false; if (this.alive) this.render()
    this.after()
  }
  async reroll() {
    if (this.me.rr <= 0) return
    const keep = [true, true, true]
    if (this.sel >= 0) keep[this.slots[this.sel]] = false; else keep.fill(false)
    this.sel = -1; this.busy = true; this.renderBtns()
    let v
    try { v = await api('battle/act', { bid: this.bid, op: 'reroll', keep }) } catch (e) { this.busy = false; this.render(); return errToast(e) }
    // visual re-throw of the dice that changed
    sfx.dice()
    this.lastE = v.e; this.v = v; this.D = JSON.parse(JSON.stringify(v.f))
    if (this.D3.throwAuto()) { this.D3.setResult(v.f[v.me].dice); await this.D3.done() }
    await this.flyTokens(); this.busy = false; this.render()
  }
  commit() {
    sfx.tap(); haptic('medium')
    this.send('commit', { slots: { a: this.slots[0], d: this.slots[1], r: this.slots[2] } })
    this.tip(3)
  }
  tapCard(k) {
    sfx.tap()
    this.cardSel = this.cardSel === k ? -1 : k; this.renderHand()
  }
  playCard(k) {
    const h = this.me.hand[k]; if (!h) return
    this.cardSel = -1
    const el = $(`.hc[data-k="${k}"]`, this.el)
    if (el) gsap.to(el, { y: -160, scale: 1.25, opacity: 0, duration: .3 })
    haptic('medium')
    this.send('play', { k })
  }
  endTurn() { sfx.tap(); this.cardSel = -1; this.tip(0); this.send('end') }
  surrender() {
    if (this.v.over) return
    const o = document.createElement('div'); o.className = 'ov confirm'
    o.innerHTML = `<div class="sh"><h2>${t('surrender_q')}</h2><div class="row"><button class="btn dim" data-n>${t('no')}</button><button class="btn red" data-y>${t('yes')}</button></div></div>`
    document.body.appendChild(o)
    o.onclick = e => { if (e.target === o || e.target.closest('[data-n]')) o.remove() }
    $('[data-y]', o).onclick = () => { o.remove(); this.send('surrender') }
  }

  // ---------------- applying server views ----------------
  async apply(v) {
    if (!this.alive) return
    this._skew = v.now - Date.now() / 1000
    const evs = (v.ev || []).filter(e => e.e > this.lastE)
    const prevTurnKey = this.turnKey()
    this.v = { ...this.v, f: this.v.f.map(f => ({ ...f, ...(v.f[f.i] || {}) })) }   // hands/dice update; hp replayed below
    for (const e of evs) { if (!this.alive) return; await this.play(e, v) }
    this.lastE = v.e; this.v = v; this.D = JSON.parse(JSON.stringify(v.f))
    if (this.thrownTurn !== this.turnKey() || v.phase !== 'roll') this.thrown = false
    if (this.turnKey() !== prevTurnKey && this.myTurn) this.turnBanner(t('your_turn'))
    this.render()
    if (v.over) this.finish(v)
  }

  // poll while others act
  async after() {
    while (this.alive && !this.v.over && !this.myTurn) {
      try { const v = await api('battle/get', { bid: this.bid, seq: this.v.seq }); if (!this.alive) return; await this.apply(v) }
      catch (e) { await wait(1500) }
    }
    if (this.alive && this.myTurn && this.v.phase === 'roll' && !this.thrown) this.tip(1)
  }

  fEl(i) { return this.el.querySelector(`.foe3[data-i="${i}"], .ally3[data-i="${i}"]`) || (i === this.v.me ? $('#bMe', this.el) : null) }

  float(i, txt, cls) {
    const host = this.fEl(i); if (!host) return
    const r = host.getBoundingClientRect(), e = document.createElement('div'); e.className = 'fnum ' + cls; e.textContent = txt
    document.body.appendChild(e)
    gsap.set(e, { left: r.left + r.width / 2, top: r.top + r.height * (i === this.v.me ? .1 : .4) })
    gsap.fromTo(e, { y: 0, scale: .6, opacity: 0 }, { y: -50, scale: 1, opacity: 1, duration: .35, ease: 'back.out(2)' })
    gsap.to(e, { opacity: 0, y: -80, delay: .7, duration: .35, onComplete: () => e.remove() })
  }
  shake(i, k = 1) {
    const el = this.fEl(i); if (!el) return
    gsap.fromTo(el, { x: 0 }, { x: 0, duration: .4, ease: 'none', keyframes: { x: [0, -8 * k, 7 * k, -5 * k, 3 * k, 0] } })
    el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit')
  }
  lunge(i) {
    const el = this.fEl(i); if (!el) return
    const up = this.D[i].team !== this.me.team
    gsap.fromTo(el, { y: 0, scale: 1 }, { y: up ? 26 : -18, scale: 1.06, duration: .16, yoyo: true, repeat: 1, ease: 'power2.in' })
  }
  showPlayed(i, cid, lv) {
    const e = document.createElement('div'); e.className = 'played'
    e.innerHTML = `<small>${esc(this.fighterName(this.v.f[i]))} ${t('opp_played')}</small>${cardHTML(cid, { lv })}`
    this.el.appendChild(e)
    gsap.fromTo(e, { scale: .5, opacity: 0, y: -40 }, { scale: 1, opacity: 1, y: 0, duration: .3, ease: 'back.out(1.7)' })
    gsap.to(e, { opacity: 0, scale: .8, delay: 1.1, duration: .25, onComplete: () => e.remove() })
  }

  async play(e, final) {
    const D = this.D, me = this.v.me
    switch (e.t) {
      case 'turn': {
        if (e.i !== me) { this.v.turn = e.i; this.renderFoes(); this.renderBtns() }
        await wait(e.i === me ? 50 : 250); break
      }
      case 'roll': {
        if (e.i !== me) { D[e.i].dice = e.dice; this.renderFoes(); sfx.dice(); await wait(450) }
        break
      }
      case 'commit': {
        if (e.i === me) { if (e.fate) { this.turnBanner(t('fate'), 'fate'); sfx.big() } }
        else { this.lunge(e.i); await wait(200) }
        break
      }
      case 'card': {
        if (e.i !== me) { this.showPlayed(e.i, e.c, e.lv); sfx.hop(); await wait(900) }
        else { sfx.hop(); await wait(150) }
        D[e.i].mana = e.mana; break
      }
      case 'intent': { this.lunge(e.i); await wait(220); break }
      case 'dmg': case 'poison': case 'self': {
        const d = D[e.d]; d.hp = e.hp; d.arm = e.arm
        if (e.n || e.bl) {
          if (e.t === 'dmg') { sfx.boom(); if (e.d === me) haptic('heavy') } else sfx.fail()
          this.shake(e.d, e.n > 10 ? 1.6 : 1)
          if (e.bl) this.float(e.d, '🛡' + e.bl, 'bl')
          if (e.n) setTimeout(() => this.float(e.d, '-' + e.n, e.t === 'poison' ? 'po' : 'dm'), e.bl ? 180 : 0)
          if (e.d === me && e.n) { this.el.classList.remove('hurt'); void this.el.offsetWidth; this.el.classList.add('hurt') }
        }
        this.renderFoes(); this.renderMe(); await wait(380); break
      }
      case 'heal': { D[e.d].hp = e.hp; this.float(e.d, '+' + e.n, 'he'); sfx.build(); this.renderFoes(); this.renderMe(); await wait(300); break }
      case 'arm': { D[e.d].arm = e.arm; this.float(e.d, '+' + e.n + '🛡', 'bl'); sfx.shield(); this.renderFoes(); this.renderMe(); await wait(260); break }
      case 'st': { D[e.d].st = { ...(D[e.d].st || {}) }; if (e.k === 'cleanse') { delete D[e.d].st.poison; delete D[e.d].st.weak } else D[e.d].st[e.k] = e.n; this.float(e.d, t('st_' + e.k) || '✦', 'st'); this.renderFoes(); this.renderMe(); await wait(260); break }
      case 'mana': { D[e.i].mana = e.n; if (e.i === me) { this.me.mana = e.n; this.renderMe(); this.manaPop() } break }
      case 'die': { const el = this.fEl(e.d); if (el) { el.classList.add('dying'); sfx.boom() } await wait(500); break }
      case 'end': break
      case 'over': break
    }
  }
  manaPop() { const m = $('#bMe .m3-mana', this.el); if (m) gsap.fromTo(m, { scale: 1.4 }, { scale: 1, duration: .35, ease: 'back.out(3)' }) }

  turnBanner(txt, cls = '') {
    const b = $('#bTurn', this.el); b.className = 'b-turn on ' + cls; b.textContent = txt
    gsap.fromTo(b, { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, duration: .3, ease: 'back.out(2)' })
    gsap.to(b, { opacity: 0, delay: 1, duration: .3, onComplete: () => b.className = 'b-turn' })
  }

  tip(n) {
    const box = $('#bTip', this.el)
    if (!n || S.st.tut >= 4) { box.classList.remove('on'); return }
    if (n <= S.st.tut) return
    box.innerHTML = `<p>${t('tut' + n)}</p><button>${t('ok')}</button>`; box.classList.add('on')
    $('button', box).onclick = () => { box.classList.remove('on'); S.st.tut = n; api('tut', { t: n }).catch(() => {}) }
  }

  finish(v) {
    if (this.done) return; this.done = true
    const win = v.over.win === this.me.team
    setTimeout(async () => {
      let rw = v.rw
      for (let k = 0; !rw && k < 4; k++) { await wait(500); try { rw = (await api('battle/get', { bid: this.bid, seq: -9 })).rw } catch (e) {} }
      rw = rw || {}
      let st = S.st; try { st = await api('state'); setState(st) } catch (e) {}
      win ? sfx.big() : sfx.fail(); haptic(win ? 'heavy' : 'light')
      if (getLang() === 'ru') return this.finishR4(v, win, rw, st, rw.got?.[0])
      const R = CT.ranks, ri = st.rank, next = R[ri + 1], lo = R[ri][0]
      const pct = next ? Math.max(0, Math.min(100, (st.rating - lo) / (next[0] - lo) * 100)) : 100
      const card = rw.got?.[0], RUx = getLang() === 'ru'
      const o = document.createElement('div'); o.className = 'result ' + (win ? 'win' : 'lose')
      o.innerHTML = `<div class="rs-rays"></div><div class="rs-in">
        ${win && RUx ? `<img class="rs-title" src="${UI('title_win_ru.png')}">` : `<small class="rs-over">${t('match_over')}</small><h1>${win ? t('victory') : t('defeat')}</h1><p class="rs-sub">${win ? t('win_sub') : t('lose_sub')}</p>`}
        ${v.mode === 'boss' && rw.dmg != null ? `<p class="rs-sub">${t('boss_hp')}: −${rw.dmg}</p>` : ''}
        <div class="rs-ph"><i>◆</i>${win ? t('win_rewards') : t('rewards')}<i>◆</i></div>
        <div class="rs-pan">
          <div class="rp gold"><img src="${UI('rw_gold.png')}"><b>+${rw.gold || 0}</b><small>${t('gold')}</small></div>
          <div class="rp xp"><img src="${UI('rw_xp.png')}"><b>+${rw.xp || 0}</b><small>${t('xp')}</small></div>
        </div>
        ${win && st.streak > 1 ? `<p class="rs-streak">🔥 ${t('streak')}: ×${st.streak}</p>` : ''}
        ${card ? `<div class="rs-new">${RUx ? `<img class="rs-ribbon" src="${UI('ribbon_newcard_ru.png')}">` : `<div class="ribbon">${t('new_card')}</div>`}<div class="rs-card">${cardHTML(card, { lv: st.cards[card]?.lv })}</div></div>` : ''}
        ${rw.rating != null ? `<div class="rs-rank"><div class="rr-l"><i class="rk big rk${ri}"></i><small>${CT.ranks[ri][2]}</small></div>
          <div class="rr-m"><b>${st.rating}</b><small>${t('pts')}</small><span class="rr-d ${rw.rating >= 0 ? 'up' : 'dn'}">${rw.rating >= 0 ? '+' : ''}${rw.rating}</span>
          <div class="pbar"><i style="width:${pct}%"></i></div>${next ? `<small class="rr-to">${t('to_rank', { r: next[2], n: next[0] - st.rating })}</small>` : ''}</div>
          ${next ? `<div class="rr-l dim"><i class="rk big rk${ri + 1}"></i><small>${next[2]}</small></div>` : ''}</div>` : ''}
        <div class="rs-btns"><button class="imgbtn" id="rsAgain"><img src="${UI('btn_again' + (RUx ? '_ru' : '') + '.png')}">${RUx ? '' : `<b class="ib-r">${t('again')}</b>`}</button><button class="imgbtn" id="rsOk"><img src="${UI('btn_menu' + (RUx ? '_ru' : '') + '.png')}">${RUx ? '' : `<b class="ib-r">${t('to_menu')}</b>`}</button></div></div>`
      document.body.appendChild(o)
      gsap.fromTo($('h1', o), { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: .55, ease: 'back.out(1.6)' })
      gsap.fromTo($$('.rs-in > *:not(h1)', o), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .35, stagger: .07, delay: .25 })
      const done = again => { o.remove(); this.destroy(); this.onEnd && this.onEnd(v, again) }
      $('#rsOk', o).onclick = () => done(false)
      $('#rsAgain', o).onclick = () => done(true)
    }, 700)
  }

  // result screen per reference r4 (RU): reference background + live overlays at reference pixel coordinates
  finishR4(v, win, rw, st, card) {
    const P = (x, y, w, h) => `left:calc(${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`
    const R = f => `/art/r/${f}?v=${AV_}`
    const sp = n => String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    const pl = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c }
    const RK = CT.ranks, ri = st.rank, next = RK[ri + 1], lo = RK[ri][0], rn = i => RK[i]?.[1] || ''
    const pct = next ? Math.max(0, Math.min(1, (st.rating - lo) / (next[0] - lo))) : 1
    const secs = Math.max(0, Math.round((Date.now() - (this.bornAt || Date.now())) / 1000))
    const mmss = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`
    const own = card && st.cards[card], cr = card && CT.cards[card]?.r
    const rib = card ? (own?.n > 1 ? `КАРТА ×${own.n}` : 'НОВАЯ КАРТА!') : 'КАРТА НЕ ВЫПАЛА'
    const sub = v.mode === 'boss' && rw.dmg != null ? `Урон боссу: −${rw.dmg}` : win ? 'Соперник повержен • Победа одержана!' : 'Судьба отвернулась • Попробуй ещё раз'
    const dr = rw.rating
    const o = document.createElement('div'); o.className = 'rs4 ' + (win ? 'win' : 'lose')
    o.innerHTML = `<div class="rs4-s"><img class="rs4-bg" src="${R(win ? 'rs_win.webp' : 'rs_lose.webp')}" alt="">
      <span class="rs4-ava" style="${P(40, 28, 116, 116)}"><img src="${avaArt(st.ava)}" onerror="this.remove()"></span>
      <b class="rs4-name" style="${P(226, 34, 300, 34)}">${esc(st.name)}</b>
      <b class="rs4-lv" style="${P(66, 154, 82, 34)}">LVL ${st.lvl}</b>
      <b class="rs4-num" style="${P(752, 28, 70, 40)}">${fitN(sp(st.gems), 70, 30)}</b>
      <b class="rs4-num" style="${P(926, 28, 112, 40)}">${fitN(sp(st.gold), 112, 30)}</b>
      ${win ? '' : `<i class="rs4-plate" style="${P(150, 170, 852, 250)}"></i><h1 class="rs4-h" style="${P(150, 210, 852, 170)}">Поражение</h1>`}
      <p class="rs4-sub" style="${P(300, 414, 552, 42)}">${sub}</p>
      <p class="rs4-ph" style="${P(400, 512, 352, 40)}">${win ? 'НАГРАДЫ ЗА ПОБЕДУ' : 'НАГРАДЫ'}</p>
      <b class="rs4-rw g" style="${P(220, 698, 274, 76)}">+${sp(rw.gold || 0)}</b>
      <b class="rs4-rw x" style="${P(640, 698, 274, 76)}">+${sp(rw.xp || 0)}</b>
      <p class="rs4-pill fire" style="${P(306, 824, 182, 36)}">${win ? `Серия побед: ×${Math.max(1, st.streak || 1)}` : 'Серия прервана'}</p>
      <p class="rs4-pill" style="${P(686, 824, 200, 36)}">Время матча: ${mmss}</p>
      <p class="rs4-sm" style="${P(430, 878, 292, 34)}">${card ? t('r_' + cr).toUpperCase() + ' КАРТА' : ''}</p>
      <b class="rs4-rib" style="${P(392, 922, 368, 66)};--fs:${Math.min(54, Math.floor(540 / rib.length))}">${rib}</b>
      <div class="rs4-card" style="${P(401, 1000, 350, 504)}">${card ? cardHTML(card, { lv: own?.lv }) : '<div class="rs4-q"><b>?</b></div>'}</div>
      ${card ? `<p class="rs4-added" style="${P(380, 1526, 392, 40)}">Карта добавлена в коллекцию<i>✓</i></p>` : ''}
      <b class="rs4-rt" style="${P(470, 1610, 212, 70)}">${sp(st.rating)}</b>
      <p class="rs4-rk" style="${P(236, 1694, 180, 36)}">${rn(ri)}</p>
      ${next ? `<p class="rs4-rk" style="${P(726, 1694, 180, 36)}">${rn(ri + 1)}</p>` : ''}
      ${dr != null ? `<b class="rs4-dr${dr < 0 ? ' dn' : ''}" style="${P(864, 1574, 66, 34)}">${dr >= 0 ? '+' : '−'}${Math.abs(dr)}</b>` : ''}
      <i class="rs4-bar" style="${P(228, 1743, Math.max(22, 694 * pct), 22)}"></i>
      <i class="rs4-knob" style="left:calc(${228 + 694 * pct - 22} * var(--u));top:calc(${1754 - 22} * var(--u))"></i>
      <p class="rs4-lo" style="${P(212, 1780, 124, 30)}">${sp(st.rating)}</p>
      ${next ? `<p class="rs4-hi" style="${P(812, 1780, 124, 30)}">${sp(next[0])}</p>
      <p class="rs4-to" style="${P(340, 1778, 472, 34)}">До ранга «${rn(ri + 1)}» осталось ${next[0] - st.rating} ${pl(next[0] - st.rating, 'очко', 'очка', 'очков')}</p>` : ''}
      <p class="rs4-ft" style="${P(372, 1998, 440, 32)}">Кости Судьбы • Сезон: ${t('season_name')}</p>
      <button class="rs4-hit" id="rsAgain" style="${P(178, 1852, 386, 130)}" aria-label="${t('again')}"></button>
      <button class="rs4-hit" id="rsOk" style="${P(632, 1852, 334, 130)}" aria-label="${t('to_menu')}"></button>
    </div>`
    document.body.appendChild(o)
    gsap.fromTo(o, { opacity: 0 }, { opacity: 1, duration: .3 })
    gsap.fromTo($('.rs4-h', o) || $('.rs4-sub', o), { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: .55, ease: 'back.out(1.6)' })
    gsap.fromTo($$('.rs4-rw', o), { scale: .4, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, delay: .3, stagger: .1, ease: 'back.out(2)' })
    gsap.fromTo($('.rs4-card', o), { scale: .5, opacity: 0, y: 40 }, { scale: 1, opacity: 1, y: 0, duration: .55, delay: .55, ease: 'back.out(1.5)' })
    gsap.fromTo([$('.rs4-bar', o), $('.rs4-knob', o)], { opacity: 0 }, { opacity: 1, duration: .4, delay: .8 })
    const done = again => { o.remove(); this.destroy(); this.onEnd && this.onEnd(v, again) }
    $('#rsOk', o).onclick = () => done(false)
    $('#rsAgain', o).onclick = () => done(true)
  }
}
