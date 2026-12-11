// Thin HUD over the 3D battle scene. Contract: src/b3d/CONTRACT.md (module 2), style: docs/b3d/style.md (section 5).
// createHud(root, stage, { t }) -> { render(vm), destroy(), on(ev, fn), off(ev, fn), peekCard(card), tip(text, opts), turnBanner(text, kind), floatNum(i, n, kind), el }
// Events: act, reroll, surrender, card(k), play(k), target(i), slot(s), tip, sound
import { t as tDefault, getLang } from '../i18n.js'
import { art } from '../cards.js'
import './hud.css'

// strings missing in i18n.js (see report)
const LOC = {
  ru: { rotate: 'Поверните телефон', rotate_d: 'Бой идёт в горизонтальном режиме', no_rerolls: 'Нет бросков', reroll_n: 'Ещё {n}', sur_q: 'Сдаться?', shake: 'Встряхни и брось', before: 'до удара', before_only: 'только до удара', ghost: 'призрак', crit: 'Крит', you: 'Ты', cards_n: 'Карт в руке', turn_now: 'Ходит' },
  en: { rotate: 'Rotate your phone', rotate_d: 'The battle is played in landscape', no_rerolls: 'No rerolls', reroll_n: 'Again {n}', sur_q: 'Surrender?', shake: 'Shake and throw', before: 'before strike', before_only: 'only before strike', ghost: 'shadow', crit: 'Crit', you: 'You', cards_n: 'Cards in hand', turn_now: 'Acting' },
}

const P = {
  heart: 'M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z',
  shield: 'M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z',
  mana: 'M12 2l6 9-6 11-6-11z',
  sword: 'M20 3l1 1-9.5 9.5 1.5 1.5-1.5 1.5-1.8-1.8L6 18.4V20H4v-2h1.6l3.7-3.7-1.8-1.8L9 11l1.5 1.5L20 3z',
  swords: 'M4.2 2.8l17 17-1.4 1.4-17-17zM19.8 2.8l1.4 1.4-17 17-1.4-1.4zM2 18l4 4-2 0-2-2zM22 18l-4 4 2 0 2-2z',
  flag: 'M5 2h2v20H5zM8 3h11l-3.2 4.5L19 12H8z',
  card: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm5 5l-3 4 3 4 3-4z',
  drop: 'M12 2c3 5 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 3-7 6-12z',
  up: 'M12 3l7 8h-4.5v10h-5V11H5z',
  down: 'M12 21l-7-8h4.5V3h5v10H19z',
  star: 'M12 2l2.2 6.8H21l-5.5 4 2.1 6.7L12 15.4l-5.6 4.1 2.1-6.7-5.5-4h6.8z',
  die: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM8 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  snd: 'M3 9h4l5-4v14l-5-4H3zM15.5 8.5a5 5 0 0 1 0 7l-1.4-1.4a3 3 0 0 0 0-4.2zM18.4 5.6a9 9 0 0 1 0 12.8L17 17a7 7 0 0 0 0-10z',
  mute: 'M3 9h4l5-4v14l-5-4H3zM15 9.4l1.4-1.4 2.1 2.1 2.1-2.1L22 9.4l-2.1 2.1 2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1z',
  hand: 'M9 2.5a1.5 1.5 0 0 1 3 0V10h.5V4a1.5 1.5 0 0 1 3 0v6h.5V5.5a1.5 1.5 0 0 1 3 0V15c0 4-2.7 7-6.5 7-2.6 0-4.3-1.2-5.6-3.3L4 13.4a1.4 1.4 0 0 1 2.3-1.6L9 14.5z',
}
const ico = (k, cls = '') => `<svg class="hi ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${P[k]}"/></svg>`
const INTENT_ICO = { atk: 'sword', aoe: 'swords', def: 'shield', heal: 'heart', poison: 'drop', buff: 'up', weak: 'down' }
const ST_ICO = { poison: 'drop', weak: 'down', boost: 'star', atkplus: 'sword', dice: 'die', buff: 'up' }
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }
const die = v => `<span class="hdie">${Array.from({ length: 9 }, (_, i) => `<i${PIPS[v]?.includes(i) ? ' class="p"' : ''}></i>`).join('')}</span>`
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const pct = (a, b) => (b > 0 ? clamp(a / b, 0, 1) * 100 : 0)
const SLOT_CLS = ['atk', 'def', 'res']

export function createHud(root, stage, opts = {}) {
  const tt = opts.t || tDefault
  const T = (k, v) => { let s = tt(k, v); if (s === k) { s = LOC[getLang() === 'ru' ? 'ru' : 'en'][k] ?? k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]) } return s }
  const ev = {}
  const emit = (n, ...a) => (ev[n] || []).forEach(f => { try { f(...a) } catch (e) { console.error(e) } })
  const has = n => (ev[n] || []).length > 0

  const el = document.createElement('div'); el.className = 'h3'
  el.innerHTML = `<div class="h3-in"><i class="h3-probe"></i>
    <div class="h3-shade"></div><i class="h3-line"></i><i class="h3-alarm"></i>
    <div class="h3-top"><i class="h3-dia"></i><span class="h3-round"></span><span class="h3-timer"><svg viewBox="0 0 16 16"><circle class="tr-bg" cx="8" cy="8" r="6.5"/><circle class="tr-fg" cx="8" cy="8" r="6.5" pathLength="100"/></svg><b></b></span></div>
    <div class="h3-tr"><button class="h3-ib h3-snd" type="button" hidden></button><button class="h3-ib h3-flag" type="button">${ico('flag')}</button></div>
    <div class="h3-sur glass" hidden><p></p><div class="h3-sur-b"><button type="button" class="hb sec" data-n></button><button type="button" class="hb sec red" data-y></button></div></div>
    <div class="h3-foes"></div>
    <div class="h3-slots">${[0, 1, 2].map(s => `<button type="button" class="h3-slot s-${SLOT_CLS[s]}" data-s="${s}"><small></small><b></b></button>`).join('')}</div>
    <div class="h3-throw"><span>${ico('hand')}</span><b></b></div>
    <div class="h3-left"><div class="h3-allies"></div>
      <div class="h3-me"><div class="m-head"><span class="m-name"></span><b class="m-hp"></b><small class="m-fc"></small></div>
        <div class="hbar m-bar"><i class="hb-ghost"></i><i class="hb-fc"></i><i class="hb-fill"></i><i class="hb-arm"></i><i class="hb-tick"></i></div>
        <div class="m-row"><span class="m-arm">${ico('shield')}<b></b></span><span class="m-mana">${ico('mana')}<b></b></span><span class="h3-sts m-st"></span></div></div></div>
    <div class="h3-hand"></div>
    <div class="h3-btns"><button type="button" class="hb sec h3-rr"><span class="rr-l"></span><span class="rr-p"></span></button><i class="h3-dia h3-bd"></i><button type="button" class="hb h3-act"><span></span></button></div>
    <div class="h3-banner"><b></b><i class="bn-line"><i></i></i></div>
    <div class="h3-tip glassHi"><p></p><button type="button" class="hb sec"></button><i class="tp-ar"></i></div>
    <div class="h3-fx"></div>
    <div class="h3-peek"><div class="pk-card"></div></div>
  </div>
  <div class="h3-rot"><div class="rot-ph"><i></i></div><b></b><small></small></div>`
  root.appendChild(el)
  const $ = s => el.querySelector(s), $$ = s => [...el.querySelectorAll(s)]
  const R = {
    in: $('.h3-in'), round: $('.h3-round'), timer: $('.h3-timer'), timerB: $('.h3-timer b'), timerFg: $('.tr-fg'), alarm: $('.h3-alarm'),
    flag: $('.h3-flag'), snd: $('.h3-snd'), sur: $('.h3-sur'), foes: $('.h3-foes'), slots: $$('.h3-slot'), throwH: $('.h3-throw'),
    left: $('.h3-left'), allies: $('.h3-allies'), me: $('.h3-me'), mName: $('.m-name'), mHp: $('.m-hp'), mFc: $('.m-fc'), mBar: $('.m-bar'),
    mArm: $('.m-arm'), mMana: $('.m-mana'), mSt: $('.m-st'), hand: $('.h3-hand'), btns: $('.h3-btns'), rr: $('.h3-rr'), act: $('.h3-act'),
    banner: $('.h3-banner'), tip: $('.h3-tip'), fx: $('.h3-fx'), peek: $('.h3-peek'), pkCard: $('.pk-card'), rot: $('.h3-rot'),
  }
  $('.h3-rot b').textContent = T('rotate'); $('.h3-rot small').textContent = T('rotate_d')
  $('.h3-sur p').textContent = T('sur_q'); $('.h3-sur [data-n]').textContent = T('no'); $('.h3-sur [data-y]').textContent = T('yes')
    R.flag.title = T('surrender')

  let vm = null, alive = true, raf = 0
  const set = (node, key, val, fn) => { const c = node.__c || (node.__c = {}); if (c[key] === val) return false; c[key] = val; fn(val); return true }
  const txt = (node, val) => set(node, 'txt', val, v => { node.textContent = v })
  const tog = (node, cls, on) => set(node, 'c:' + cls, !!on, v => node.classList.toggle(cls, v))
  const css = (node, prop, val) => set(node, 's:' + prop, val, v => node.style.setProperty(prop, v))
  const size = () => ({ w: el.clientWidth, h: el.clientHeight })
  // scale factor --s as in the style guide (read back from the computed style: cq units)
  let S = 1, CS = 1
  // probe: width = 1000·--s, height = 1000·--cs, padding = safe-area insets (all resolved to px by the browser)
  const probe = el.querySelector('.h3-probe')
  let scaleDirty = true
  const readScale = () => { if (!scaleDirty) return; scaleDirty = false; const c = getComputedStyle(probe); S = (parseFloat(c.width) / 1000) || 1; CS = (parseFloat(c.height) / 1000) || S }

  // ---------- static handlers ----------
  R.flag.onclick = () => { R.sur.hidden = !R.sur.hidden }
  $('.h3-sur [data-n]').onclick = () => { R.sur.hidden = true }
  $('.h3-sur [data-y]').onclick = () => { R.sur.hidden = true; emit('surrender') }
  R.snd.onclick = () => emit('sound')
  R.act.onclick = () => { if (!R.act.disabled) emit('act') }
  R.rr.onclick = () => { if (!R.rr.disabled) emit('reroll') }
  R.slots.forEach(b => b.onclick = () => emit('slot', +b.dataset.s))
  const onDocDown = e => { if (!R.sur.hidden && !R.sur.contains(e.target) && !R.flag.contains(e.target)) R.sur.hidden = true }
  document.addEventListener('pointerdown', onDocDown, true)

  // ---------- HP bar ----------
  function bar(node, hp, mx, arm, fc) {
    const f = pct(hp, mx), prev = node.__hp
    css(node, '--f', f + '%')
    if (prev == null || f >= prev) { node.classList.remove('drop'); css(node, '--g', f + '%') }
    else { node.classList.remove('drop'); void node.offsetWidth; node.classList.add('drop'); css(node, '--g', f + '%') }
    node.__hp = f
    css(node, '--a', Math.min(pct(arm || 0, mx), 100 - f) + '%')
    const fcv = fc != null && fc < hp ? pct(Math.max(0, fc), mx) : f
    css(node, '--fc', fcv + '%')
    css(node, '--tick', mx > 0 ? (1000 / mx) + '%' : '100%')
    tog(node, 'low', mx > 0 && hp > 0 && hp / mx < .3)
  }
  const stsHTML = st => Object.entries(st || {}).filter(([, n]) => n).map(([k, n]) => `<span class="hst st-${k}" title="${esc(T('st_' + k))}">${ico(ST_ICO[k] || 'star')}<b>${k === 'boost' ? '×2' : n}</b></span>`).join('')

  // ---------- foes ----------
  const foeEls = new Map()
  function foeEl(f) {
    let d = foeEls.get(f.i)
    if (d) return d
    d = document.createElement('div'); d.className = 'h3-foe'; d.dataset.i = f.i
    d.innerHTML = `<div class="f-head"><b class="f-name"></b><span class="f-arm">${ico('shield')}<b></b></span><b class="f-hp"></b><small class="f-fc"></small></div>
      <small class="f-sub"></small>
      <div class="hbar f-bar"><i class="hb-ghost"></i><i class="hb-fc"></i><i class="hb-fill"></i><i class="hb-arm"></i><i class="hb-tick"></i></div>
      <div class="f-pvp"><span class="f-dice"></span><span class="f-mana">${ico('mana')}<b></b></span><span class="f-nh">${ico('card')}<b></b></span></div>
      <div class="h3-sts f-st"></div>
      <div class="f-int glass"><span class="fi-ic"></span><span class="fi-t"></span><b class="fi-v"></b></div>`
    d.onclick = () => { const x = vm?.foes?.find(z => z.i === f.i); if (x && !x.dead) emit('target', f.i) }
    R.foes.appendChild(d); foeEls.set(f.i, d)
    return d
  }
  function renderFoes() {
    const foes = vm.foes || [], many = foes.length > 1
    tog(R.foes, 'many', many)
    const seen = new Set()
    foes.forEach(f => {
      const d = foeEl(f); seen.add(f.i)
      txt(d.querySelector('.f-name'), f.name || '')
      txt(d.querySelector('.f-sub'), f.sub || (f.ghost ? T('ghost') : ''))
      txt(d.querySelector('.f-hp'), String(Math.max(0, f.hp)))
      const fcv = f.forecast ?? f.fc; f = { ...f, fc: fcv }
      const fc = d.querySelector('.f-fc'); txt(fc, fcv != null && fcv < f.hp ? String(Math.max(0, fcv)) : '')
      const a = d.querySelector('.f-arm'); tog(a, 'on', f.arm > 0); txt(a.querySelector('b'), String(f.arm || 0))
      bar(d.querySelector('.f-bar'), f.hp, f.mx, f.arm, f.fc)
      set(d.querySelector('.f-st'), 'h', stsHTML(f.st), v => { d.querySelector('.f-st').innerHTML = v })
      const pv = d.querySelector('.f-pvp'); tog(pv, 'on', !!f.plr && !f.dead)
      if (f.plr) {
        set(pv, 'd', (f.dice || []).join(','), () => { pv.querySelector('.f-dice').innerHTML = (f.dice || []).map(die).join('') })
        txt(pv.querySelector('.f-mana b'), String(f.mana ?? 0)); txt(pv.querySelector('.f-nh b'), String(f.nh ?? 0))
        pv.querySelector('.f-nh').title = T('cards_n')
      }
      const it = d.querySelector('.f-int'), showIt = !many && f.intent && f.intent.kind && !f.dead
      tog(it, 'on', showIt)
      if (showIt) {
        const k = f.intent.kind
        set(it, 'k', k, () => { it.querySelector('.fi-ic').innerHTML = ico(INTENT_ICO[k] || 'star'); it.className = 'f-int glass on it-' + k })
        txt(it.querySelector('.fi-t'), f.intent.text || T('intent_' + k))
        txt(it.querySelector('.fi-v'), f.intent.value != null ? String(f.intent.value) : '')
      }
      tog(d, 'tgt', !!f.tgt); tog(d, 'act', !!f.act); tog(d, 'dead', !!f.dead); tog(d, 'boss', !!f.boss); tog(d, 'pick', many && !f.dead)
      d.__w = 0
    })
    for (const [i, d] of foeEls) if (!seen.has(i)) { d.remove(); foeEls.delete(i) }
  }

  // ---------- allies / me ----------
  const allyEls = new Map()
  function renderAllies() {
    const list = vm.allies || [], seen = new Set()
    list.forEach(a => {
      let d = allyEls.get(a.i)
      if (!d) {
        d = document.createElement('div'); d.className = 'h3-ally'; d.dataset.i = a.i
        d.innerHTML = `<span class="a-ava"><img alt=""></span><span class="a-t"><span class="a-head"><span class="a-name"></span><b class="a-hp"></b></span><span class="hbar a-bar"><i class="hb-ghost"></i><i class="hb-fc"></i><i class="hb-fill"></i><i class="hb-arm"></i><i class="hb-tick"></i></span></span>`
        d.querySelector('img').onerror = function () { this.remove() }
        R.allies.appendChild(d); allyEls.set(a.i, d)
      }
      seen.add(a.i)
      const img = d.querySelector('img'); if (img) set(img, 'src', a.ava || '', v => { if (v) img.src = v })
      txt(d.querySelector('.a-name'), a.name || ''); txt(d.querySelector('.a-hp'), String(Math.max(0, a.hp)))
      bar(d.querySelector('.a-bar'), a.hp, a.mx, a.arm, null)
      tog(d, 'act', !!a.act); tog(d, 'dead', !!a.dead)
    })
    for (const [i, d] of allyEls) if (!seen.has(i)) { d.remove(); allyEls.delete(i) }
  }
  function renderMe() {
    const m0 = vm.me || {}, m = { ...m0, fc: m0.forecast ?? m0.fc }
    txt(R.mName, m.name && m.name !== '' ? (vm.meLabel || T('you')) : T('you'))
    txt(R.mHp, String(Math.max(0, m.hp ?? 0)))
    txt(R.mFc, m.fc != null && m.fc < m.hp ? String(Math.max(0, m.fc)) : '')
    bar(R.mBar, m.hp ?? 0, m.mx ?? 1, m.arm, m.fc)
    tog(R.mArm, 'zero', !m.arm); txt(R.mArm.querySelector('b'), String(m.arm || 0))
    tog(R.mMana, 'zero', !m.mana); txt(R.mMana.querySelector('b'), String(m.mana || 0))
    R.mArm.title = T('armor'); R.mMana.title = T('mana')
    set(R.mSt, 'h', stsHTML(m.st), v => { R.mSt.innerHTML = v })
    tog(R.me, 'act', !!vm.myTurn)
  }

  // ---------- top ----------
  let timerSec = null
  function renderTop() {
    txt(R.round, `${T('round')} ${vm.round ?? 1}`)
    timerSec = vm.timer != null && vm.timer > 0 ? vm.timer : null
    tog(R.timer, 'on', timerSec != null)
    if (timerSec != null) {
      txt(R.timerB, vm.timerText || `${Math.floor(timerSec / 60)}:${String(timerSec % 60).padStart(2, '0')}`)
      css(R.timer, '--tp', String(100 - pct(timerSec, vm.timerMax || 45)))
    }
    tog(R.timer, 'mid', timerSec != null && timerSec <= 15 && timerSec > 10)
    tog(R.timer, 'low', timerSec != null && timerSec <= 10)
    tog(R.alarm, 'on', timerSec != null && timerSec <= 5 && !!vm.myTurn)
    R.snd.hidden = vm.sound == null
    if (vm.sound != null) set(R.snd, 'h', vm.sound ? 1 : 0, v => { R.snd.innerHTML = ico(v ? 'snd' : 'mute'); R.snd.title = T('sound') })
    R.flag.hidden = !!vm.over || vm.canSurrender === false
  }

  // ---------- slots ----------
  function renderSlots() {
    const sl = vm.slots || [], live = !!vm.myTurn
    R.slots.forEach((b, s) => {
      const x = sl[s] || {}
      txt(b.querySelector('small'), x.label || T(['attack', 'defense', 'resource'][s]))
      const pv = x.v ? (x.preview || '') : ''
      set(b.querySelector('b'), 'h', pv, v => { b.querySelector('b').innerHTML = esc(v).replace(/([+\-−]?\d+)/, '<em>$1</em>') })
      tog(b, 'has', !!x.v); tog(b, 'sel', vm.sel === s); tog(b, 'dim', !live)
    })
    tog(R.throwH, 'on', !!vm.throwHint)
    if (vm.throwHint) txt(R.throwH.querySelector('b'), typeof vm.throwHint === 'string' ? vm.throwHint : T('shake'))
  }

  // ---------- hand ----------
  let handKey = '', press = null, heldPeek = false
  function cardInner(c) {
    return `<div class="hc-in r-${c.rarity || 'C'}">
      <div class="hc-art"><img src="${c.art || art('cards/' + c.id + '.webp')}" alt="" draggable="false" onerror="this.remove()"></div>
      <b class="hc-cost">${c.cost ?? 0}</b><i class="hc-gem"></i>
      <div class="hc-txt">${c.before ? `<span class="hc-bf${c.beforeLate ? ' late' : ''}">${ico('die')}<i>${esc(c.beforeText || T('before'))}</i></span>` : ''}<b class="hc-name">${esc(c.name)}</b><span class="hc-eff">${esc(c.text || '')}</span></div>
      ${c.lv > 1 ? `<b class="hc-lv">${c.lv}</b>` : ''}</div>`
  }
  function renderHand() {
    const hand = vm.hand || []
    const key = hand.map(c => `${c.id}:${c.lv}:${c.cost}:${c.name}:${c.text}:${c.before ? 1 : 0}:${c.beforeText || ''}:${c.beforeLate ? 1 : 0}`).join('|')
    if (key !== handKey) {
      handKey = key
      R.hand.innerHTML = hand.map((c, k) => `<div class="hc" data-k="${k}">${cardInner(c)}<button type="button" class="hc-play hb"></button></div>`).join('')
      $$('.hc').forEach(bindCard)
    }
    const cards = $$('.hc')
    cards.forEach((n, k) => {
      const c = hand[k]; if (!c) return
      tog(n, 'ok', !!c.playable); tog(n, 'off', !c.playable); tog(n, 'sel', vm.cardSel === k)
      const p = n.querySelector('.hc-play'), showP = vm.cardSel === k && vm.myTurn
      tog(p, 'on', showP)
      if (showP) { txt(p, c.playable ? T('play_card') : (c.why || T('not_enough_mana'))); p.disabled = !c.playable; tog(p, 'gold', !!c.playable) }
    })
    layoutHand()
  }
  function layoutHand() {
    const cards = $$('.hc'), n = cards.length; if (!n) return
    const { w } = size(); readScale()
    const cw = 84 * CS
    const side = Math.max(R.left.getBoundingClientRect().right - el.getBoundingClientRect().left, el.getBoundingClientRect().right - R.btns.getBoundingClientRect().left)
    const avail = Math.max(cw, w - 2 * side - 24 * S)
    let step = 76 * CS   // style.md wants 64 at 7+ cards; we compress only when the row does not fit (names stay readable)
    if (n > 1) step = Math.min(step, (avail - cw) / (n - 1))
    const total = cw + step * (n - 1), x0 = (w - total) / 2
    const ov = Math.max(0, cw - step)
    cards.forEach((c, k) => {
      css(c, '--x', (x0 + k * step).toFixed(1) + 'px'); css(c, 'z-index', String(10 + k))
      const o = k < n - 1 ? ov : 0
      css(c, '--ov0', o.toFixed(1) + 'px')
      // fit the card name into the visible part of the card: longest word must fit on one line
      const name = vm.hand[k]?.name || '', lw = Math.max(...name.split(/\s+/).map(w => w.length), 1)
      const vis = cw - o - 8 * CS, base = 12.5 * CS
      const fit = vis / (lw * .68)
      css(c, '--nf', Math.max(10, Math.min(base, fit)).toFixed(2) + 'px'); tog(c, 'tight', fit < 10)
    })
  }
  function bindCard(n) {
    const k = +n.dataset.k
    n.addEventListener('contextmenu', e => e.preventDefault())
    n.querySelector('.hc-in').addEventListener('pointerdown', e => {
      if (e.button > 0) return
      press = { k, t: setTimeout(() => { const c = vm?.hand?.[k]; if (c) { heldPeek = true; showPeek(c, true) } }, 420) }
    })
    const up = e => {
      if (!press || press.k !== k) return
      clearTimeout(press.t); press = null
      if (heldPeek) { heldPeek = false; hidePeek(); return }
      if (e.type === 'pointerup') emit('card', k)
    }
    n.querySelector('.hc-in').addEventListener('pointerup', up)
    n.querySelector('.hc-in').addEventListener('pointercancel', up)
    n.querySelector('.hc-in').addEventListener('pointerleave', e => { if (press && press.k === k && !heldPeek) { clearTimeout(press.t); press = null } })
    n.querySelector('.hc-play').onclick = e => { e.stopPropagation(); if (has('play')) emit('play', k); else emit('card', k, { play: true }) }
  }
  const onWinUp = () => { if (heldPeek) { heldPeek = false; if (press) { clearTimeout(press.t); press = null } hidePeek() } }
  addEventListener('pointerup', onWinUp)

  // ---------- peek ----------
  function showPeek(c, held) {
    const lines = String(c.text || '').split(/\.\s*/).filter(Boolean)
    R.pkCard.className = 'pk-card glassHi r-' + (c.rarity || 'C')
    R.pkCard.innerHTML = `<div class="pk-art"><img src="${c.art || art('cards/' + c.id + '.webp')}" alt="" onerror="this.remove()"></div>
      <b class="pk-cost">${c.cost ?? 0}</b>
      <div class="pk-b"><b class="pk-name">${esc(c.name)}</b><small class="pk-rar"><i class="hc-gem"></i>${esc(T('r_' + (c.rarity || 'C')))}${c.lv > 1 ? ` · ${esc(T('level'))} ${c.lv}` : ''}</small>
      <div class="pk-eff">${lines.map(l => `<p>${esc(l)}</p>`).join('')}${c.before ? `<p class="pk-why" style="color:var(--gold)!important">${esc(c.beforeText || T('before'))}</p>` : ''}${c.playable === false && c.why ? `<p class="pk-why">${esc(c.why)}</p>` : ''}</div></div>`
    R.peek.classList.add('on'); R.peek.classList.toggle('held', !!held)
  }
  function hidePeek() { R.peek.classList.remove('on') }
  R.peek.addEventListener('pointerdown', e => { if (!heldPeek) hidePeek() })

  // ---------- buttons ----------
  function renderBtns() {
    const a = vm.action
    R.act.hidden = !a || (!a.label && a.style === 'wait' && vm.over)
    if (a) {
      R.act.className = 'hb h3-act st-' + (a.style || 'main') + (a.enabled ? '' : ' dis') + (a.style === 'main' && a.enabled ? ' breathe' : '')
      txt(R.act.querySelector('span'), a.label || '')
      R.act.disabled = !a.enabled
    }
    const roll = vm.myTurn && vm.phase === 'roll' && !vm.throwHint && (vm.slots || []).some(x => x && x.v)
    const rr = vm.rerolls || 0, total = vm.me?.rr ?? rr
    R.rr.hidden = !roll
    tog(R.btns, 'one', R.rr.hidden || R.act.hidden)
    if (roll) {
      txt(R.rr.querySelector('.rr-l'), vm.rerollLabel || (total > 0 ? T('reroll_n', { n: total }) : T('no_rerolls')))
      set(R.rr, 'p', total, v => { R.rr.querySelector('.rr-p').innerHTML = Array.from({ length: Math.min(5, v) }, () => '<i></i>').join('') })
      R.rr.disabled = !(rr > 0)
    }
  }

  // ---------- render ----------
  function render(next) {
    if (!alive || !next) return
    vm = next
    renderTop(); renderFoes(); renderAllies(); renderMe(); renderSlots(); renderBtns(); renderHand()
  }

  // ---------- per-frame anchoring ----------
  let tipAt = null
  function frame() {
    if (!alive) return
    raf = requestAnimationFrame(frame)
    if (!vm) return
    const { w, h } = size(); if (!w) return
    readScale()
    const pad = 16 * S
    const handTop = h - (116 * CS + 10 * S + safeB()) - 6 * S
    // foes
    const foes = (vm.foes || []), many = foes.length > 1, boxes = []
    foes.forEach(f => {
      const d = foeEls.get(f.i); if (!d) return
      const a = stage?.foeAnchor?.(f.i); if (!a) return
      if (!d.__w) { d.__w = d.offsetWidth; d.__h = d.offsetHeight }
      const bw = d.__w, bh = d.__h, fh = Math.max(1, (a.bottom ?? a.y) - (a.top ?? a.y))
      let x, y
      if (many) { x = a.x - bw / 2; y = (a.top ?? a.y) - bh - 6 * S }
      else {
        x = a.x + 140 * S; y = (a.top ?? a.y) + fh * .24
        if (x + bw > w - pad - safeR()) x = a.x - 140 * S - bw
      }
      boxes.push({ d, x, y, bw, bh })
    })
    if (many) { // keep labels apart and inside the frame
      boxes.sort((p, q) => p.x - q.x)
      for (let k = 1; k < boxes.length; k++) { const p = boxes[k - 1], q = boxes[k]; if (q.x < p.x + p.bw + 8 * S) q.x = p.x + p.bw + 8 * S }
      const over = boxes.length ? boxes[boxes.length - 1].x + boxes[boxes.length - 1].bw - (w - pad - safeR()) : 0
      if (over > 0) boxes.forEach(b => { b.x -= over })
    }
    const topMin = topBarBottom()
    boxes.forEach(b => {
      b.x = clamp(b.x, pad + safeL(), w - pad - safeR() - b.bw); b.y = clamp(b.y, topMin, h - b.bh)
      css(b.d, 'transform', `translate3d(${Math.round(b.x)}px,${Math.round(b.y)}px,0)`)
    })
    // slots
    R.slots.forEach((b, s) => {
      const a = stage?.slotAnchor?.(s); if (!a) return
      if (!b.__w || b.__c?.h !== b.__hk) { b.__w = b.offsetWidth; b.__h = b.offsetHeight; b.__hk = b.__c?.h }
      let y = a.y + 46 * S - b.__h / 2
      if (y + b.__h > handTop) y = a.y - 40 * S - b.__h   // no room under the slot (short screens): caption goes above it
      css(b, 'transform', `translate3d(${Math.round(a.x - b.__w / 2)}px,${Math.round(y)}px,0)`)
    })
    // captions under an open "play" pill step aside (the pill is a short-lived focus)
    const pill = R.hand.querySelector('.hc-play.on'), pr = pill && pill.getBoundingClientRect()
    R.slots.forEach(b => {
      let hit = false
      if (pr) { const r = b.getBoundingClientRect(); hit = r.left < pr.right + 4 && r.right > pr.left - 4 && r.top < pr.bottom + 4 && r.bottom > pr.top - 4 }
      tog(b, 'hid', hit)
    })
    // throw hint over the tray (top inner edge)
    if (vm.throwHint && stage?.trayAnchor) {
      const ta = stage.trayAnchor(); if (ta) {
        const hw = R.throwH.offsetWidth
        css(R.throwH, 'transform', `translate3d(${Math.round(ta.x - hw / 2)}px,${Math.round(ta.y - ta.h / 2 - R.throwH.offsetHeight - 8 * S)}px,0)`)
      }
    }
    if (tipAt) placeTip()
  }
  let safe = { t: 0, r: 0, b: 0, l: 0 }, safeAt = 0
  const readSafe = () => { const n = performance.now(); if (n - safeAt > 500) { safeAt = n; const c = getComputedStyle(probe); safe = { t: parseFloat(c.paddingTop) || 0, r: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, l: parseFloat(c.paddingLeft) || 0 } } }
  const safeB = () => (readSafe(), safe.b), safeR = () => (readSafe(), safe.r), safeL = () => (readSafe(), safe.l)
  const topBarBottom = () => { readSafe(); return safe.t + 16 * S + 30 * S }

  // ---------- tip ----------
  let tipTimer = 0
  function tip(text, o = {}) {
    clearTimeout(tipTimer)
    if (!text) { R.tip.classList.remove('on'); tipAt = null; return }
    R.tip.querySelector('p').textContent = text
    const b = R.tip.querySelector('button')
    b.hidden = !o.ok; if (o.ok) { b.textContent = o.ok === true ? T('ok') : o.ok; b.onclick = () => { tip(null); emit('tip', o.id) } }
    tipAt = o.at || 'cards'
    R.tip.classList.remove('on'); void R.tip.offsetWidth; R.tip.classList.add('on')
    placeTip()
    if (!o.ok && o.sticky !== true) tipTimer = setTimeout(() => tip(null), o.ms || 2500)
  }
  function placeTip() {
    const { w, h } = size(), tw = R.tip.offsetWidth, th = R.tip.offsetHeight, er = el.getBoundingClientRect()
    let x = w / 2, y, below = false
    const at = tipAt
    if (at && typeof at === 'object') { x = at.x; y = at.y; below = !!at.below }
    else if (at === 'slots' && stage?.slotAnchor) { const a = stage.slotAnchor(1); x = a.x; y = a.y - 30 * S }
    else if (at === 'tray' && stage?.trayAnchor) { const a = stage.trayAnchor(); x = a.x; y = a.y - a.h / 2 }
    else if (at === 'act' || at === 'reroll') { const r = (at === 'act' ? R.act : R.rr).getBoundingClientRect(); x = r.left + r.width / 2 - er.left; y = r.top - er.top }
    else if (at === 'foe' && stage?.foeAnchor && vm?.foes?.[0]) { const a = stage.foeAnchor(vm.foes[0].i); x = a.x; y = a.bottom }
    else { const r = R.hand.getBoundingClientRect(), top = Math.min(...$$('.hc-in, .hc-play.on').map(c => c.getBoundingClientRect().top), r.bottom); x = w / 2; y = (isFinite(top) ? top : h - 140 * S) - er.top }
    const gap = 10 * S
    let left = clamp(x - tw / 2, 8 * S + safe.l, w - tw - 8 * S - safe.r)
    let top = below ? y + gap : y - th - gap
    css(R.tip, 'transform', `translate3d(${Math.round(left)}px,${Math.round(top)}px,0)`)
    css(R.tip, '--ax', Math.round(clamp(x - left, 12, tw - 12)) + 'px')
    tog(R.tip, 'below', below)
  }

  // ---------- banner ----------
  let bnT = 0
  function turnBanner(text, kind = '') {
    clearTimeout(bnT)
    R.banner.querySelector('b').textContent = text
    R.banner.className = 'h3-banner'; void R.banner.offsetWidth
    R.banner.className = 'h3-banner on ' + (kind ? 'k-' + kind : '')
    bnT = setTimeout(() => { R.banner.className = 'h3-banner' }, 1500)
  }

  // ---------- floating numbers ----------
  const lastFloat = {}
  function floatNum(i, n, kind = 'dmg') {
    const { w } = size(); readScale()
    const er = el.getBoundingClientRect()
    let x, y
    const isMe = i === 'me' || (vm?.me?.i != null && i === vm.me.i)
    const foe = !isMe && vm?.foes?.find(f => f.i === i)
    if (foe && stage?.foeAnchor) { const a = stage.foeAnchor(i); x = a.x; y = (a.top ?? a.y) + 20 * S + 40 * S }
    else if (isMe) { const r = R.mBar.getBoundingClientRect(), hr = R.me.getBoundingClientRect(); x = r.left - er.left + r.width / 2; y = hr.top - er.top - 18 * S }
    else { const d = allyEls.get(i); if (!d) return; const r = d.getBoundingClientRect(); x = r.left - er.left + r.width / 2; y = r.top - er.top }
    const key = String(i), now = performance.now(), lf = lastFloat[key]
    let k = 0
    if (lf && now - lf.t < 900) k = lf.k + 1
    lastFloat[key] = { t: now, k }
    x += k === 0 ? 0 : (k % 2 ? 1 : -1) * 40 * S * Math.ceil(k / 2)
    y += k === 0 ? 0 : 16 * S
    const crit = kind === 'crit'
    const e = document.createElement('div'); e.className = 'h3-num k-' + kind
    const sign = typeof n === 'number' ? (kind === 'dmg' || kind === 'crit' || kind === 'poison' ? '−' : kind === 'block' ? '' : '+') : ''
    const body = typeof n === 'number' ? sign + Math.abs(n) : esc(n)
    e.innerHTML = `${crit ? `<small>${esc(T('crit'))}</small>` : ''}${kind === 'arm' || kind === 'block' ? ico('shield') : ''}<b>${body}</b>`
    e.style.left = clamp(x, 30 * S, w - 30 * S) + 'px'; e.style.top = y + 'px'
    R.fx.appendChild(e)
    e.addEventListener('animationend', () => e.remove())
    setTimeout(() => e.remove(), 2000)
  }

  // ---------- lifecycle ----------
  const ro = new ResizeObserver(() => { safeAt = 0; scaleDirty = true; foeEls.forEach(d => { d.__w = 0 }); R.slots.forEach(b => { b.__w = 0 }); if (vm) layoutHand() })
  ro.observe(el)
  raf = requestAnimationFrame(frame)

  return {
    el,
    render,
    on(n, fn) { (ev[n] || (ev[n] = [])).push(fn); return this },
    off(n, fn) { ev[n] = (ev[n] || []).filter(f => f !== fn); return this },
    peekCard(c) { if (!c) hidePeek(); else showPeek(c, false) },
    tip, turnBanner, floatNum,
    destroy() {
      alive = false; cancelAnimationFrame(raf); ro.disconnect(); clearTimeout(tipTimer); clearTimeout(bnT)
      document.removeEventListener('pointerdown', onDocDown, true); removeEventListener('pointerup', onWinUp)
      el.remove()
    },
  }
}
