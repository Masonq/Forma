// Battle screen: replays server events, 3D dice throw, dice-to-slot assignment, hand of cards, live polling.
import gsap from 'gsap'
import { t, getLang } from './i18n.js'
import { CT, cardHTML, cardAHTML, cname, ename, enemyArt, avaArt, art, effects, effText } from './cards.js'
import { sfx } from './sfx.js'
import { api, toast, errToast, haptic, S, setState, rwHTML, esc, showCards, UI } from './main.js'
import { setSound, soundOn } from './sfx.js'
import { createDice } from './dice3d.js'

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const wait = ms => new Promise(r => setTimeout(r, ms))
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }
export const die2 = v => `<span class="d2">${Array.from({ length: 9 }, (_, i) => `<i${PIPS[v]?.includes(i) ? ' class="p"' : ''}></i>`).join('')}</span>`
const INTENT_ICO = { atk: 'sword', aoe: 'swords', def: 'shield', heal: 'heart', buff: 'up', poison: 'drop', weak: 'down' }

let B = null      // current battle controller

export function openBattle(bid, view, onEnd) {
  if (B) B.destroy()
  B = new Battle(bid, view, onEnd)
}

class Battle {
  constructor(bid, v, onEnd) {
    this.bid = bid; this.onEnd = onEnd; this.v = v; this.lastE = 0; this.busy = false; this.alive = true
    this.slots = [0, 2, 1]          // dice index in [attack, defense, resource]
    this.sel = -1; this.cardSel = -1; this.tgt = -1; this.thrown = false; this.thrownTurn = -1
    this.el = document.createElement('div'); this.el.className = 'battle'
    const RU = getLang() === 'ru'
    const btn = (k, img) => `<button class="slot sl-${k}" data-s="${['attack', 'defense', 'resource'].indexOf(k)}"><img class="sl-bg" src="${UI('btn_' + img + (RU ? '_ru' : '') + '.png')}">${RU ? '' : `<b class="sl-lbl">${t(k)}</b>`}<span class="tok" data-s="${['attack', 'defense', 'resource'].indexOf(k)}"></span><em class="pv"></em></button>`
    this.el.innerHTML = `
      <div class="b-bg"><img src="${art('ui/bg_battle.webp')}" onerror="this.remove()"></div>
      <div class="b-hdr">
        <button class="bh-me" id="bGear"><span class="h-ava"><img class="h-pic" src="${avaArt(S.st.ava)}" onerror="this.remove()"><img class="h-frame" src="${UI('avaframe.png')}"></span><span class="bh-who"><b>${esc(S.st.name)}</b><small>${t('lvl')} ${S.st.lvl}</small></span></button>
        <div class="bh-plaque"><img src="${UI('plaque_brand.png')}"><b>Dreadroll</b></div>
        <div class="bh-res"><span class="h-pill gold"><img src="${UI('pill_gold.png')}"><b>${S.st.gold}</b></span><button class="bh-flag" id="bSur"><img src="${UI('gear.png')}"></button></div>
      </div>
      <div class="b-round" id="bRound"></div>
      <div class="b-foes" id="bFoes"></div>
      <div class="b-turn" id="bTurn"></div>
      <div class="b-zone" id="bZone">
        <div class="tray" id="bTray"><div class="tray-hint" id="bHint"><i class="hand"></i><span>${t('throw_hint')}</span></div></div>
        <button class="b-reroll" id="bRe"><i></i><b></b></button>
      </div>
      <div class="b-me" id="bMe"></div>
      <div class="slots" id="bSlots">${btn('attack', 'atk')}${btn('defense', 'def')}${btn('resource', 'res')}</div>
      <div class="hand-panel"><div class="hp-h"><span class="hp-chip"><img src="${UI('handchip.png')}"><b>${t('your_hand')}</b></span><small id="bHandN"></small></div><div class="hand" id="bHand"></div></div>
      <div class="b-foot"><button class="bf-r" id="bHelp"><img src="${UI('b_help.png')}"><small>${t('help')}</small></button>
        <button class="bf-pill" id="bAct"><img src="${UI('turnpill.png')}"><span class="bf-gems" id="bGems"></span><b id="bActL"></b></button>
        <button class="bf-r" id="bSnd"><img src="${UI('b_sound.png')}"><small>${t('sound')}</small></button></div>
      <div class="b-peek" id="bPeek"></div>
      <div class="b-tip" id="bTip"></div>`
    document.body.appendChild(this.el)
    document.body.classList.add('in-battle')
    this.D3 = createDice($('#bTray', this.el), {
      n: 3, onClack: v => sfx.clack(v), onPower: () => { haptic('heavy'); this.el.classList.add('pw'); setTimeout(() => this.el.classList.remove('pw'), 500) },
    })
    this.onResize = () => { const r = $('#bTray', this.el).getBoundingClientRect(); this.D3.resize(Math.max(1, r.width), Math.max(1, r.height), Math.round(r.height * .55)) }
    addEventListener('resize', this.onResize); this.onResize(); this.D3.rest([1, 2, 3].map(() => 1 + Math.floor(Math.random() * 6)))
    this.bindTray()
    $('#bSur', this.el).onclick = () => this.surrender()
    $('#bGear', this.el).onclick = () => this.surrender()
    $('#bHelp', this.el).onclick = () => { S.st.tut = 0; this.tip(this.v.phase === 'roll' ? (this.thrown ? 2 : 1) : 3) }
    $('#bSnd', this.el).onclick = () => { setSound(!soundOn()); this.el.classList.toggle('mute', !soundOn()); toast(t('sound') + ': ' + (soundOn() ? t('on') : t('off'))) }
    this.el.classList.toggle('mute', !soundOn())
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
    $('#bRound', this.el).innerHTML = `${t('round')} ${v.round}<i id="bTimer"></i>`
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
    $('#bFoes', this.el).className = 'b-foes' + (many ? ' two' : '') + (foes[0]?.kind === 'mob' ? '' : ' pvp')
    $('#bFoes', this.el).innerHTML = foes.map(f => {
      const d = this.fd(f.i), mob = f.kind === 'mob', dead = d.hp <= 0
      const img = mob ? enemyArt(f.mob) : avaArt(f.ava)
      const intent = mob && !dead ? `<div class="intent it-${f.intent[0]}"><i class="ii ii-${INTENT_ICO[f.intent[0]]}"></i>${['atk', 'aoe', 'def', 'heal', 'poison', 'buff', 'weak'].includes(f.intent[0]) ? `<b>${f.intent[1]}</b>` : ''}<small>${t('intent_' + f.intent[0])}</small></div>` : ''
      const dz = (d.dice || f.dice || []).filter(x => x > 0), pv = !mob ? `<div class="opp-dice">${dz.map(x => die2(x)).join('')}</div><div class="opp-info"><span class="mana-s"><i></i>${d.mana ?? f.mana}</span><span class="hand-s"><i></i>${f.nh}</span></div>` : ''
      const isT = many && f.i === this.tgt && !dead
      return `<div class="foe${mob ? ' mob' : ' plr'}${f.boss ? ' boss' : ''}${dead ? ' dead' : ''}${isT ? ' tgt' : ''}${this.v.turn === f.i ? ' act' : ''}" data-i="${f.i}">
        ${intent}
        <div class="foe-art"><img src="${img}" onerror="this.remove()"><div class="foe-ph">${mob ? (f.boss ? '☠' : '✦') : esc((f.name || '?')[0])}</div>${isT ? '<i class="crosshair"></i>' : ''}</div>
        <div class="foe-name"><b>${esc(this.fighterName(f))}</b>${!mob ? `<small>${t('lvl')} ${f.lvl}${f.kind === 'ghost' ? ' · ' + t('ghost') : ''}</small>` : ''}</div>
        <div class="hpbar big"><i style="width:${Math.max(0, d.hp / f.mx * 100)}%"></i><span>${Math.max(0, d.hp)}/${f.mx}</span>${d.arm ? `<em class="armb">${d.arm}</em>` : ''}</div>
        <div class="sts">${this.statusHTML(d.st)}</div>${pv}
      </div>`
    }).join('')
    $$('.foe', this.el).forEach(el => el.onclick = () => {
      const i = +el.dataset.i; if (this.fd(i).hp <= 0 || !many) return
      this.tgt = i; sfx.tap(); this.renderFoes()
    })
  }

  renderMe() {
    const f = this.me, d = this.fd(f.i)
    const mana = this.myTurn ? f.mana : 0
    $('#bMe', this.el).innerHTML = `
      <div class="me-hp"><img class="me-heart" src="${UI('heart.png')}"><div class="hpbar me"><i style="width:${Math.max(0, d.hp / f.mx * 100)}%"></i><span>${Math.max(0, d.hp)}/${f.mx}</span></div></div>
      <div class="armor${d.arm ? '' : ' z'}"><i></i><b>${d.arm}</b></div>
      <div class="mana"><i></i><b>${mana}</b></div>
      <div class="sts">${this.statusHTML(d.st)}</div>
      ${this.allies().map(a => { const x = this.fd(a.i); return `<div class="ally${x.hp <= 0 ? ' dead' : ''}${this.v.turn === a.i ? ' act' : ''}" data-i="${a.i}"><b>${esc(a.name)}</b><div class="hpbar"><i style="width:${Math.max(0, x.hp / a.mx * 100)}%"></i><span>${Math.max(0, x.hp)}</span></div></div>` }).join('')}`
  }

  renderZone() {
    const f = this.me, myTurn = this.myTurn, roll = myTurn && this.v.phase === 'roll'
    const zone = $('#bZone', this.el)
    const showTray = roll && !this.thrown
    zone.classList.toggle('throw', showTray); zone.classList.toggle('done', !roll)
    $('#bHint', this.el).style.display = showTray ? '' : 'none'
    if (showTray && this.D3.mode === 'rest' && this.restedFor !== this.turnKey()) { this.D3.rest([0, 0, 0].map(() => 1 + Math.floor(Math.random() * 6))); this.restedFor = this.turnKey() }
    const dice = f.dice || [1, 1, 1]
    const sl0 = $('#bSlots', this.el); sl0.classList.toggle('live', roll && this.thrown); sl0.classList.toggle('used', myTurn && this.v.phase === 'act')
    $$('.slot', this.el).forEach((sl, s) => {
      const tok = $('.tok', sl), k = this.slots[s]
      const has = (roll && this.thrown) || (myTurn && this.v.phase === 'act')
      tok.innerHTML = has ? die2(dice[k]) : ''
      tok.classList.toggle('sel', roll && has && this.sel === s)
      $('.pv', sl).innerHTML = has ? this.preview(s, dice[k]) : ''
      sl.onclick = () => this.tapToken(s)
    })
  }

  preview(s, val) {
    const st = this.fd(this.me.i).st || {}
    if (s === 0) { let a = val * (st.boost ? 2 : 1) + (st.atkplus || 0); const dc = this.me.dice; if (dc[0] === dc[1] && dc[1] === dc[2]) a = Math.floor(a * 1.5) + 2; return `<b>${a}</b> ${t('attack').toLowerCase()}` }
    if (s === 1) return `<b>+${val}</b> ${t('armor').toLowerCase()}`
    return `<b>+${val}</b> ${t('mana').toLowerCase()}`
  }

  renderHand() {
    const f = this.me, hand = f.hand || [], mana = this.myTurn ? f.mana : 0
    const el = $('#bHand', this.el)
    const n = hand.length, mid = (n - 1) / 2
    el.innerHTML = hand.map((h, k) => {
      const c = CT.cards[h.c], ok = this.myTurn && c.cost <= mana && !this.busy
      const rot = (k - mid) * 2.5, y = Math.abs(k - mid) * 3
      return `<div class="hc${ok ? ' ok' : ''}${this.cardSel === k ? ' sel' : ''}" data-k="${k}" style="--r:${rot}deg;--y:${y}px;--z:${k}">${cardAHTML(h.c, { lv: h.lv })}</div>`
    }).join('')
    el.style.setProperty('--n', n); const hn = $('#bHandN', this.el); if (hn) hn.textContent = `${n} · ${t('deck_cards')} ${f.deck_n ?? ''}`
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
    const f = this.me, v = this.v, L = $('#bActL', this.el), P = $('#bAct', this.el), R = $('#bRe', this.el), G = $('#bGems', this.el)
    const rr = this.myTurn && v.phase === 'roll' ? f.rr : 0
    G.innerHTML = Array.from({ length: 3 }, (_, i) => `<i class="hexg${i < rr ? ' on' : ''}"></i>`).join('')
    R.style.display = this.myTurn && v.phase === 'roll' && this.thrown && f.rr > 0 ? '' : 'none'
    R.disabled = this.busy; $('b', R).textContent = this.sel >= 0 ? t('reroll_sel', { n: 1 }) : t('reroll')
    P.className = 'bf-pill'
    if (v.over) { L.textContent = ''; P.disabled = true; return }
    if (!this.myTurn) { const cur = v.f[v.turn]; L.textContent = cur?.team === f.team ? t('ally_turn') : t('enemy_turn'); P.disabled = true; P.classList.add('waiting'); return }
    P.disabled = this.busy
    if (v.phase === 'roll' && !this.thrown) { L.textContent = t('tap_throw'); P.classList.add('go'); return }
    if (v.phase === 'roll') { L.textContent = t('commit'); P.classList.add('go'); return }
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
    el.textContent = left > 0 ? ' · ' + left + t('turn_timer') : ''; el.classList.toggle('low', left <= 10)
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
      const e = document.createElement('div'); e.className = 'flytok'; e.innerHTML = die2(this.me.dice[k]); document.body.appendChild(e)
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

  fEl(i) { return this.el.querySelector(`.foe[data-i="${i}"], .ally[data-i="${i}"]`) || (i === this.v.me ? $('#bMe', this.el) : null) }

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
  manaPop() { const m = $('#bMe .mana', this.el); if (m) gsap.fromTo(m, { scale: 1.4 }, { scale: 1, duration: .35, ease: 'back.out(3)' }) }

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
}
