import gsap from 'gsap'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/800.css'
import '@fontsource/cinzel/700.css'
import '@fontsource/cinzel/900.css'
import './style.css'
import { t, initLang, setLang, lang, applyStatic } from './i18n.js'
import { sfx, soundOn, setSound } from './sfx.js'
import { createDice } from './dice3d.js'

const AV = '10'
const TG = window.Telegram?.WebApp
const inTG = !!(TG && TG.initData)
const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const sleep = ms => new Promise(r => setTimeout(r, ms))
const esc = s => (s ?? '').toString().replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const LS = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } }
const haptic = (k = 'light') => { try { k === 'ok' || k === 'err' ? TG.HapticFeedback.notificationOccurred(k === 'ok' ? 'success' : 'error') : TG.HapticFeedback.impactOccurred(k) } catch (e) {} }

export function fmt(n) {
  n = Math.round(+n || 0); const a = Math.abs(n)
  const f = (v, s) => (v >= 100 ? Math.floor(v) : v >= 10 ? Math.floor(v * 10) / 10 : Math.floor(v * 100) / 100).toString() + s
  return a >= 1e12 ? f(n / 1e12, 'T') : a >= 1e9 ? f(n / 1e9, 'B') : a >= 1e6 ? f(n / 1e6, 'M') : a >= 1e4 ? f(n / 1e3, 'K') : n.toLocaleString('en-US')
}
const mmss = s => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}` }
const art = n => `/art/${n}.webp?v=${AV}`
const STAR = '<svg class="xtr" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>'

// ---------------- API ----------------
let D = null, S = null, busy = false
async function auth() {
  if (inTG) return { init: TG.initData }
  let g = LS.get('kd_g')
  if (!g) { const r = await fetch('/api/guest', { method: 'POST' }).then(r => r.json()); g = r.g; LS.set('kd_g', g) }
  return { g }
}
async function api(path, body = {}) {
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch('/api/' + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...(await auth()), ...body }) })
      if (r.status === 401 && !inTG) { LS.set('kd_g', ''); continue }
      if (!r.ok) throw new Error(r.status)
      const j = await r.json()
      if (j.s) apply(j)
      return j
    } catch (e) { if (i) { toast(t('err')); throw e } await sleep(600) }
  }
}
let regenAt = 0
function apply(j) {
  D = j; S = j.s; regenAt = Date.now() + S.next_die * 1000
  if (j.me?.lang && !LS.get('kd_lang')) setLang(j.me.lang)
}

// ---------------- HUD ----------------
const shown = { coins: 0 }
function setCoins(v, anim = true) {
  const o = { v: shown.coins }
  gsap.killTweensOf(shown)
  if (!anim) { shown.coins = v; $('#vCoins').textContent = fmt(v); return }
  gsap.to(shown, { coins: v, duration: .8, ease: 'power2.out', onUpdate: () => { $('#vCoins').textContent = fmt(shown.coins) } })
}
function hud(anim = true) {
  if (!S) return
  setCoins(S.coins, anim)
  $('#vShields').textContent = S.shields; $('#vDiceRes').textContent = S.dice
  $('#vDice').textContent = `${S.dice}/${S.dice_max}`
  $('#vDiceBar').style.width = Math.min(100, S.dice / S.dice_max * 100) + '%'

  fixMult(); rollLabel()
  $('#newsDot').style.display = D.news?.length ? 'block' : 'none'
  $('#cityDot').style.display = S.costs.some((c, i) => (c && c <= S.coins && !S.dmg[i]) || (S.dmg[i] && S.repair[i] <= S.coins)) ? 'block' : 'none'
  $('#shopDot').style.display = S.daily_in <= 0 ? 'block' : 'none'
  $('#albumDot').style.display = Object.values(S.cards).some(n => n > 1) ? 'block' : 'none'
  const me = D.me
  $('#token span').innerHTML = me.photo ? `<img src="${esc(me.photo)}" alt="">` : `<span>${esc((me.name || 'P')[0])}</span>`
}
setInterval(() => {
  if (!S) return
  const left = (regenAt - Date.now()) / 1000
  if (S.dice >= S.dice_max) $('#vRegen').textContent = t('full')
  else if (left <= 0) { S.dice++; regenAt = Date.now() + 300000; hud(false) }
  else $('#vRegen').textContent = t('next_die', mmss(left))
}, 1000)

// ---------------- multiplier / roll button ----------------
let mult = +LS.get('kd_mult') || 1
function fixMult() { while (mult > 1 && S.dice < mult) mult = D.mults[D.mults.indexOf(mult) - 1] || 1; $('#vMult').textContent = '×' + mult; $('#bMult').classList.toggle('hi', mult > 1) }
$('#bMult').onclick = () => {
  if (!S || busy) return; sfx.tap(); haptic()
  const ok = D.mults.filter(m => m <= Math.max(1, S.dice)); const i = ok.indexOf(mult); mult = ok[(i + 1) % ok.length]; LS.set('kd_mult', mult); fixMult()
  toast(t('mult_hint', mult, mult), 1200)
}
let auto = false
function rollLabel() {
  $('#tRollSub').textContent = auto ? t('auto_on') : S && S.dice < mult ? t('no_dice') : ''
  $('#bRoll').classList.toggle('auto', auto); $('#bRoll').classList.toggle('empty', !!S && S.dice < 1)
}
let holdT = 0, held = false
const rb = $('#bRoll')
rb.addEventListener('pointerdown', () => { held = false; holdT = setTimeout(() => { held = true; auto = true; haptic('medium'); rollLabel(); autoLoop() }, 550) })
rb.addEventListener('pointerup', () => { clearTimeout(holdT); if (held) return; if (auto) { auto = false; rollLabel(); return } doRoll() })
rb.addEventListener('pointerleave', () => clearTimeout(holdT))
rb.addEventListener('contextmenu', e => e.preventDefault())
async function autoLoop() { while (auto) { if (!S || S.dice < mult) { auto = false; break } if (!overlayOpen()) await doRoll(); else await sleep(300) } rollLabel() }

// ---------------- board: the approved concept art is the stage; live pieces sit on its 24 painted tiles ----------------
const N = 24, AW = 1152, AH = 2160
const TILES = [[576, 1399], [472, 1283], [378, 1179], [293, 1086], [216, 999], [144, 918], [74, 840], [171, 754], [259, 674], [342, 600], [422, 527], [501, 454], [579, 382], [657, 454], [742, 528], [817, 603], [899, 679], [985, 757], [1080, 840], [1008, 918], [937, 998], [860, 1084], [774, 1179], [681, 1282]]
const ICON = { coin: 'i_coin', attack: 'i_attack', heist: 'i_heist', shield: 'i_shield', chest: 'i_chest', chance: 'i_chance' }
const depth = y => (y - 382) / (1399 - 382)           // 0 back corner .. 1 front corner
let U = 1, D3 = null                                   // screen px per art px; 3D dice
function buildBoard() {
  const pc = $('#pieces'); pc.querySelectorAll('.pc').forEach(e => e.remove())
  D.board.forEach((k, i) => {
    const [x, y] = TILES[i], e = document.createElement('div'), d = depth(y)
    e.className = 'pc t-' + k; e.dataset.i = i
    e.style.left = x / AW * 100 + '%'; e.style.top = y / AH * 100 + '%'; e.style.zIndex = y
    e.style.setProperty('--s', (76 + 40 * d).toFixed(0))
    e.innerHTML = k === 'start' ? '' : `<img src="${art(ICON[k])}" alt="">`
    pc.appendChild(e)
  })
}
function tileEl(i) { return $(`#pieces .pc[data-i="${i}"]`) }
function center(i) { const [x, y] = TILES[i]; return { x: x * U, y: y * U } }
function placeToken(i, anim = false) {
  const tk = $('#token'), te = tileEl(i); if (!te) return
  const { x, y } = center(i), d = depth(TILES[i][1])
  tk.style.zIndex = TILES[i][1] + 1
  const sc = .72 + .3 * d
  if (!anim) { gsap.set(tk, { x, y, scale: sc }); return }
  return new Promise(res => {
    gsap.timeline({ onComplete: res })
      .to(tk, { x, y, scale: sc, duration: .17, ease: 'power1.inOut' })
      .to(tk.querySelector('span'), { y: -16, duration: .085, ease: 'power2.out', yoyo: true, repeat: 1 }, 0)
      .add(() => { sfx.hop(); te.classList.remove('land'); void te.offsetWidth; te.classList.add('land') }, .16)
  })
}
function layoutBoard() {
  const st = $('#stage'), vw = innerWidth, vh = innerHeight
  const w = Math.min(vw, vh * AW / AH, 620); st.style.width = w + 'px'; st.style.height = w * AH / AW + 'px'
  U = w / AW; $('#sIn').style.setProperty('--u', U + 'px')
  D3 && D3.resize(w, w * AH / AW)
  if (S) placeToken(S.pos)
}
addEventListener('resize', () => layoutBoard())

// ---------------- dice ----------------
const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] }
const FACE = { 1: [0, 0], 6: [0, 180], 3: [0, -90], 4: [0, 90], 5: [-90, 0], 2: [90, 0] }
function makeDie(el) {
  el.innerHTML = '<div class="cube">' + [['f', 1], ['bk', 6], ['r', 3], ['l', 4], ['tp', 5], ['bt', 2]].map(([c, v]) =>
    `<div class="face ${c}">${Array.from({ length: 9 }, (_, i) => `<i class="${PIPS[v].includes(i + 1) ? 'p' : ''}"></i>`).join('')}</div>`).join('') + '</div>'
}
makeDie($('#die1')); makeDie($('#die2'))
function restDice(d1 = 5, d2 = 3) {
  ;[[$('#die1'), d1, -1], [$('#die2'), d2, 1]].forEach(([el, v, sg]) => { const [rx, ry] = FACE[v]; gsap.set(el, { x: sg * 44 * U, y: sg * -8 * U, opacity: 1, scale: 1 }); gsap.set(el.querySelector('.cube'), { rotateX: rx - 18, rotateY: ry + 28 * sg, rotateZ: 0 }) })
}
async function throwDice(d1, d2) {
  sfx.dice(); haptic('medium')
  const tl = gsap.timeline()
  ;[[$('#die1'), d1, -1], [$('#die2'), d2, 1]].forEach(([el, v, sg], k) => {
    const c = el.querySelector('.cube'), [rx, ry] = FACE[v]
    tl.to(el, { y: (-150 - k * 20) * U, x: sg * 70 * U, duration: .32, ease: 'power2.out' }, k * .05)
      .to(el, { y: sg * -8 * U, x: sg * 44 * U, duration: .45, ease: 'bounce.out' }, .32 + k * .05)
      .to(c, { rotateX: rx - 18 + 720 * (k ? 1 : -1), rotateY: ry + 28 * sg + 720, duration: .8, ease: 'power3.out' }, k * .05)
  })
  await tl
  gsap.set($$('#dice .cube'), { rotateX: (i, e) => (gsap.getProperty(e, 'rotateX') % 360), rotateY: (i, e) => (gsap.getProperty(e, 'rotateY') % 360) })
  await sleep(160)
}
function hideDice() {}

// ---------------- roll ----------------
async function doRoll(fromDrag = false) {
  if (busy || !S || overlayOpen()) return
  if (S.dice < mult) { sfx.fail(); haptic('err'); auto = false; rollLabel(); openShop(true); return }
  busy = true; rb.classList.add('press'); $('#bRoll').classList.remove('tut'); hideHint()
  if (!fromDrag) { D3.throwAuto(); sfx.dice() }
  haptic('medium')
  const from = S.pos
  let j
  try { j = await api('roll', { mult }) } catch (e) { await D3.done(); busy = false; rb.classList.remove('press'); auto = false; return }
  rb.classList.remove('press')
  if (j.err) { await D3.done(); busy = false; hud(); if (j.err === 'dice') openShop(true); return }
  const r = j.r
  D3.setResult(r.d[0], r.d[1])
  hud(false); setCoins(shown.coins, false); $('#vCoins').textContent = fmt(shown.coins)
  await D3.done()
  await sleep(180)
  const steps = r.d[0] + r.d[1]
  for (let k = 1; k <= steps; k++) {
    const i = (from + k) % N
    await placeToken(i, true)
    if (i === 0 && r.start) { floatText(0, `+${fmt(r.start)}`, 'gold'); sfx.coin() }
  }
  if (S.tut < 1) api('tut', { step: 1 })
  await resolve(r)
  busy = false; hud()
}
// drag on the board: lift the dice, shake them, release to throw
let dragging = false
function boardPoint(e) { const r = $('#sIn').getBoundingClientRect(); return (e.clientY - r.top) / U }
$('#sIn').addEventListener('pointerdown', e => {
  if (cur !== 'sBoard' || busy || overlayOpen() || !S || !D3) return
  if (e.target.closest('button,nav,.sbtn')) return
  const y = boardPoint(e); if (y < 560 || y > 1495) return
  if (S.dice < mult) { sfx.fail(); haptic('err'); toast(t('no_dice')); return }
  auto = false; rollLabel()
  if (D3.grab(e.clientX, e.clientY)) { dragging = true; hideHint(); haptic('light'); try { e.target.setPointerCapture?.(e.pointerId) } catch (er) {} }
})
addEventListener('pointermove', e => { if (dragging) { D3.move(e.clientX, e.clientY); e.preventDefault() } }, { passive: false })
const endDrag = () => { if (!dragging) return; dragging = false; const tops = D3.release(); if (tops) doRoll(true) }
addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag)
function powerFx() {
  const e = document.createElement('div'); e.className = 'power'; e.textContent = t('full_power'); $('#sIn').appendChild(e)
  gsap.fromTo(e, { scale: .4, opacity: 0 }, { scale: 1, opacity: 1, duration: .35, ease: 'back.out(2.5)' })
  gsap.to(e, { opacity: 0, y: -20, delay: 1.1, duration: .4, onComplete: () => e.remove() })
  $('#stage').classList.add('charged'); setTimeout(() => $('#stage').classList.remove('charged'), 1500)
}
function showHint() { if (LS.get('kd_hint')) return; const h = $('#dragHint'); h && h.classList.add('on') }
function hideHint() { const h = $('#dragHint'); if (h && h.classList.contains('on')) { h.classList.remove('on'); LS.set('kd_hint', '1') } }
async function resolve(r) {
  const i = r.to
  if (r.tile === 'coin') { floatText(i, '+' + fmt(r.coins), 'gold'); coinBurst(tileEl(i)); sfx.coin(); haptic() }
  else if (r.tile === 'shield') {
    if (r.shield) { floatText(i, t('shield_plus'), 'blue'); flyTo(tileEl(i), $('#vShields'), 'i_shield'); sfx.shield() }
    else { floatText(i, '+' + fmt(r.coins), 'gold'); sfx.coin() }
  }
  else if (r.tile === 'chest') { sfx.big(); await cardsModal(r.cards, r.coins); if (r.album) await albumDone(r.album) }
  else if (r.tile === 'chance') { await chanceModal(r); if (r.album) await albumDone(r.album) }
  else if (r.tile === 'attack') await attackScreen()
  else if (r.tile === 'heist') await heistScreen()
  if (r.start && r.tile !== 'start') { /* already floated on pass */ }
  setCoins(S.coins)
}

// ---------------- FX ----------------
function floatText(i, txt, cls = '') {
  const te = tileEl(i), wrap = $('#sIn'); if (!te) return
  const r = te.getBoundingClientRect(), w = wrap.getBoundingClientRect()
  const e = document.createElement('div'); e.className = 'ftxt ' + cls; e.textContent = txt
  e.style.left = r.left - w.left + r.width / 2 + 'px'; e.style.top = r.top - w.top + 'px'; $('#fly').appendChild(e)
  gsap.fromTo(e, { y: 6, scale: .6, opacity: 0 }, { y: -46, scale: 1, opacity: 1, duration: .5, ease: 'back.out(2)' })
  gsap.to(e, { opacity: 0, y: -70, delay: 1, duration: .4, onComplete: () => e.remove() })
}
function flyTo(fromEl, toEl, icon, n = 1) {
  if (!fromEl || !toEl) return
  const a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect()
  for (let k = 0; k < n; k++) {
    const e = document.createElement('img'); e.src = art(icon); e.className = 'flyi'; document.body.appendChild(e)
    gsap.set(e, { x: a.left + a.width / 2 - 14 + (Math.random() - .5) * 30, y: a.top + a.height / 2 - 14 + (Math.random() - .5) * 20, scale: .4 })
    gsap.to(e, { x: b.left + 4, y: b.top + 2, scale: .8, duration: .7 + k * .05, delay: k * .04, ease: 'power2.in', onComplete: () => { e.remove(); gsap.fromTo(toEl, { scale: 1.15 }, { scale: 1, duration: .25 }) } })
  }
}
const coinBurst = el => flyTo(el, $('#vCoins'), 'i_coin', 6)
let toastT
function toast(txt, ms = 1800) {
  const e = document.createElement('div'); e.className = 'toast'; e.textContent = txt; $('#toasts').appendChild(e)
  gsap.fromTo(e, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: .25 }); setTimeout(() => gsap.to(e, { opacity: 0, duration: .3, onComplete: () => e.remove() }), ms)
}

// ---------------- overlays ----------------
const stack = []
const overlayOpen = () => stack.length > 0
function overlay(html, cls = '') {
  const e = document.createElement('div'); e.className = 'ovl ' + cls; e.innerHTML = html; $('#ov').appendChild(e); stack.push(e)
  gsap.fromTo(e, { opacity: 0 }, { opacity: 1, duration: .22 })
  const p = e.querySelector('.panel'); if (p) gsap.fromTo(p, { y: 40, scale: .94 }, { y: 0, scale: 1, duration: .38, ease: 'back.out(1.6)' })
  syncBack(); return e
}
function closeOv(e = stack[stack.length - 1]) {
  if (!e) return; stack.splice(stack.indexOf(e), 1)
  gsap.to(e, { opacity: 0, duration: .18, onComplete: () => e.remove() }); syncBack(); e._res && e._res()
}
const waitClose = e => new Promise(r => { e._res = r })
function sheet(title, body, cls = '') {
  const e = overlay(`<div class="panel sheet ${cls}"><div class="ph"><h2>${title}</h2><button class="x" aria-label="close">✕</button></div><div class="pb">${body}</div></div>`, 'dim')
  e.querySelector('.x').onclick = () => closeOv(e); e.addEventListener('click', ev => { if (ev.target === e) closeOv(e) }); return e
}
function syncBack() {
  if (!TG?.BackButton) return
  if (stack.length || cur !== 'sBoard') TG.BackButton.show(); else TG.BackButton.hide()
}
TG?.BackButton?.onClick(() => { if (stack.length) { const e = stack[stack.length - 1]; if (!e.dataset.lock) closeOv(e) } else go('sBoard') })

// cards
function cardHtml(id, n = 1, cls = '') {
  const rar = (D.cards.find(c => c[0] === id) || [id, 1])[1]
  return `<div class="card r${rar} ${cls}" data-id="${id}"><img src="${art('c_' + id)}" alt=""><b>${t('c_' + id)}</b><span class="rs">${'★'.repeat(rar)}</span>${n > 1 ? `<em>×${n}</em>` : ''}</div>`
}
async function cardsModal(ids, coins) {
  const e = overlay(`<div class="panel reveal"><h2>${t('cards_from_chest')}</h2><div class="cards">${ids.map(id => `<div class="flip"><div class="in"><div class="back"><img src="${art('i_chest')}" alt=""></div>${cardHtml(id, 1, 'front')}</div></div>`).join('')}</div>
    ${coins ? `<p class="gain"><img src="${art('i_coin')}" alt="">+${fmt(coins)}</p>` : ''}<button class="btn gold">${t('collect')}</button></div>`, 'dim')
  e.dataset.lock = 1
  const fl = e.querySelectorAll('.flip .in')
  fl.forEach((x, k) => gsap.to(x, { rotateY: 180, duration: .6, delay: .35 + k * .25, ease: 'back.out(1.4)', onStart: () => { sfx.tap(); haptic() } }))
  e.querySelector('.btn').onclick = () => { closeOv(e); coinBurst($('#bRoll')) }
  await waitClose(e)
}
async function chanceModal(r) {
  const body = r.chance === 'dice' ? `<p class="gain"><img src="${art('i_dice')}" alt="">+${r.dice}</p>` : r.chance === 'card' ? `<div class="cards">${cardHtml(r.cards[0])}</div>`
    : `<p class="gain ${r.coins < 0 ? 'neg' : ''}"><img src="${art('i_coin')}" alt="">${r.coins < 0 ? '−' + fmt(-r.coins) : '+' + fmt(r.coins)}</p>`
  r.coins < 0 ? sfx.fail() : sfx.big()
  const e = overlay(`<div class="panel chance"><img class="hero" src="${art('i_chance')}" alt=""><h2>${t('ch_' + r.chance)}</h2>${body}<button class="btn gold">${t(r.coins < 0 ? 'ok' : 'collect')}</button></div>`, 'dim')
  e.dataset.lock = 1; e.querySelector('.btn').onclick = () => closeOv(e); await waitClose(e)
}
async function albumDone(a) {
  sfx.big(); haptic('ok')
  const e = overlay(`<div class="panel chance"><img class="hero" src="${art('c_diamond')}" alt=""><h2>${t('album_done')}</h2><p class="gain"><img src="${art('i_dice')}" alt="">+${a.dice}</p><p class="gain"><img src="${art('i_coin')}" alt="">+${fmt(a.coins)}</p><button class="btn gold">${t('collect')}</button></div>`, 'dim')
  e.dataset.lock = 1; e.querySelector('.btn').onclick = () => closeOv(e); await waitClose(e)
}
const tag = tg => tg.revenge ? `<span class="tag red">${t('revenge')}</span>` : tg.friend ? `<span class="tag">${t('friend')}</span>` : `<span class="tag mut">${t('rival')}</span>`
const avatar = (p, name, cls = '') => `<div class="av ${cls}">${p ? `<img src="${esc(p)}" alt="">` : `<span>${esc((name || '?')[0])}</span>`}</div>`

// ---------------- attack ----------------
async function attackScreen() {
  const P = D.pending; if (!P || P.kind !== 'attack') return
  const T = P.target; haptic('heavy')
  const e = overlay(`<div class="full attack"><div class="fhead">${avatar(T.photo, T.name, 'lg')}<div><h2>${t('attack_title')}</h2><p>${esc(T.name)} · ${t(T.city_name)} ${tag(T)}</p></div></div>
    <p class="hint">${t('attack_pick')}</p>
    <div class="acity">${T.kinds.map((k, i) => `<button class="ab ${T.b[i] ? '' : 'none'} ${T.dmg[i] ? 'dmg' : ''}" data-i="${i}"><img src="${art('b_' + k)}" alt=""><span class="st">${stars(T.b[i])}</span><i class="cross"></i></button>`).join('')}</div>
    <div class="ares"></div></div>`, 'scene')
  e.dataset.lock = 1
  gsap.from(e.querySelectorAll('.ab'), { y: 40, opacity: 0, stagger: .06, duration: .4, ease: 'back.out(1.5)', clearProps: 'all' })
  await new Promise(res => {
    e.querySelectorAll('.ab').forEach(btn => btn.onclick = async () => {
      if (e._busy) return; e._busy = 1; const i = +btn.dataset.i
      e.querySelectorAll('.ab').forEach(x => x !== btn && x.classList.add('fade'))
      btn.classList.add('aim'); haptic('medium'); await sleep(450)
      let j; try { j = await api('attack', { b: i }) } catch (er) { e._busy = 0; return }
      const R = j.res
      const ex = document.createElement('div'); ex.className = R.result === 'blocked' ? 'bubble' : 'boom'; btn.appendChild(ex)
      if (R.result === 'blocked') { sfx.shield(); haptic('err') } else { sfx.boom(); haptic('heavy'); gsap.fromTo(e.querySelector('.acity'), { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(3,.2)' }) }
      gsap.fromTo(ex, { scale: .2, opacity: 1 }, { scale: 2.2, opacity: 0, duration: .8, ease: 'power2.out' })
      if (R.result !== 'blocked' && R.result !== 'empty') btn.classList.add('dmg')
      await sleep(650)
      const box = e.querySelector('.ares')
      box.innerHTML = `<h3>${t(R.result === 'damaged' ? 'hit' : R.result)}</h3><p class="gain"><img src="${art('i_coin')}" alt="">+${fmt(R.coins)}</p><button class="btn gold">${t('collect')}</button>`
      gsap.fromTo(box, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: 'back.out(1.6)' })
      box.querySelector('.btn').onclick = () => { closeOv(e); coinBurst($('#bRoll')); sfx.coin(); res() }
    })
  })
}
const stars = n => Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')

// ---------------- heist ----------------
async function heistScreen() {
  const P = D.pending; if (!P || P.kind !== 'heist') return
  const T = P.target; haptic('heavy')
  const picks = [...(P.picks || [])]
  const e = overlay(`<div class="full heist"><div class="fhead">${avatar(T.photo, T.name, 'lg')}<div><h2>${t('heist_title')}</h2><p>${esc(T.name)} · ${t(T.city_name)} ${tag(T)}</p></div></div>
    <p class="hint">${t('heist_pick')} · <b class="left">${t('heist_left', 3 - picks.length)}</b></p>
    <div class="safes">${Array.from({ length: 9 }, (_, i) => `<button class="sf" data-i="${i}"><img src="${art('i_safe')}" alt=""><span></span></button>`).join('')}</div>
    <div class="hsum"><span>${t('heist_total')}</span><b class="tot">0</b></div><div class="ares"></div></div>`, 'scene vault')
  e.dataset.lock = 1
  gsap.from(e.querySelectorAll('.sf'), { scale: .5, opacity: 0, stagger: .04, duration: .35, ease: 'back.out(1.7)', clearProps: 'all' })
  let total = 0
  const reveal = (btn, v, faded = false) => {
    btn.classList.add('open'); if (faded) btn.classList.add('faded')
    btn.querySelector('img').src = art(v > 0 ? 'i_safe_open' : 'i_safe'); btn.querySelector('span').textContent = v > 0 ? '+' + fmt(v) : '0'
  }
  await new Promise(res => {
    e.querySelectorAll('.sf').forEach(btn => btn.onclick = async () => {
      if (e._busy || btn.classList.contains('open')) return; e._busy = 1
      const i = +btn.dataset.i; sfx.safe(); haptic('medium')
      gsap.fromTo(btn, { rotate: -6 }, { rotate: 0, duration: .35, ease: 'elastic.out(2,.3)' })
      let j; try { j = await api('heist', { i }) } catch (er) { e._busy = 0; return }
      const R = j.res; reveal(btn, R.v); total += R.v
      if (R.v > 0) { sfx.coin(); haptic() } else sfx.fail()
      gsap.fromTo(btn.querySelector('span'), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .3 })
      const tot = e.querySelector('.tot'), o = { v: total - R.v }; gsap.to(o, { v: total, duration: .5, onUpdate: () => tot.textContent = fmt(o.v) })
      picks.push(i); e.querySelector('.left').textContent = t('heist_left', 3 - picks.length)
      e._busy = 0
      if (R.done) {
        e._busy = 1; await sleep(500)
        e.querySelectorAll('.sf').forEach(b => { const k = +b.dataset.i; if (!R.picks.includes(k)) reveal(b, R.vals[k], true) })
        await sleep(500); sfx.big(); haptic('ok')
        const box = e.querySelector('.ares')
        box.innerHTML = `<h3>${t('heist_done')}</h3><p class="gain"><img src="${art('i_coin')}" alt="">+${fmt(R.total)}</p><button class="btn gold">${t('collect')}</button>`
        gsap.fromTo(box, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: 'back.out(1.6)' })
        box.querySelector('.btn').onclick = () => { closeOv(e); coinBurst($('#bRoll')); sfx.coin(); res() }
      }
    })
  })
}

// ---------------- tabs ----------------
let cur = 'sBoard'
function go(id) {
  if (cur === id) return
  const a = $('#' + cur), b = $('#' + id); cur = id
  $$('#tabs button').forEach(x => x.classList.toggle('on', x.dataset.s === id)); $('#stage').dataset.tab = id
  a.classList.remove('on'); b.classList.add('on'); gsap.fromTo(b, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .25 })
  if (id === 'sCity') renderCity(); if (id === 'sFriends') renderFriends(); if (id === 'sAlbum') renderAlbum(); if (id === 'sShop') renderShop()
  if (id === 'sBoard') requestAnimationFrame(layoutBoard)
  syncBack()
}
$$('#tabs button').forEach(b => b.onclick = () => { sfx.tap(); haptic(); auto = false; go(b.dataset.s) })

// ---------------- empire ----------------
function renderCity() {
  const stars25 = S.b.reduce((a, b) => a + b, 0)
  $('#cityBody').innerHTML = `<div class="chead"><h1>${t(S.city_name)}</h1><p>${t('level', S.city + 1)} · ${t('networth')} <b>${fmt(S.nw)}</b></p>
    <div class="cprog big"><i style="width:${stars25 / 25 * 100}%"></i></div><small>${stars25}/25 · ${t('city_progress')}</small></div>
    <img class="cdist" src="${art('district_n')}" alt="">
    <div class="blist">${S.kinds.map((k, i) => {
      const lvl = S.b[i], dmg = S.dmg[i], price = dmg ? S.repair[i] : S.costs[i], can = price && S.coins >= price
      return `<div class="bc ${dmg ? 'dmg' : ''} ${lvl >= 5 && !dmg ? 'max' : ''}" data-i="${i}"><img src="${art('b_' + k)}" alt="">
        <div class="bi"><b>${t('b_' + k)}</b><span class="st">${stars(lvl)}</span>${dmg ? `<small class="red">${t('damaged')}</small>` : ''}</div>
        ${lvl >= 5 && !dmg ? `<span class="maxed">${t('maxed')}</span>` : `<button class="btn ${can ? 'gold' : 'dis'} bb" data-i="${i}"><small>${t(dmg ? 'repair' : 'build')}</small><span><img src="${art('i_coin')}" alt="">${fmt(price)}</span></button>`}</div>`
    }).join('')}</div>`
  $$('#cityBody .bb').forEach(b => b.onclick = () => doBuild(+b.dataset.i, b))
}
async function doBuild(i, btn) {
  if (busy) return
  const dmg = S.dmg[i], price = dmg ? S.repair[i] : S.costs[i]
  if (S.coins < price) { sfx.fail(); haptic('err'); toast(t('need_coins')); gsap.fromTo(btn, { x: -6 }, { x: 0, duration: .4, ease: 'elastic.out(3,.2)' }); return }
  busy = true
  let j; try { j = await api('build', { b: i }) } catch (e) { busy = false; return }
  busy = false
  const R = j.res; if (R.err) { toast(t('need_coins')); renderCity(); hud(); return }
  sfx.build(); haptic('ok'); hud()
  const card = $(`.bc[data-i="${i}"]`)
  if (card) { const sp = document.createElement('i'); sp.className = 'spark'; card.appendChild(sp); gsap.fromTo(card.querySelector('img'), { scale: 1.25 }, { scale: 1, duration: .5, ease: 'back.out(2)' }) }
  await sleep(350); renderCity()
  if (R.city_up) {
    sfx.big(); haptic('ok')
    const e = overlay(`<div class="panel chance"><img class="hero wide" src="${art('district_n')}" alt=""><h2>${t('city_up')}</h2><p class="big">${t(S.city_name)}</p><p>${t('city_up_sub', R.city_up.dice)}</p><button class="btn gold">${t('continue')}</button></div>`, 'dim')
    e.querySelector('.btn').onclick = () => closeOv(e); await waitClose(e); renderCity()
  }
}

// ---------------- friends & ranking ----------------
let rankScope = 'friends'
async function renderFriends() {
  const inv = D.invite
  $('#friendsBody').innerHTML = `<div class="invite"><img src="${art('i_friends')}" alt=""><div><h2>${t('invite_title')}</h2><p>${t('invite_sub', 25)}</p></div>
    <div class="row"><button class="btn gold" id="bInv">${t('invite_btn')}</button>${inv ? `<button class="btn ghost" id="bCopy">${t('copy_link')}</button>` : ''}</div></div>
    ${!inTG ? `<p class="note">${t('guest')}</p>` : ''}
    <div class="seg"><button data-s="friends" class="${rankScope === 'friends' ? 'on' : ''}">${t('rank_friends')}</button><button data-s="global" class="${rankScope === 'global' ? 'on' : ''}">${t('rank_global')}</button></div>
    <div id="rank"><div class="spin"></div></div>`
  $('#bInv').onclick = () => share()
  $('#bCopy') && ($('#bCopy').onclick = () => { navigator.clipboard?.writeText(inv); toast(t('copied')) })
  $$('#friendsBody .seg button').forEach(b => b.onclick = () => { rankScope = b.dataset.s; renderFriends() })
  const r = await api('top', { scope: rankScope })
  $('#rank').innerHTML = (r.rows.length > 1 || rankScope === 'global' ? r.rows.map((u, k) => `<div class="ru ${u.id === r.me ? 'me' : ''}"><b class="n">${k + 1}</b>${avatar(u.photo, u.name)}<div class="nm"><b>${esc(u.name)}</b><small>${t('level', u.city + 1)}</small></div><span class="nw"><img src="${art('i_coin')}" alt="">${fmt(u.nw)}</span></div>`).join('') : `<p class="empty">${t('friends_none')}</p>`)
    + (rankScope === 'global' ? `<p class="note c">${t('your_rank', r.rank)}</p>` : '')
}
function share() {
  sfx.tap()
  const inv = D.invite
  if (!inv) { toast(t('guest'), 3000); return }
  const txt = lang() === 'ru' ? 'Играй со мной в Kingdice: бросай кубики, строй империю и грабь друзей. Дарю 25 кубиков!' : 'Play Kingdice with me: roll dice, build an empire and raid friends. Here are 25 free dice!'
  const u = `https://t.me/share/url?url=${encodeURIComponent(inv)}&text=${encodeURIComponent(txt)}`
  if (TG?.openTelegramLink) TG.openTelegramLink(u); else window.open(u, '_blank')
}

// ---------------- album ----------------
function renderAlbum() {
  const have = D.cards.filter(([id]) => S.cards[id] > 0).length, dups = Object.values(S.cards).reduce((a, n) => a + Math.max(0, n - 1), 0)
  $('#albumBody').innerHTML = `<div class="chead"><h1>${t('album_title')}</h1><p>${S.album_done ? t('album_done') : t('album_sub')} · <b>${have}/9</b></p>
    <div class="cprog big"><i style="width:${have / 9 * 100}%"></i></div><small>${S.album_done ? '' : t('album_reward', D.album.dice, fmt(D.album.coins))}</small></div>
    <div class="cards grid">${D.cards.map(([id]) => S.cards[id] ? cardHtml(id, S.cards[id]) : cardHtml(id, 0, 'locked')).join('')}</div>
    <button class="btn ${dups ? 'gold' : 'dis'} wide" id="bSell">${dups ? t('sell_dups') + ` (+${D.cards.reduce((a, [id, r]) => a + Math.max(0, (S.cards[id] || 0) - 1) * r * 2, 0)})` : t('sell_none')}</button>`
  $('#bSell').onclick = async () => {
    if (!dups) return; const j = await api('sell'); sfx.big(); toast(t('sold', j.res.dice)); hud(); renderAlbum()
  }
  $$('#albumBody .card:not(.locked)').forEach(c => c.onclick = () => cardSheet(c.dataset.id))
}
async function cardSheet(id) {
  const n = S.cards[id] || 0
  const e = sheet(t('c_' + id), `<div class="cards one">${cardHtml(id, n)}</div>${n > 1 ? `<h3>${t('gift_to')}</h3><div id="gl"><div class="spin"></div></div>` : ''}`)
  if (n < 2) return
  const r = await api('friends')
  const gl = e.querySelector('#gl')
  gl.innerHTML = r.rows.length ? r.rows.map(u => `<div class="ru">${avatar(u.photo, u.name)}<div class="nm"><b>${esc(u.name)}</b></div><button class="btn gold sm" data-to="${u.id}">${t('gift')}</button></div>`).join('') : `<p class="empty">${t('friends_none')}</p><button class="btn gold wide" id="bInv2">${t('invite_btn')}</button>`
  gl.querySelectorAll('[data-to]').forEach(b => b.onclick = async () => {
    const j = await api('gift', { card: id, to: +b.dataset.to })
    if (j.err) { toast(j.err === 'limit' ? 'Limit 5/day' : t('err')); return }
    sfx.coin(); toast(t('gift_sent')); closeOv(e); renderAlbum()
  })
  gl.querySelector('#bInv2') && (gl.querySelector('#bInv2').onclick = share)
}

// ---------------- shop ----------------
function renderShop() {
  const P = D.packs
  $('#shopBody').innerHTML = `<div class="daily ${S.daily_in > 0 ? 'wait' : ''}"><img src="${art('i_gift')}" alt=""><div><h2>${t('daily')}</h2><p><img src="${art('i_dice')}" alt="">+25 · <img src="${art('i_coin')}" alt="">+${fmt(S.base * 3)}</p></div>
    <button class="btn ${S.daily_in > 0 ? 'dis' : 'gold'}" id="bDaily">${S.daily_in > 0 ? t('daily_in', mmss(S.daily_in)) : t('daily_take')}</button></div>
    <div class="packs">${Object.entries(P).map(([k, p]) => `<button class="pack ${p.tag ? 'best' : ''}" data-k="${k}">${p.tag ? `<span class="ribbon">${t('best')}</span>` : ''}
      <img src="${art(p.dice ? 'i_dice' : 'i_shield')}" alt=""><b>${p.dice ? t('dice_pack', p.dice) : t('shields_pack')}</b><span class="price">${STAR}${p.stars}</span></button>`).join('')}</div>
    ${!inTG ? `<p class="note c">${t('only_tg')}</p>` : ''}
    <div class="promo"><h3>${t('promo')}</h3><div class="row"><input id="pcIn" placeholder="${t('promo_ph')}" autocomplete="off" autocapitalize="characters"><button class="btn gold" id="pcGo">${t('apply')}</button></div></div>`
  $('#bDaily').onclick = async () => {
    if (S.daily_in > 0) return
    const j = await api('daily'); if (j.err) return renderShop()
    sfx.big(); haptic('ok'); flyTo($('#bDaily'), $('#vDice'), 'i_dice', 5); coinBurst($('#bDaily')); hud(); renderShop()
  }
  $$('#shopBody .pack').forEach(b => b.onclick = () => buy(b.dataset.k))
  $('#pcGo').onclick = async () => {
    const code = $('#pcIn').value.trim(); if (!code) return
    const j = await api('promo', { code })
    if (j.err) { sfx.fail(); toast(t(j.err === 'used' ? 'promo_used' : 'promo_bad')); return }
    sfx.big(); toast(`+${j.res.dice} / +${fmt(j.res.coins)}`); $('#pcIn').value = ''; hud()
  }
}
async function buy(k) {
  sfx.tap()
  if (!inTG) { toast(t('only_tg')); return }
  const j = await api('buy', { pack: k }); if (!j.link) { toast(t('err')); return }
  TG.openInvoice(j.link, async st => {
    if (st === 'paid') { haptic('ok'); sfx.big(); toast(t('paid')); await sleep(1500); await api('state'); hud() }
  })
}
function openShop(noDice) { if (noDice) toast(t('no_dice')); go('sShop') }
setInterval(() => { if (S && S.daily_in > 0) { S.daily_in--; if (cur === 'sShop' && !(S.daily_in % 1)) { const b = $('#bDaily'); if (b) b.textContent = S.daily_in > 0 ? t('daily_in', mmss(S.daily_in)) : t('daily_take'); if (S.daily_in <= 0) renderShop() } } }, 1000)

// ---------------- news / settings / profile ----------------
$('#bNews').onclick = async () => {
  sfx.tap()
  const e = sheet(t('news'), '<div class="spin"></div>')
  const r = await api('news'); D.news = []; hud()
  const ago = ts => { const s = Date.now() / 1000 - ts; return s < 3600 ? Math.max(1, Math.floor(s / 60)) + 'm' : s < 86400 ? Math.floor(s / 3600) + 'h' : Math.floor(s / 86400) + 'd' }
  const line = n => n.type === 'attack' ? (n.result === 'blocked' ? t('n_attack_blocked', esc(n.actor_name)) : t('n_attack', esc(n.actor_name), t('b_' + (S.kinds[n.amount] || 'casino'))))
    : n.type === 'heist' ? t('n_heist', esc(n.actor_name), fmt(n.amount)) : n.type === 'friend' ? t('n_friend', esc(n.actor_name), n.amount)
      : n.type === 'gift' ? t('n_gift', esc(n.actor_name)) : n.type === 'grant' ? t('n_grant', n.amount) : n.type
  const ic = n => ({ attack: 'i_attack', heist: 'i_safe_open', friend: 'i_dice', gift: 'c_diamond', grant: 'i_chest' }[n.type] || 'i_chance')
  e.querySelector('.pb').innerHTML = r.rows.length ? r.rows.map(n => `<div class="nw-i ${n.seen ? '' : 'new'}"><img src="${art(ic(n))}" alt=""><p>${line(n)}</p><small>${ago(n.ts)}</small></div>`).join('') : `<p class="empty">${t('news_none')}</p>`
}
$('#bSet').onclick = () => {
  sfx.tap()
  const e = sheet(t('settings'), `<div class="set"><span>${t('lang')}</span><div class="seg sm"><button data-l="en" class="${lang() === 'en' ? 'on' : ''}">English</button><button data-l="ru" class="${lang() === 'ru' ? 'on' : ''}">Русский</button></div></div>
    <div class="set"><span>${t('sound')}</span><div class="seg sm"><button data-snd="1" class="${soundOn() ? 'on' : ''}">${t('on')}</button><button data-snd="0" class="${soundOn() ? '' : 'on'}">${t('off')}</button></div></div>
    <h3>${t('how')}</h3><p class="how">${t('how_text')}</p><p class="ver">Kingdice v${AV}</p>`)
  e.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { setLang(b.dataset.l); api('lang', { lang: b.dataset.l }); applyStatic(); $('#stage').dataset.lang = lang(); hud(false); closeOv(e); $('#bSet').onclick() })
  e.querySelectorAll('[data-snd]').forEach(b => b.onclick = () => { setSound(b.dataset.snd === '1'); closeOv(e); $('#bSet').onclick() })
}
$('#vCoins').onclick = () => { sfx.tap(); go('sCity') }

// ---------------- boot ----------------
async function preload() {
  const list = ['stage', 'i_coin', 'i_attack', 'i_heist', 'i_shield', 'i_chest', 'i_chance', 'i_dice', 'bg_n', 'logo']
  await Promise.all(list.map(n => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = art(n); i.decode?.().then(r, r) })))
  setTimeout(() => ['vault', 'i_safe', 'i_safe_open', ...['casino', 'hotel', 'bank', 'tower', 'marina', 'cars'].map(k => 'b_' + k)].forEach(n => { const i = new Image(); i.src = art(n) }), 800)
}
async function boot() {
  if (TG) {
    try { TG.ready(); TG.expand(); TG.setHeaderColor?.('#070b17'); TG.setBackgroundColor?.('#070b17'); TG.disableVerticalSwipes?.(); TG.setBottomBarColor?.('#070b17') } catch (e) {}
  }
  initLang(TG?.initDataUnsafe?.user?.language_code || navigator.language)
  applyStatic()
  $('#bg').style.backgroundImage = `url(${art('bg_n')})`; $('#stage').style.backgroundImage = `url(${art('stage')})`; $('#bRoll').style.backgroundImage = `url(${art('stage')})`
  const ref = new URLSearchParams(location.search).get('ref') || TG?.initDataUnsafe?.start_param || ''
  gsap.to('#loader .lbar i', { width: '60%', duration: 1.2 })
  let j
  try { [j] = await Promise.all([api('state', { ref }), preload()]) } catch (e) { $('#loader .lbar').outerHTML = `<p class="lerr">${t('err')}</p><button class="btn gold" onclick="location.reload()">↻</button>`; return }
  initLang(null, j.me?.lang); applyStatic(); $('#stage').dataset.lang = lang(); $('#stage').dataset.tab = 'sBoard'
  D3 = createDice($('#sBoard'), { onClack: v => { sfx.clack(v); if (v > .35) haptic('light') }, onPower: () => { haptic('heavy'); sfx.coin(); powerFx() } })
  buildBoard(); layoutBoard(); D3.rest(5, 3); hud(false); showHint()
  gsap.to('#loader .lbar i', { width: '100%', duration: .3 })
  await sleep(320)
  gsap.to('#loader', { opacity: 0, duration: .4, onComplete: () => $('#loader').remove() })
  gsap.from('#pieces .pc img', { y: -20, opacity: 0, stagger: { each: .02, from: 'start' }, duration: .4, ease: 'bounce.out' })
  gsap.from('#district', { scale: .85, opacity: 0, duration: .6, delay: .2, ease: 'power2.out' })
  if (j.ref_bonus) toast(`+${j.ref_bonus} dice`)
  if (j.news?.length) { const n = j.news.filter(x => x.type === 'attack' || x.type === 'heist').length; if (n) gsap.fromTo('#bNews', { rotate: -18 }, { rotate: 0, duration: .8, ease: 'elastic.out(3,.2)', repeat: 2 }) }
  if (D.pending) { await sleep(400); D.pending.kind === 'attack' ? await attackScreen() : await heistScreen(); hud() }
  if (S.tut < 1) $('#bRoll').classList.add('tut')
  setInterval(async () => { if (!busy && !overlayOpen() && document.visibilityState === 'visible') { await api('state'); hud() } }, 60000)
  document.addEventListener('visibilitychange', async () => { if (document.visibilityState === 'visible' && !busy && !overlayOpen() && S) { await api('state'); hud() } })
  window.__kd = { get S() { return S }, get D() { return D }, get D3() { return D3 }, get busy() { return busy }, get cur() { return cur }, doRoll, go, api }
}
boot()
