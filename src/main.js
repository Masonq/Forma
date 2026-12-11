import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import '@fontsource/cinzel/700.css'
import '@fontsource/cinzel/900.css'
import '@fontsource/cinzel-decorative/900.css'
import '@fontsource/playfair-display-sc/cyrillic-700.css'
import '@fontsource/playfair-display-sc/cyrillic-900.css'
import '@fontsource/playfair-display-sc/700.css'
import '@fontsource/pt-serif/400.css'
import '@fontsource/alegreya/700.css'
import '@fontsource/alegreya/cyrillic-700.css'
import '@fontsource/pt-serif/700.css'
import '@fontsource/pt-serif/cyrillic-400.css'
import '@fontsource/pt-serif/cyrillic-700.css'
import './style.css'
import gsap from 'gsap'
import { t, detectLang, setLang, getLang } from './i18n.js'
import { CT, cardHTML, cname, ename, enemyArt, avaArt, art, effects, effText, suitIcon, AV } from './cards.js'
import { sfx, setSound, soundOn } from './sfx.js'
import { openBattle } from './battle.js'

window.__AV = AV
const tw = window.Telegram?.WebApp
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const Q = new URLSearchParams(location.search)
const startParam = tw?.initDataUnsafe?.start_param || ''
export const S = { st: null, tab: 'home', deckEdit: null, filter: { s: '', r: '', q: '' }, ctab: 'col', stab: 'pass' }

// ---------------- api ----------------
function auth() {
  if (tw?.initData) return { init: tw.initData }
  let g = ''; try { g = localStorage.getItem('ks_g') || '' } catch (e) {}
  return { g }
}
// the server restarts for a second or two on every update: wait and retry instead of failing
const sleep = ms => new Promise(r => setTimeout(r, ms))
async function fetchR(url, opt, tries = 8, codes = [502, 503]) {
  for (let i = 0; ; i++) {
    try { const r = await fetch(url, opt); if (!codes.includes(r.status) || i >= tries) return r } catch (e) { if (i >= tries) throw e }
    await sleep(Math.min(3000, 400 * (i + 1)))
  }
}
export async function api(p, body = {}, boot = false) {
  const r = await fetchR('/api/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...auth(), ...body }) }, p.startsWith('battle/get') ? 2 : 8, boot ? [500, 502, 503, 504] : [502, 503])
  if (r.status === 401 && !tw?.initData) { await guest(); return api(p, body) }
  const j = await r.json().catch(() => ({}))
  if (!r.ok) { const e = new Error(j.detail || 'err'); e.code = j.detail; throw e }
  return j
}
async function guest() {
  const r = await fetchR('/api/guest', { method: 'POST' }, 8, [500, 502, 503, 504]); const j = await r.json()
  try { localStorage.setItem('ks_g', j.g) } catch (e) {}
}
export function setState(st) { if (st) { S.st = st; renderTop() } }
export function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2200)
}
export function errToast(e) {
  const m = { energy: t('no_energy'), money: t('no_money'), guest: t('guest_buy') }[e?.code]
  toast(m || t('err'))
}
const haptic = k => { try { tw?.HapticFeedback?.impactOccurred(k || 'light') } catch (e) {} }
export { haptic }

const fmt = n => { n = +n || 0; return n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e4 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : '' + n }
export { fmt }
const IC = {
  gold: `<i class="ico gold"></i>`, gems: `<i class="ico gem"></i>`, energy: `<i class="ico en"></i>`, xp: `<i class="ico xp"></i>`,
}
export { IC }
const rankName = i => CT.ranks?.[i]?.[getLang() === 'ru' ? 1 : 2] || ''

// ---------------- top bar ----------------
const UI = n => art('ui2/' + n)
export { UI }
const U3 = n => art('ui3/' + n)
function renderTop() {
  const s = S.st; if (!s) return
  const pct = Math.max(2, Math.min(100, (s.xp - s.xp0) / Math.max(1, s.xp1 - s.xp0) * 100))
  $('#hdr').innerHTML = `
    <button class="h3-ava" id="bMe"><img class="h3-pic" src="${avaArt(s.ava)}" onerror="this.remove()"><img class="h3-frame" src="${U3('avaframe.png')}"><b class="h3-lv">${s.lvl}</b></button>
    <b class="h3-name">${esc(s.name)}</b>
    <span class="h3-xp"><i style="width:calc(${pct * 2.28} * var(--v))"></i><img src="${U3('xpbar.webp')}"></span>
    <button class="h3-pill gold" data-go="shop"><img src="${U3('pill_gold.webp')}"><b>${fmt(s.gold)}</b></button>
    <button class="h3-pill gem" data-go="gems"><img src="${U3('pill_gem.webp')}"><b>${fmt(s.gems)}</b></button>
    <button class="h3-pill en" id="bEn"><img src="${U3('pill_en.webp')}"><b>${s.energy}</b></button>`
  $('#bMe').onclick = () => { sfx.tap(); go('top') }
  $$('#hdr [data-go]').forEach(b => b.onclick = () => { sfx.tap(); S.stab = 'shop'; go('shop'); if (b.dataset.go === 'gems') setTimeout(() => $('#gemsBlock')?.scrollIntoView({ behavior: 'smooth' }), 80) })
  $('#bEn').onclick = () => toast(s.energy >= s.emax ? `${t('energy')}: ${s.energy}/${s.emax}` : `${t('energy')}: ${s.energy}/${s.emax} · ${t('next_energy')} ${Math.floor(s.enext / 60)}:${String(s.enext % 60).padStart(2, '0')}`)
  $$('#tabs [data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === S.tab))
  const badge = (k, v) => { const e = $(`#tabs [data-t="${k}"] .dot`); if (e) e.style.display = v ? 'block' : 'none' }
  const p = s.pass, claimable = Array.from({ length: p.lv }, (_, i) => i + 1).some(l => !p.f.includes(l) || (p.prem && !p.p.includes(l)))
  badge('shop', claimable || !s.shop.bought.includes('free')); badge('cards', (s.new || []).length); badge('top', s.mail || s.daily.can)
  document.body.classList.toggle('lang-ru', getLang() === 'ru')
}
const esc = s => (s ?? '').toString().replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
export { esc }

// ---------------- navigation ----------------
export function go(tab) {
  S.tab = tab; $('#app').className = 'pg-' + tab; $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === tab))
  const m = $('#main'); m.scrollTop = 0
  ;({ home, cards, shop, top })[tab]()
  gsap.fromTo('#main > *', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .25, stagger: .03, clearProps: 'all' })
}

// ---------------- HOME ----------------
const ru = () => getLang() === 'ru'
const RUBTN = n => UI(n + (ru() ? '_ru' : '') + '.png')
const R = n => '/art/r/' + n + '?v=' + AV
const px = (x, y, w, h, y0) => `left:calc(${x} * var(--u));top:calc(${y - y0} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`
export function untilMidnight() {
  const d = new Date(), m = new Date(d); m.setHours(24, 0, 0, 0)
  const x = Math.max(0, Math.floor((m - d) / 1000)), p = n => String(n).padStart(2, '0')
  return `${p(Math.floor(x / 3600))}:${p(Math.floor(x / 60) % 60)}:${p(x % 60)}`
}
const sp = n => String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
// number that always fits its pill: shrink the font when the text is long
export const fitN = (txt, w, max) => `<span style="font-size:calc(${Math.min(max, Math.floor(w / (String(txt).length * .6)))} * var(--u))">${txt}</span>`
function home() {
  const s = S.st, b = s.boss
  const pct = Math.max(0, Math.min(1, (s.xp - s.xp0) / Math.max(1, s.xp1 - s.xp0)))
  const el = (y0, x, y, w, h, cls, inner, tag) => { const [tn, ...at] = (tag || 'button').split(' '); return `<${tn} ${at.join(' ')} class="${cls}" style="${px(x, y, w, h, y0)}">${inner || ''}</${tn}>` }
  const T = (...a) => el(0, ...a), B = (...a) => el(1080, ...a)
  const A = (x, y, w, h, cls, inner) => `<button class="${cls}" style="left:calc(${x} * var(--u));top:calc(var(--at) + ${(y - 200) / 1060} * var(--ah));width:calc(${w} * var(--u));height:calc(${h} * var(--u))">${inner}</button>`
  const freeGift = !s.shop.bought.includes('free')
  $('#main').innerHTML = `<section class="r1">
    <div class="r1-mid"><img class="r1-art" src="${R('home_art.webp')}" alt="">
      ${A(1016, 574, 130, 142, 'r1-ab r1-mail', `<img src="${R('home_mail.webp')}" alt="">${s.mail ? `<em>${s.mail > 9 ? '9+' : s.mail}</em>` : ''}`)}
      ${A(1016, 728, 130, 122, 'r1-ab r1-gift', `<img src="${R('home_gift.webp')}" alt="">${freeGift ? '<i class="r1-gdot"></i>' : ''}`)}
    </div>
    <div class="r1-top"><img class="r1-bg" src="${R('home_top.webp')}" alt="">
      ${T(33, 38, 124, 124, 'r1-ava', `<img src="${avaArt(s.ava)}" onerror="this.parentNode.remove()" alt="">`, 'span')}
      ${T(205, 50, 258, 52, 'r1-name', esc(s.name), 'b')}
      ${T(470, 55, 90, 42, 'r1-vip', `VIP ${s.vip || 0}`, 'b')}
      ${T(211, 118, Math.max(6, 345 * pct), 16, 'r1-xpf', '', 'i')}
      ${T(206, 146, 180, 38, 'r1-lv', `Ур. ${s.lvl}`, 'b')}
      ${T(300, 146, 258, 38, 'r1-xpt', `${sp(s.xp - s.xp0)} / ${sp(s.xp1 - s.xp0)} XP`, 'b')}
      ${T(684, 46, 120, 68, 'r1-num', fitN(sp(s.gold), 120, 34), 'b')}
      ${T(954, 46, 108, 68, 'r1-num', fitN(sp(s.gems), 108, 34), 'b')}
      ${T(674, 137, 130, 55, 'r1-num', fitN(`${s.energy}/${s.emax}`, 130, 34), 'b')}
      ${T(0, 0, 192, 200, 'r1-hit', '', 'button id="hMe"')}
      ${T(618, 40, 250, 80, 'r1-hit', '', 'button data-sh="gold"')}
      ${T(880, 40, 252, 80, 'r1-hit', '', 'button data-sh="gems"')}
      ${T(618, 132, 186, 64, 'r1-hit', '', 'button id="hEn"')}
      ${T(804, 132, 62, 64, 'r1-hit', '', 'button data-sh="gold"')}
      ${T(1030, 128, 100, 80, 'r1-hit', '', 'button id="hSet"')}
    </div>
    <div class="r1-bot"><img class="r1-bg" src="${R('home_bot.webp')}" alt="">
      ${B(650, 1175, 482, 137, 'r1-hit', '', 'button id="hEv"')}
      ${B(968, 1270, 150, 38, 'r1-tm', untilMidnight(), 'b id="hTm"')}
      ${B(120, 1360, 915, 200, 'r1-hit', '', 'button id="hPlay"')}
      ${B(37, 1650, 523, 194, 'r1-hit', '', 'button data-m="duel"')}
      ${B(420, 1664, 120, 36, 'r1-rt', s.rating, 'b')}
      ${B(586, 1650, 529, 194, 'r1-hit', '', 'button data-m="team"')}
      ${B(37, 1865, 523, 189, 'r1-hit', '', 'button data-m="boss"')}
      ${B(586, 1865, 529, 189, 'r1-hit', '', 'button data-m="quick"')}
      ${B(31, 2096, 1095, 130, 'r1-hit', '', 'button id="hDaily"')}
      ${s.daily.can ? B(1048, 2122, 34, 34, 'r1-dot', '', 'i') : B(843, 2132, 236, 73, 'r1-off', '', 'i')}
      ${B(30, 2250, 200, 204, 'r1-hit', '', 'button data-nav="home"')}
      ${B(240, 2250, 220, 204, 'r1-hit', '', 'button data-nav="cards"')}
      ${B(486, 2236, 180, 218, 'r1-hit', '', 'button id="hNavPlay"')}
      ${B(710, 2250, 200, 204, 'r1-hit', '', 'button data-nav="shop"')}
      ${B(928, 2250, 200, 204, 'r1-hit', '', 'button data-nav="top"')}
      ${navDot() ? B(835, 2310, 30, 30, 'r1-dot', '', 'i') : ''}
    </div>
  </section>`
  const on = (sel, f) => $$(sel).forEach(e => e.onclick = ev => { sfx.tap(); haptic(); f(e, ev) })
  on('#hMe', () => go('top'))
  on('[data-sh]', e => { S.stab = 'shop'; go('shop'); if (e.dataset.sh === 'gems') setTimeout(() => $('#gemsBlock')?.scrollIntoView({ behavior: 'smooth' }), 80) })
  on('#hEn', () => toast(s.energy >= s.emax ? `${t('energy')}: ${s.energy}/${s.emax}` : `${t('energy')}: ${s.energy}/${s.emax} · ${t('next_energy')} ${Math.floor(s.enext / 60)}:${String(s.enext % 60).padStart(2, '0')}`))
  on('#hSet', () => openSettings())
  on('.r1-mail', () => openMail())
  on('.r1-gift', () => { S.stab = 'shop'; go('shop') })
  on('#hEv', () => openMaze())
  on('#hPlay', () => s.active ? resume(s.active) : openSearch())
  on('#hNavPlay', () => s.active ? resume(s.active) : startBattle('quick'))
  on('#hDaily', () => openDaily())
  on('[data-nav]', e => { if (e.dataset.nav === 'cards') S.ctab = 'col'; if (e.dataset.nav !== 'home') go(e.dataset.nav) })
  on('[data-m]', e => {
    const k = e.dataset.m
    if (k === 'duel') return openSearch()
    if (k === 'team') return openRoom()
    if (k === 'boss') return b.dead ? toast(t('boss_dead')) : startBattle('boss')
    if (k === 'quick') return startBattle('quick')
  })
  clearInterval(S.hT); S.hT = setInterval(() => { const e = $('#hTm'); if (e) e.textContent = untilMidnight(); else clearInterval(S.hT) }, 1000)
}
function navDot() {
  const s = S.st, p = s.pass
  return Array.from({ length: p.lv }, (_, i) => i + 1).some(l => !p.f.includes(l) || (p.prem && !p.p.includes(l))) || !s.shop.bought.includes('free')
}

export async function startBattle(mode) {
  try { haptic('medium'); const r = await api('battle/start', { mode }); openBattle(r.bid, r.b, onBattleEnd) }
  catch (e) { errToast(e) }
}
async function resume(bid) { try { const v = await api('battle/get', { bid, seq: -9 }); openBattle(bid, v, onBattleEnd) } catch (e) { errToast(e); refresh() } }
async function onBattleEnd(view, again) {
  await refresh()
  if (view?.mode === 'maze' && S.st.maze) return openMaze()
  if (!again) return
  const m = view?.mode
  if (m === 'duel') return openSearch()
  if (m === 'team') return openRoom()
  if (m === 'maze') return openMaze()
  startBattle(m === 'boss' && !S.st.boss.dead && S.st.boss.tries < 3 ? 'boss' : 'quick')
}
export async function refresh() { try { setState(await api('state')); if (S.tab) go(S.tab) } catch (e) {} }

// ---------------- sheets / modals ----------------
export function sheet(html, cls = '') {
  const o = document.createElement('div'); o.className = 'ov ' + cls
  o.innerHTML = `<div class="sh">${html}</div>`; document.body.appendChild(o)
  const close = () => { gsap.to(o, { opacity: 0, duration: .18, onComplete: () => o.remove() }) }
  o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-x]')) { sfx.tap(); close() } })
  gsap.fromTo(o.querySelector('.sh'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .28, ease: 'power3.out' })
  o.close = close; return o
}
const head = (title, sub = '') => `<div class="sh-h"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" data-x>×</button></div>`

function rwHTML(rw) {
  if (!rw) return ''
  const it = []
  if (rw.gold) it.push(`<span>${IC.gold}<b>+${fmt(rw.gold)}</b></span>`)
  if (rw.gems) it.push(`<span>${IC.gems}<b>+${rw.gems}</b></span>`)
  if (rw.energy) it.push(`<span>${IC.energy}<b>+${rw.energy}</b></span>`)
  if (rw.xp) it.push(`<span>${IC.xp}<b>+${rw.xp}</b></span>`)
  if (rw.pack) it.push(`<span class="pk"><img src="${art('ui/pack_' + rw.pack + '.webp')}" onerror="this.remove()"><b>${t('p_' + rw.pack)}</b></span>`)
  return `<div class="rw">${it.join('')}</div>`
}
export { rwHTML }

async function openDaily() {
  const s = S.st, n = s.daily.n, can = s.daily.can, cur = can ? n % 7 : (n - 1 + 7) % 7
  const o = sheet(head(t('daily')) + `<div class="days">${CT.daily.map((rw, i) => `<div class="dd${i < cur || (!can && i === cur) ? ' got' : ''}${can && i === cur ? ' now' : ''}">
      <small>${t('day')} ${i + 1}</small>${rwHTML(rw)}</div>`).join('')}</div>
      <button class="btn gold wide" id="bTake" ${can ? '' : 'disabled'}>${can ? t('take') : t('claimed')}</button>`)
  $('#bTake', o).onclick = async () => {
    try { const r = await api('daily'); setState(r.st); sfx.big(); o.close(); if (r.got?.length) showCards(r.got); else toast('+'); go(S.tab) } catch (e) { errToast(e) }
  }
}

async function openMail() {
  const r = await api('mail').catch(() => ({ rows: [] }))
  const tt = s => { const p = (s || '').split('|'); return getLang() === 'en' && p[1] ? p[1] : p[0] }
  const o = sheet(head(t('mail')) + (r.rows.length ? r.rows.map(m => `<div class="mail${m.claimed ? ' done' : ''}">
      <div><b>${esc(tt(m.title))}</b><p>${esc(tt(m.text))}</p>${rwHTML(m.att)}</div>
      ${Object.keys(m.att || {}).length ? `<button class="btn ${m.claimed ? 'dim' : 'gold'}" data-id="${m.id}" ${m.claimed ? 'disabled' : ''}>${m.claimed ? t('claimed') : t('take')}</button>` : ''}
    </div>`).join('') : `<p class="empty">${t('mail_empty')}</p>`))
  $$('[data-id]', o).forEach(b => b.onclick = async () => {
    try { const x = await api('mail/claim', { id: +b.dataset.id }); setState(x.st); sfx.coin(); b.disabled = true; b.textContent = t('claimed'); b.className = 'btn dim'; if (x.got?.length) showCards(x.got); go(S.tab) } catch (e) { errToast(e) }
  })
}

async function openFriends() {
  const r = await api('friends').catch(() => ({ rows: [], link: '' }))
  const o = sheet(head(t('friends'), t('invite_d')) + `
    <div class="invite"><button class="btn gold" id="bInv">${t('invite')}</button><button class="btn dim" id="bCopy">${t('copy')}</button></div>
    ${r.rows.length ? r.rows.map(f => `<div class="lrow"><span class="ava sm"><img src="${avaArt(f.ava)}" onerror="this.remove()"><em>${f.lvl}</em></span>
      <span class="grow"><b>${esc(f.name)}</b><small>${f.on ? `<i class="on"></i>${t('online')}` : `${t('rating')} ${f.rating}`}</small></span><span class="rt">${f.rating}</span></div>`).join('')
      : `<p class="empty">${t('no_friends')}</p>`}`)
  const link = r.link || location.origin
  $('#bInv', o).onclick = () => share(link, t('invite_d'))
  $('#bCopy', o).onclick = () => { navigator.clipboard?.writeText(link); toast(t('copied')) }
}
export function share(url, text) {
  const u = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
  if (tw?.openTelegramLink) tw.openTelegramLink(u); else if (navigator.share) navigator.share({ url, text }).catch(() => {}); else { navigator.clipboard?.writeText(url); toast(t('copied')) }
}

function openSettings() {
  const o = sheet(head(t('settings')) + `
    <div class="set"><span>${t('language')}</span><div class="seg"><button data-l="ru" class="${getLang() === 'ru' ? 'on' : ''}">Русский</button><button data-l="en" class="${getLang() === 'en' ? 'on' : ''}">English</button></div></div>
    <div class="set"><span>${t('sound')}</span><div class="seg"><button data-s="1" class="${soundOn() ? 'on' : ''}">${t('on')}</button><button data-s="0" class="${soundOn() ? '' : 'on'}">${t('off')}</button></div></div>
    <div class="set col"><span>${t('promo')}</span><div class="row"><input id="iPromo" maxlength="24" autocomplete="off"><button class="btn gold" id="bPromo">${t('apply')}</button></div></div>
    <p class="ver">v${S.st.v}</p>`)
  $$('[data-l]', o).forEach(b => b.onclick = async () => { setLang(b.dataset.l); api('lang', { l: b.dataset.l }).catch(() => {}); o.close(); renderStatic(); go(S.tab) })
  $$('[data-s]', o).forEach(b => b.onclick = () => { setSound(b.dataset.s === '1'); $$('[data-s]', o).forEach(x => x.classList.toggle('on', x === b)) })
  $('#bPromo', o).onclick = async () => {
    try { const r = await api('promo', { code: $('#iPromo', o).value }); setState(r.st); sfx.big(); o.close(); if (r.got?.length) showCards(r.got); else toast('✓'); go(S.tab) } catch (e) { toast(t('err')) }
  }
}

function openProfile() {
  const s = S.st, r = CT.ranks, wr = s.wins + s.losses ? Math.round(s.wins / (s.wins + s.losses) * 100) : 0
  const pct = Math.min(100, (s.xp - s.xp0) / Math.max(1, s.xp1 - s.xp0) * 100)
  sheet(head(esc(s.name)) + `
    <div class="prof"><span class="ava lg"><img src="${avaArt(s.ava)}" onerror="this.remove()"><em>${s.lvl}</em></span>
      <div class="grow"><div class="lvbar"><i style="width:${pct}%"></i></div><small>${t('level')} ${s.lvl} · ${s.xp - s.xp0}/${s.xp1 - s.xp0}</small></div></div>
    <div class="stats"><div><b>${s.rating}</b><small>${t('rating')}</small></div><div><b>${s.wins}</b><small>${t('victory')}</small></div><div><b>${wr}%</b><small>WR</small></div><div><b>${Object.keys(s.cards).length}/45</b><small>${t('cards')}</small></div></div>
    <div class="ranks">${r.map((x, i) => `<div class="rkrow${i === s.rank ? ' on' : ''}"><i class="rk rk${i}"></i><b>${x[2]}</b><small>${x[0]}+</small></div>`).join('')}</div>`)
}

// ---------------- CARDS ----------------
// ---------------- COLLECTION (r2 reference) ----------------
const R2CH = [[28, 214], [230, 448], [460, 646], [662, 879], [894, 1138]], R2BUB = [170, 412, 614, 851, 1106]
const R2SC = [212, 355, 503, 654, 806], R2RAR = ['', 'C', 'R', 'E', 'L'], R2SU = ['', 'k', 'b', 'r', 's']
const SORTS = ['rar', 'cost', 'name']
function cardsR2() {
  const s = S.st, owned = s.cards, all = Object.keys(CT.cards), f = S.filter, q = (f.q || '').toLowerCase()
  const got = all.filter(c => owned[c]).length, pct = got / Math.max(1, all.length)
  const deck = s.deck, newSet = new Set(s.new || [])
  const cnt = r => all.filter(c => !r || CT.cards[c].r === r).length
  const canUp = c => owned[c] && owned[c].lv < 5 && owned[c].n - 1 >= CT.up_copies[owned[c].lv]
  const sm = S.sortm || 'rar', ri = c => 'CREL'.indexOf(CT.cards[c].r)
  const list = all.filter(c => (!f.s || CT.cards[c].suit === f.s) && (!f.r || CT.cards[c].r === f.r) && (!q || cname(c).toLowerCase().includes(q)))
    .sort((a, b) => (!!owned[b] - !!owned[a]) || (sm === 'cost' ? CT.cards[a].cost - CT.cards[b].cost || ri(a) - ri(b)
      : sm === 'name' ? cname(a).localeCompare(cname(b), 'ru') : ri(a) - ri(b) || CT.cards[a].cost - CT.cards[b].cost))
  const P = (x, y, w, h) => `left:calc(${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`
  const fx = 265, fw = 775 * pct
  $('#main').innerHTML = `<section class="r2"><div class="r2-sc" id="r2sc">
    <div class="r2-top"><img class="r2-bg" src="${R('coll_top.webp')}" alt="">
      <button class="r2-hit" id="r2Back" style="${P(10, 6, 92, 110)}" aria-label="back"></button>
      <b class="r2-sub" style="${P(400, 73, 286, 34)}">${got} / ${all.length} собрано</b>
      <b class="r2-num" style="${P(786, 24, 90, 36)}">${sp(s.gold)}</b>
      <b class="r2-num" style="${P(786, 75, 90, 36)}">${sp(s.gems)}</b>
      <b class="r2-num" style="${P(997, 75, 88, 36)}">${s.energy}</b>
      <button class="r2-hit" data-sh="gold" style="${P(735, 18, 192, 48)}"></button>
      <button class="r2-hit" data-sh="gems" style="${P(940, 18, 192, 48)}"></button>
      <button class="r2-hit" data-sh="gems" style="${P(735, 70, 192, 48)}"></button>
      <button class="r2-hit" id="r2En" style="${P(940, 70, 192, 48)}"></button>
      <input class="r2-q" id="iQ" style="${P(105, 148, 913, 56)}" placeholder="Поиск карты, героя или масти..." value="${esc(f.q || '')}" autocomplete="off" enterkeyhint="search">
      <button class="r2-hit" id="r2Sort2" style="${P(1042, 138, 84, 70)}" aria-label="sort"></button>
      ${R2CH.map(([x0, x1], i) => `<button class="r2-chip" data-fr="${R2RAR[i]}" style="${P(x0, 236, x1 - x0, 80)}">${f.r === R2RAR[i] ? `<img src="${R('chip_a' + i + '.webp')}" alt="">` : ''}</button>
        <b class="r2-cnt${f.r === R2RAR[i] ? ' on' : ''}" style="${P(R2BUB[i] - 26, 259, 52, 36)}">${cnt(R2RAR[i])}</b>`).join('')}
      ${R2SC.map((cx, i) => `<button class="r2-suit${f.s === R2SU[i] ? ' on' : ''}" data-fs="${R2SU[i]}" style="${P(cx - 70, 336, 140, 148)}"><i class="r2-ring"></i>${f.s === R2SU[i] ? `<img src="${R('suit_l' + i + '.webp')}" alt="">` : ''}</button>`).join('')}
      <button class="r2-hit" id="r2Sort" style="${P(906, 380, 220, 60)}" aria-label="sort"></button>
      <i class="r2-fill" style="${P(fx, 512, Math.max(0, fw), 26)}"></i>
      <img class="r2-die" src="${R('pdie.webp')}" style="${P(fx + fw - 27, 500, 54, 48)}" alt="">
      <b class="r2-pct" style="${P(1074, 508, 74, 32)}">${Math.round(pct * 100)}%</b>
    </div>
    <div class="cgrid r2-grid">${list.map(c => cardHTML(c, { lv: owned[c]?.lv, n: owned[c]?.n, locked: !owned[c], isNew: newSet.has(c), inDeck: deck.includes(c), up: canUp(c) })).join('') || `<p class="empty">—</p>`}</div>
  </div>
  <div class="r2-bot"><img class="r2-bg" src="${R('coll_bot.webp')}" alt="">
    <button class="r2-hit" id="bDeckMode" style="${P(312, 12, 488, 72)}"></button>
    <button class="r2-hit" id="r2Deck" style="${P(30, 96, 200, 130)}"></button>
    <button class="r2-hit" style="${P(250, 96, 200, 130)}"></button>
    <button class="r2-hit" id="r2Play" style="${P(474, 86, 132, 140)}"></button>
    <button class="r2-hit" data-nav="shop" style="${P(670, 96, 200, 130)}"></button>
    <button class="r2-hit" data-nav="top" style="${P(890, 96, 220, 130)}"></button>
    ${navDot() ? `<i class="r2-dot" style="${P(790, 108, 26, 26)}"></i>` : ''}
  </div></section>`
  const on = (sel, fn) => $$(sel).forEach(e => e.onclick = ev => { sfx.tap(); haptic(); fn(e, ev) })
  on('#r2Back', () => go('home'))
  on('[data-sh]', e => { S.stab = 'shop'; go('shop'); if (e.dataset.sh === 'gems') setTimeout(() => $('#gemsBlock')?.scrollIntoView({ behavior: 'smooth' }), 80) })
  on('#r2En', () => toast(`${t('energy')}: ${s.energy}/${s.emax}`))
  on('[data-fr]', e => { f.r = e.dataset.fr; cardsR2() })
  on('[data-fs]', e => { f.s = e.dataset.fs; cardsR2() })
  on('#r2Sort,#r2Sort2', () => { S.sortm = SORTS[(SORTS.indexOf(sm) + 1) % 3]; toast({ rar: 'Сортировка: по редкости', cost: 'Сортировка: по стоимости', name: 'Сортировка: по имени' }[S.sortm]); cardsR2() })
  on('#bDeckMode,#r2Deck', () => { S.ctab = 'deck'; go('cards') })
  on('#r2Play', () => s.active ? resume(s.active) : startBattle('quick'))
  on('[data-nav]', e => go(e.dataset.nav))
  const iq = $('#iQ'); let tm
  iq.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { f.q = iq.value; const y = $('#r2sc').scrollTop; cardsR2(); $('#r2sc').scrollTop = y; const n = $('#iQ'); n.focus(); n.setSelectionRange(99, 99) }, 250) }
  $$('.r2-grid .card[data-c]').forEach(el => el.onclick = () => { sfx.tap(); cardDetail(el.dataset.c) })
  if (newSet.size) api('seen').then(() => { S.st.new = []; renderTop() }).catch(() => {})
}

function cards() {
  const r2 = S.ctab !== 'deck' && ru(); $('#app').classList.toggle('r2on', r2); if (r2) return cardsR2()
  const s = S.st, owned = s.cards, all = Object.keys(CT.cards)
  const got = all.filter(c => owned[c]).length
  const deck = S.deckEdit || s.deck
  const f = S.filter, q = (f.q || '').toLowerCase()
  const cnt = r => all.filter(c => !r || CT.cards[c].r === r).length
  const list = all.filter(c => (!f.s || c[0] === f.s) && (!f.r || CT.cards[c].r === f.r) && (!q || cname(c).toLowerCase().includes(q)))
    .sort((a, b) => (!!owned[b] - !!owned[a]) || ('CREL'.indexOf(CT.cards[a].r) - 'CREL'.indexOf(CT.cards[b].r)) || CT.cards[a].cost - CT.cards[b].cost)
  const canUp = c => owned[c] && owned[c].lv < 5 && owned[c].n - 1 >= CT.up_copies[owned[c].lv]
  const newSet = new Set(s.new || [])
  const deckMode = S.ctab === 'deck'
  $('#main').innerHTML = `
    <div class="ptitle"><b>${deckMode ? t('deck') : t('collection_t')}</b><i></i></div>
    <p class="plaque-sub">${deckMode ? `${deck.length}/12 · ${t('deck_need')}` : `${got} / ${all.length} ${t('collected')}`}</p>
    ${deckMode ? `
    <div class="cgrid deck">${deck.map(c => cardHTML(c, { lv: owned[c]?.lv, inDeck: true })).join('')}${Array.from({ length: Math.max(0, 12 - deck.length) }, () => '<div class="card empty"></div>').join('')}</div>
    <h3 class="sub">${t('collection')}</h3>
    <div class="cgrid">${all.filter(c => owned[c] && !deck.includes(c)).map(c => cardHTML(c, { lv: owned[c].lv, n: owned[c].n })).join('')}</div>
    <div class="dock"><button class="btn dim" id="bBack">${t('back')}</button><button class="btn gold" id="bSaveDeck" ${S.deckEdit && deck.length === 12 ? '' : 'disabled'}>${t('save_deck')}</button></div>`
    : `
    <label class="search"><i></i><input id="iQ" placeholder="${t('search_ph')}" value="${esc(f.q || '')}" autocomplete="off"></label>
    <div class="chips">${['', 'C', 'R', 'E', 'L'].map(x => `<button data-fr="${x}" class="r${x} ${f.r === x ? 'on' : ''}"><i></i>${x ? t('r_' + x) : t('all')}<em>${cnt(x)}</em></button>`).join('')}</div>
    <div class="suits"><span>${t('suits')}:</span>${['', 'k', 'b', 'r', 's'].map(x => `<button data-fs="${x}" class="sb${f.s === x ? ' on' : ''}"><img src="${UI('suit_' + (x || 'all') + '.png')}"><small>${x ? t('s_' + x) : t('all')}</small></button>`).join('')}</div>
    <div class="prog"><span>${t('progress_c')}</span><div class="pbar"><i style="width:${got / all.length * 100}%"></i><span class="pb-die" style="left:calc(${got / all.length * 100}% - 12px)"></span></div><b>${Math.round(got / all.length * 100)}%</b></div>
    <div class="cgrid">${list.map(c => cardHTML(c, { lv: owned[c]?.lv, n: owned[c]?.n, locked: !owned[c], isNew: newSet.has(c), inDeck: deck.includes(c), up: canUp(c) })).join('') || `<p class="empty">—</p>`}</div>
    <div class="dock"><button class="imgbtn deckbtn" id="bDeckMode"><img src="${UI('btn_deck' + (getLang() === 'ru' ? '_ru' : '') + '.png')}">${getLang() === 'ru' ? '' : `<b>${t('make_deck')}</b>`}</button></div>`}`
  $$('[data-fs]').forEach(b => b.onclick = () => { f.s = b.dataset.fs; sfx.tap(); cards() })
  $$('[data-fr]').forEach(b => b.onclick = () => { f.r = b.dataset.fr; sfx.tap(); cards() })
  const iq = $('#iQ'); if (iq) { let tm; iq.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { f.q = iq.value; cards(); const n = $('#iQ'); n.focus(); n.setSelectionRange(99, 99) }, 250) } }
  $$('.cgrid .card[data-c]').forEach(el => el.onclick = () => { sfx.tap(); cardDetail(el.dataset.c) })
  $('#bDeckMode') && ($('#bDeckMode').onclick = () => { S.ctab = 'deck'; sfx.tap(); go('cards') })
  $('#bBack') && ($('#bBack').onclick = () => { S.ctab = 'col'; S.deckEdit = null; go('cards') })
  $('#bSaveDeck') && ($('#bSaveDeck').onclick = async () => {
    try { setState(await api('deck', { deck: S.deckEdit })); S.deckEdit = null; sfx.build(); toast('✓'); cards() } catch (e) { errToast(e) }
  })
  if (newSet.size && !deckMode) api('seen').then(() => { S.st.new = []; renderTop() }).catch(() => {})
}

function cardDetail(cid) {
  const s = S.st, own = s.cards[cid], deck = S.deckEdit || s.deck, inDeck = deck.includes(cid)
  const lv = own?.lv || 1, need = own && lv < 5 ? CT.up_copies[lv] : 0, gold = own && lv < 5 ? CT.up_gold[lv] : 0
  const o = sheet(`<button class="x float" data-x>×</button><div class="cd">${cardHTML(cid, { lv, locked: !own })}</div>
    ${own ? `
    <div class="cd-lv"><span>${t('level')} ${lv}/5</span>${lv < 5 ? `<div class="pbar"><i style="width:${Math.min(100, (own.n - 1) / need * 100)}%"></i></div><small>${t('copies')}: ${own.n - 1}/${need}</small>` : `<small>${t('max_lv')}</small>`}</div>
    ${lv < 5 ? `<div class="cd-next"><small>${t('level')} ${lv + 1}:</small> ${effects(cid, lv + 1).map(([op, n]) => t('e_' + op, { n })).join('. ')}</div>` : ''}
    <div class="cd-act">
      ${lv < 5 ? `<button class="btn gold" id="bUp" ${own.n - 1 >= need && s.gold >= gold ? '' : 'disabled'}>${t('upgrade')} · ${IC.gold}${gold}</button>` : ''}
      <button class="btn ${inDeck ? 'dim' : 'blue'}" id="bDeck">${inDeck ? t('remove_deck') : t('add_deck')}</button>
      <button class="btn dim" id="bAva">${t('make_ava')}</button>
    </div>` : `<p class="empty">${t('locked')}</p>`}`, 'cardsheet')
  if (!own) return
  $('#bUp') && ($('#bUp').onclick = async () => {
    try { setState(await api('upgrade', { c: cid })); sfx.big(); haptic('heavy'); o.close(); go('cards'); setTimeout(() => cardDetail(cid), 200) } catch (e) { errToast(e) }
  })
  $('#bDeck').onclick = () => {
    const d = (S.deckEdit || s.deck).slice()
    if (inDeck) d.splice(d.indexOf(cid), 1)
    else { if (d.length >= 12) return toast(t('deck_full')); d.push(cid) }
    S.deckEdit = d; o.close(); go('cards')
  }
  $('#bAva').onclick = async () => { try { setState(await api('ava', { c: cid })); o.close(); toast('✓') } catch (e) { errToast(e) } }
}

// ---------------- pack opening ----------------
const RAR_HEAD = { C: 'got_c', R: 'got_r', E: 'got_e', L: 'got_l' }
export function showCards(got, packKey) {
  if (!got?.length) return
  if (getLang() === 'ru') return showCardsR3(got, packKey)
  const order = got.map((c, i) => [c, i]).sort((a, b) => 'CREL'.indexOf(CT.cards[a[0]].r) - 'CREL'.indexOf(CT.cards[b[0]].r)).map(x => x[0])
  const o = document.createElement('div'); o.className = 'packov'
  o.innerHTML = `<div class="pk-rays"></div><div class="pk-top"><div class="plaque"><span>${t('pack_open')}</span></div></div>
    <div class="pk-stage">
      ${packKey ? `<button class="pk-box" id="pkBox">${getLang() === 'ru' ? `<img class="pack-art fate" src="${UI('pack_fate.png')}">` : packHTML(packKey)}<small>${t('tap_open')}</small></button>` : ''}
      <div class="pk-reveal" id="pkRev"></div>
    </div>
    <div class="pk-bot" id="pkBot" style="opacity:0"><button class="imgbtn takeall" id="pkAll"><img src="${UI('btn_takeall' + (getLang() === 'ru' ? '_ru' : '') + '.png')}">${getLang() === 'ru' ? '' : `<b class="ib-d">${t('take_all')}</b>`}</button>
      <p class="pk-n">✓ ${t('cards_added', { n: got.length })}</p><p class="pk-pg" id="pkPg"></p></div>`
  document.body.appendChild(o)
  let i = -1
  const show = () => {
    i++; if (i >= order.length) return close()
    const c = order[i], r = CT.cards[c].r, own = S.st.cards[c]
    const odds = CT.odds?.[r]
    $('#pkRev', o).innerHTML = `<h2 class="pk-h r-${r}">${t(RAR_HEAD[r])}</h2><p class="pk-sub">${t('r_' + r)}${odds ? ` · ${t('chance')} ${odds}%` : ''}</p>
      <div class="pk-fan">${order.length > 1 ? '<i class="fb l"></i><i class="fb r"></i>' : ''}<div class="pk-card r-${r}">${cardHTML(c, { lv: own?.lv, isNew: own?.n === 1 })}</div></div>`
    $('#pkPg', o).innerHTML = `${i + 1} / ${order.length}${order.length > 1 ? ` · ${t('tap_next')}` : ''}`
    o.className = 'packov rr-' + r
    gsap.fromTo($('.pk-card', o), { rotationY: 180, scale: .6, opacity: 0 }, { rotationY: 0, scale: 1, opacity: 1, duration: .6, ease: 'back.out(1.4)' })
    gsap.fromTo($('.pk-h', o), { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, delay: .15, ease: 'back.out(2)' })
    if (r === 'E' || r === 'L') { sfx.big(); haptic('heavy') } else sfx.hop()
  }
  const close = () => { gsap.to(o, { opacity: 0, duration: .2, onComplete: () => o.remove() }); renderTop() }
  const start = () => { gsap.to('#pkBot', { opacity: 1, duration: .3 }); show() }
  $('#pkRev', o).onclick = () => show()
  $('#pkAll', o).onclick = close
  if (packKey) {
    const box = $('#pkBox', o); gsap.fromTo(box, { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(1.7)' })
    gsap.to($('.pack-art', box), { rotation: 2.5, yoyo: true, repeat: -1, duration: .14, ease: 'sine.inOut', delay: .5 })
    box.onclick = () => { sfx.boom(); haptic('heavy'); gsap.to(box, { scale: 1.5, opacity: 0, duration: .35, onComplete: () => { box.remove(); start() } }) }
  } else start()
}

// pack opening per reference r3: reference background + live overlays at reference pixel coordinates
const PK_DOTS = [395, 483, 577, 669, 758]
const ST_ATK = ['dmg', 'pierce', 'aoe', 'exec', 'atkplus', 'poison', 'poisonall', 'weak'], ST_DEF = ['arm', 'heal', 'teamarm', 'life', 'cleanse'], ST_EN = ['mana', 'draw', 'dice', 'reroll', 'fate', 'boost']
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c }
function showCardsR3(got, packKey) {
  const s = S.st, n = got.length, ids = Object.keys(CT.cards)
  const order = got.map((c, i) => [c, i]).sort((a, b) => 'CREL'.indexOf(CT.cards[b[0]].r) - 'CREL'.indexOf(CT.cards[a[0]].r) || a[1] - b[1]).map(x => x[0])
  const R = f => `/art/r/${f}?v=${AV}`
  const P = (x, y, w, h) => `left:calc(${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`
  const ov = document.createElement('div'); ov.className = 'pk3'
  const step = n > 5 ? Math.min(88, 380 / (n - 1)) : 0
  const dotX = k => n <= 5 ? PK_DOTS[k + Math.floor((5 - n) / 2)] + ((5 - n) % 2 ? 44 : 0) : 577 - (n - 1) * step / 2 + k * step
  const packName = packKey ? ({ small: 'Малый пак', big: 'Большой пак', epic: 'Эпический пак', legend: 'Легендарный пак' }[packKey] || '') : ''
  ov.innerHTML = `<div class="pk3-s"><img class="pk3-bg" src="${R('pk_bg.webp')}" alt="">
    <b class="pk3-num" style="${P(590, 30, 116, 36)}">${sp(s.gold)}</b>
    <b class="pk3-num" style="${P(790, 30, 82, 36)}">${sp(s.gems)}</b>
    <b class="pk3-num" style="${P(990, 30, 74, 36)}">${s.energy}</b>
    <h2 class="pk3-h" id="pk3H" style="${P(150, 250, 852, 92)}"></h2>
    <p class="pk3-pill" id="pk3Pill" style="${P(352, 336, 372, 36)}"></p>
    <div class="pk3-card" id="pk3Card" style="${P(300, 386, 556, 880)}"></div>
    <p class="pk3-pack" style="${P(395, 1606, 270, 40)}">${packName ? `${packName.toUpperCase()} • ×${n}` : `×${n}`}</p>
    <button class="pk3-hit" id="pk3All" style="${P(236, 1686, 680, 104)}" aria-label="${t('take_all')}"></button>
    <p class="pk3-added" style="${P(280, 1826, 592, 34)}"><i>✓</i>${n} ${plural(n, 'карта', 'карты', 'карт')} ${n === 1 ? 'добавлена' : 'добавлено'} в коллекцию</p>
    <div class="pk3-dots">${order.map((c, k) => `<i class="pk3-d" style="left:calc(${dotX(k)} * var(--u))"></i>`).join('')}</div>
    <p class="pk3-pg" id="pk3Pg" style="${P(500, 1926, 152, 30)}"></p>
  </div>`
  document.body.appendChild(ov)
  let i = -1
  const show = () => {
    i++; if (i >= order.length) return close()
    const c = order[i], cd = CT.cards[c], r = cd.r, own = s.cards[c], lv = own?.lv || 1
    const odds = CT.odds?.[r], ef = effects(c, lv), sum = ops => ef.filter(([op]) => ops.includes(op)).reduce((a, [, v]) => a + (+v || 0), 0)
    const st = [sum(ST_ATK), sum(ST_DEF), sum(ST_EN)], idx = ids.indexOf(c) + 1
    const isNew = own?.n === 1
    const H = $('#pk3H', ov); H.className = 'pk3-h r-' + r; H.textContent = t('got_' + r.toLowerCase())
    $('#pk3Pill', ov).textContent = `${t('r_' + r).toUpperCase()}${odds ? ` • ШАНС ${odds}%` : ''}`
    const card = $('#pk3Card', ov); card.className = 'pk3-card r-' + r
    card.innerHTML = `<div class="pk3-art"><img src="${art('cards/' + c + '.webp')}" alt="" onerror="this.remove()"></div>
      <img class="pk3-fr" src="${R('pk_frame.webp')}" alt="">
      <b class="pk3-rib">${t('r_' + r).toUpperCase()}</b>
      <b class="pk3-cost">${cd.cost}</b>
      <b class="pk3-new">${isNew ? 'НОВАЯ' : '×' + (own?.n || 1)}</b>
      <b class="pk3-name" style="--fs:${Math.min(46, Math.floor(600 / Math.max(1, cname(c).length)))}">${cname(c)}</b>
      <p class="pk3-type">${suitIcon(cd.suit)}<span>${t('s_' + cd.suit).toUpperCase()} • УРОВЕНЬ ${lv}</span></p>
      ${st.map((v, k) => `<b class="pk3-sv" style="left:calc(${[448, 602, 758][k] - 300} * var(--u))">${v}</b><i class="pk3-bar b${k}" style="left:calc(${[390, 544, 699][k] - 300} * var(--u));width:calc(${[94, 96, 100][k]} * var(--u))"><i style="width:${Math.min(100, v / 12 * 100)}%"></i></i>`).join('')}
      <b class="pk3-ab">Эффект карты</b>
      <p class="pk3-desc">${effText(c, lv) || '—'}</p>
      <div class="pk3-stars">${[0, 1, 2, 3, 4].map(k => `<img src="${R('pk_star.webp')}" class="${k < lv ? 'on' : ''}" alt="">`).join('')}</div>
      <b class="pk3-no">№ ${String(idx).padStart(3, '0')}/${ids.length}</b>`
    $$('.pk3-d', ov).forEach((d, k) => d.classList.toggle('on', k === i))
    $('#pk3Pg', ov).textContent = `${i + 1} / ${n}`
    gsap.fromTo(card, { scale: .55, y: 60, opacity: 0, rotation: -4 }, { scale: 1, y: 0, opacity: 1, rotation: 0, duration: .55, ease: 'back.out(1.5)' })
    gsap.fromTo([H, $('#pk3Pill', ov)], { scale: 1.5, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, delay: .12, ease: 'back.out(2)', stagger: .06 })
    if (r === 'E' || r === 'L') { sfx.big(); haptic('heavy') } else sfx.hop()
  }
  const close = () => { gsap.to(ov, { opacity: 0, duration: .2, onComplete: () => ov.remove() }); renderTop() }
  $('#pk3All', ov).onclick = e => { e.stopPropagation(); sfx.tap(); close() }
  ov.onclick = () => show()
  gsap.fromTo(ov, { opacity: 0 }, { opacity: 1, duration: .25 })
  sfx.boom(); haptic('heavy'); show()
}

const PACK_ART = { small: 'k8', big: 'r10', epic: 's11', legend: 'k12' }
export function packHTML(k) {
  return `<span class="pack-art p-${k}"><i class="pa-b"></i><i class="pa-b b2"></i><span class="pa-f"><img src="${art('cards/' + PACK_ART[k] + '.webp')}" onerror="this.remove()"><b>${t('p_' + k)}</b><i class="pa-d"></i></span></span>`
}

// ---------------- SHOP (pass + shop) ----------------
function shop() {
  const s = S.st, sh = s.shop
  $('#main').innerHTML = `<div class="seg big top-tabs"><button data-st="pass" class="${S.stab === 'pass' ? 'on' : ''}"><i class="ti ti-pass"></i>${t('pass_title')}</button><button data-st="shop" class="${S.stab === 'shop' ? 'on' : ''}"><i class="ti ti-shop"></i>${t('shop')}</button></div><div id="stBody"></div>`
  $$('[data-st]').forEach(b => b.onclick = () => { S.stab = b.dataset.st; sfx.tap(); shop() })
  S.stab === 'pass' ? pass() : shopBody()
}
function shopBody() {
  const s = S.st, sh = s.shop, el = $('#stBody')
  const offer = o => {
    const done = sh.bought.includes(o.k)
    const body = o.card ? `<div class="of-card">${cardHTML(o.card, { lv: s.cards[o.card]?.lv, small: true })}<em>×${o.n}</em></div>`
      : o.energy ? `<div class="of-ico"><i class="ico en xl"></i><b>+${o.energy}</b></div>` : `<div class="of-ico"><i class="ico chest xl"></i><b>+${o.gold}</b></div>`
    const price = o.cur === 'free' ? t('free') : `${o.cur === 'gold' ? IC.gold : IC.gems}${o.price}`
    return `<button class="offer${done ? ' done' : ''}${o.cur === 'free' ? ' free' : ''}" data-of="${o.k}" ${done ? 'disabled' : ''}>${body}<span class="pr">${done ? t('bought') : price}</span></button>`
  }
  const tag = { small: '', big: 'tag_hit', epic: 'tag_epic', legend: 'tag_best' }
  el.innerHTML = `
    <div class="sec-h"><i class="ico chest"></i><span>${t('packs')}</span></div>
    <div class="packs">${Object.entries(CT.packs).map(([k, p]) => `<button class="pack p-${k}" data-p="${k}">${tag[k] ? `<em class="ptag">${t(tag[k])}</em>` : ''}
      <img class="pk-img2" src="${UI('pack_' + k + '.png')}"><span class="pk-tx"><b>${t('p_' + k)}</b><small>${t('p_' + k + '_d')}</small><span class="pr ${p.cur}">${p.cur === 'gold' ? IC.gold : IC.gems}${p.price}</span></span></button>`).join('')}</div>
    <div class="sec-h"><i class="ico clock"></i><span>${t('daily_offers')}</span><em><i class="ico clock"></i><b id="shT">${untilMidnight()}</b></em></div>
    <div class="offers">${sh.offers.map(offer).join('')}</div>
    <div class="sec-h" id="gemsBlock"><i class="ico gem"></i><span>${t('gems_for_stars')}</span></div>
    <div class="gemsrow">${Object.entries(CT.stars).filter(([k]) => k !== 'pass').map(([k, it]) => `<button class="gpack${it.best ? ' best' : ''}" data-sk="${k}">
      ${it.best ? `<em>${t('best')}</em>` : ''}<i class="ico gem xl g${k}"></i><b>${it.gems}</b><span class="pr"><i class="ico star"></i>${it.stars}</span></button>`).join('')}</div>`
  clearInterval(S.shT); S.shT = setInterval(() => { const e = $('#shT'); if (e) e.textContent = untilMidnight(); else clearInterval(S.shT) }, 1000)
  $$('[data-p]').forEach(b => b.onclick = async () => {
    const k = b.dataset.p, p = CT.packs[k]
    if (s[p.cur] < p.price) return toast(t('no_money'))
    try { const r = await api('pack', { p: k }); setState(r.st); showCards(r.got, k); shopBody() } catch (e) { errToast(e) }
  })
  $$('[data-of]').forEach(b => b.onclick = async () => {
    try { const r = await api('shop', { k: b.dataset.of }); setState(r.st); sfx.coin(); if (r.got?.length) showCards(r.got); shopBody() } catch (e) { errToast(e) }
  })
  $$('[data-sk]').forEach(b => b.onclick = () => buyStars(b.dataset.sk))
}
export async function buyStars(item) {
  if (!tw?.initData) return toast(t('guest_buy'))
  try {
    const r = await api('buy', { item })
    tw.openInvoice(r.url, async st => { if (st === 'paid') { sfx.big(); for (let i = 0; i < 6; i++) { await new Promise(r => setTimeout(r, 1200)); await refresh() } } })
  } catch (e) { errToast(e) }
}

// ---------------- PASS ----------------
function pass() {
  const s = S.st, p = s.pass, P = CT.pass, el = $('#stBody'), RU = getLang() === 'ru'
  const into = p.lv >= P.lv ? P.xp : p.xp - p.lv * P.xp
  const ic = rw => rw.pack ? `<img class="pi-pack" src="${UI('pack_' + rw.pack + '.png')}">` : rw.gems ? `<img src="${UI('gem_on.png')}">` : `<img src="${UI('rw_gold.png')}">`
  const lbl = rw => rw.pack ? t('p_' + rw.pack) : rw.gems ? `${rw.gems} ${t('gems').toLowerCase()}` : `${fmt(rw.gold)} ${t('gold').toLowerCase()}`
  const cell = (rw, lv, prem) => {
    const got = (prem ? p.p : p.f).includes(lv), open = lv <= p.lv, lock = prem && !p.prem, can = open && !got && !lock, here = lv === Math.max(1, p.lv)
    return `<button class="pc${got ? ' got' : ''}${can ? ' can' : ''}${lock ? ' lock' : ''}${prem ? ' prem' : ''}" data-lv="${lv}" data-pr="${prem ? 1 : 0}" ${can ? '' : 'disabled'}>
      <span class="pc-i">${ic(rw)}</span><b>${lbl(rw)}</b>${got ? '<i class="ck"></i>' : lock ? '<i class="lk"></i>' : ''}${can ? `<em>${t('claim')}</em>` : ''}</button>`
  }
  const days = Math.max(1, Math.ceil((new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth() + 1, 1)) - Date.now()) / 864e5))
  el.innerHTML = `
    <section class="season2"><img src="${UI('season_banner.webp')}"><span class="sz-chip"><i class="ico clock"></i>${t('days_left', { n: days })}</span></section>
    <div class="pl-row"><span>${t('pass_level')}:</span><b class="pl-n">${p.lv}</b><div class="pbar"><i style="width:${into / P.xp * 100}%"></i><span>${p.lv >= P.lv ? 'MAX' : `${into} / ${P.xp} XP`}</span></div></div>
    <div class="ptrack2">
      <div class="pt-lbls"><span class="lb"><img src="${UI('lbl_free_ru.png')}">${RU ? '' : `<b>${t('pass_free')}</b>`}</span><span class="lb"><img src="${UI('lbl_prem_ru.png')}">${RU ? '' : `<b>${t('pass_prem')}</b>`}</span></div>
      <div class="pt-scroll">${P.f.map((rw, i) => `<div class="pt-col${i + 1 <= p.lv ? ' reached' : ''}${i + 1 === Math.max(1, p.lv) ? ' here' : ''}"><span class="pt-n"><b>${i + 1}</b></span>${cell(rw, i + 1, 0)}${cell(P.p[i], i + 1, 1)}</div>`).join('')}</div>
    </div>
    ${p.prem ? `<div class="prem-on"><i class="ico crown"></i>${t('prem_active')}</div>` : `<button class="prem2" id="bPrem"><img src="${UI('prem_icon.png')}"><span class="grow"><b>${t('prem_title')}</b><small>${t('prem_d')}</small></span><span class="btn gold sm">${t('activate')} <i class="ico star"></i>${CT.stars.pass.stars}</span></button>`}`
  $('#bPrem') && ($('#bPrem').onclick = () => buyStars('pass'))
  $$('.pc[data-lv]').forEach(b => b.onclick = async () => {
    try { const r = await api('pass/claim', { lv: +b.dataset.lv, prem: +b.dataset.pr }); setState(r.st); sfx.coin(); if (r.got?.length) showCards(r.got, r.rw.pack); pass() } catch (e) { errToast(e) }
  })
  const sc = $('.pt-scroll'), first = $('.pc.can') || $('.pt-col.here')
  if (sc && first && p.lv > 2) sc.scrollLeft = Math.max(0, (first.closest('.pt-col') || first).offsetLeft - 60)
}

// ---------------- TOP ----------------
let topScope = 'all'
async function top() {
  const s = S.st, wr = s.wins + s.losses ? Math.round(s.wins / (s.wins + s.losses) * 100) : 0
  $('#main').innerHTML = `<div class="ptitle"><b>${t('profile')}</b><i></i></div>
    <div class="prof2"><span class="h-ava big"><img class="h-pic" src="${avaArt(s.ava)}" onerror="this.remove()"><img class="h-frame" src="${UI('avaframe.png')}"></span>
      <div class="grow"><b>${esc(s.name)}</b><small><i class="rk rk${s.rank}"></i>${rankName(s.rank)} · ${s.rating}</small></div></div>
    <div class="pact"><button id="pMail">${t('mail')}${s.mail ? `<em>${s.mail}</em>` : ''}</button><button id="pDaily">${t('daily')}${s.daily.can ? '<i class="rdot"></i>' : ''}</button><button id="pMaze">${t('maze')}</button><button id="bSet2">${t('settings')}</button></div>
    <div class="stats"><div><b>${s.lvl}</b><small>${t('level')}</small></div><div><b>${s.wins}</b><small>${t('victory')}</small></div><div><b>${wr}%</b><small>WR</small></div><div><b>${Object.keys(s.cards).length}/45</b><small>${t('cards')}</small></div></div>
    <div class="ptitle sm"><b>${t('top')}</b><i></i></div><div class="seg big"><button data-sc="all" class="${topScope === 'all' ? 'on' : ''}">${t('world')}</button><button data-sc="friends" class="${topScope === 'friends' ? 'on' : ''}">${t('friends')}</button></div><div id="tl" class="tl"><div class="spin"></div></div>`
  $$('[data-sc]').forEach(b => b.onclick = () => { topScope = b.dataset.sc; top() })
  $('#bSet2').onclick = openSettings; $('#pMail').onclick = openMail; $('#pDaily').onclick = openDaily; $('#pMaze').onclick = () => openMaze()
  const r = await api('top', { scope: topScope }).catch(() => ({ rows: [], pos: 0 }))
  if (S.tab !== 'top') return
  $('#tl').innerHTML = `<div class="mypos"><span>${t('you')}</span><b>${r.pos} ${t('place')}</b><span><i class="rk rk${S.st.rank}"></i>${S.st.rating}</span></div>` +
    (r.rows.length ? r.rows.map((u, i) => `<div class="lrow${u.id === S.st.uid ? ' me' : ''}"><span class="pos pz${i + 1}">${i + 1}</span>
      <span class="ava sm"><img src="${avaArt(u.ava)}" onerror="this.remove()"><em>${u.lvl}</em></span>
      <span class="grow"><b>${esc(u.name)}</b><small><i class="rk rk${u.rank}"></i>${rankName(u.rank)}</small></span><span class="rt">${u.rating}</span></div>`).join('')
      : `<p class="empty">${t('no_friends')}</p>`)
}

// ---------------- duel search ----------------
async function openSearch() {
  if (S.st.energy < CT.modes.duel.energy) return toast(t('no_energy'))
  let stop = false
  const o = sheet(`<div class="search-mm"><div class="ring"><span class="ava lg"><img src="${avaArt(S.st.ava)}" onerror="this.remove()"></span><i></i><i></i></div>
    <h2>${t('searching')}</h2><p>${t('searching_d')}</p><b id="sLeft">15</b><button class="btn dim wide" id="sCancel">${t('cancel')}</button></div>`, 'searchov')
  o.querySelector('.sh').addEventListener('click', e => e.stopPropagation())
  $('#sCancel', o).onclick = () => { stop = true; api('mm/cancel').catch(() => {}); o.close() }
  try {
    let r = await api('mm/join')
    while (!stop && !r.bid) {
      await new Promise(z => setTimeout(z, 1000))
      if (stop) return
      r = await api('mm/poll')
      if (r.gone) r = await api('mm/join')
      if (r.left != null && $('#sLeft', o)) $('#sLeft', o).textContent = Math.max(0, r.left)
    }
    if (stop) return
    sfx.big(); haptic('heavy'); $('h2', o).textContent = t('found')
    const v = await api('battle/get', { bid: r.bid, seq: -9 })
    setTimeout(() => { o.remove(); openBattle(r.bid, v, onBattleEnd) }, 600)
  } catch (e) { o.close(); errToast(e) }
}

// ---------------- 2v2 room ----------------
async function openRoom(code) {
  let room
  try { room = code ? await api('room/join', { code }) : await api('room/create') } catch (e) { return errToast(e) }
  let alive = true
  const o = sheet(head(t('team'), t('vs_pair')) + `<div id="rmBody"></div>`, 'roomov')
  const isHost = () => room.host.id === S.st.uid
  const draw = () => {
    const slot = (u, lbl) => `<div class="rslot${u ? ' on' : ''}"><span class="ava lg">${u ? `<b>${esc(u.name?.[0] || '?')}</b>` : '<i class="dots"></i>'}</span><b>${u ? esc(u.name) : t('waiting_friend')}</b><small>${lbl}</small></div>`
    $('#rmBody', o).innerHTML = `<div class="rslots">${slot(room.host, t('host'))}<span class="vs">+</span>${slot(room.guest, t('guest'))}</div>
      <div class="rcode"><small>${t('code')}</small><b>${room.code}</b></div>
      ${isHost() ? `<p class="hint">${t('room_d')}</p><div class="invite"><button class="btn blue" id="rShare">${t('share')}</button>
        <button class="btn gold" id="rStart" ${room.guest ? '' : 'disabled'}>${t('start')} · ${IC.energy}${CT.modes.team.energy}</button></div>` : `<p class="hint">${t('waiting_host')}</p>`}`
    $('#rShare', o) && ($('#rShare', o).onclick = () => share(room.link || room.url, `${t('team')} — ${t('code')} ${room.code}`))
    $('#rStart', o) && ($('#rStart', o).onclick = async () => { try { room = await api('room/start', { code: room.code }); } catch (e) { errToast(e) } })
  }
  draw()
  const close0 = o.close; o.close = () => { alive = false; if (!room.bid) api('room/leave', { code: room.code }).catch(() => {}); close0() }
  o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-x]')) alive = false })
  while (alive && document.body.contains(o)) {
    await new Promise(z => setTimeout(z, 1200))
    if (!alive) { api('room/leave', { code: room.code }).catch(() => {}); break }
    try {
      const r = await api('room/poll', { code: room.code }); if (r.gone) { o.close(); break }
      const changed = !!r.guest !== !!room.guest; room = r; if (changed) { sfx.hop(); draw() }
      if (r.bid) { alive = false; const v = await api('battle/get', { bid: r.bid, seq: -9 }); o.remove(); openBattle(r.bid, v, onBattleEnd); break }
    } catch (e) {}
  }
}

// ---------------- maze ----------------
async function openMaze() {
  const s = S.st, m = s.maze
  if (!m) {
    const o = sheet(head(t('maze'), t('maze_d')) + `<div class="maze-intro"><div class="mz-path">${Array.from({ length: 6 }, (_, i) => `<i class="${i === 5 ? 'boss' : ''}"></i>`).join('<s></s>')}</div>
      <button class="btn gold wide" id="mzGo">${t('maze_start')} · ${IC.energy}${CT.modes.maze.energy}</button></div>`)
    $('#mzGo', o).onclick = async () => { try { setState(await api('maze/start')); o.close(); openMaze() } catch (e) { errToast(e) } }
    return
  }
  const gift = g => t('g_' + g.k, { n: g.n })
  const o = sheet(head(t('maze'), t('maze_step', { n: m.step + 1 })) + `
    <div class="mz-path">${Array.from({ length: 6 }, (_, i) => `<i class="${i < m.step ? 'done' : i === m.step ? 'now' : ''}${i === 5 ? ' boss' : ''}"></i>`).join('<s></s>')}</div>
    <div class="mz-hp"><span>${t('hp')}</span><div class="hpbar"><i style="width:${m.hp / m.mx * 100}%"></i></div><b>${m.hp}/${m.mx}</b></div>
    ${m.pick ? `<h3 class="sub">${t('maze_pick')}</h3><div class="gifts">${m.pick.map(g => `<button class="gift g-${g.k}" data-g="${g.k}"><i></i><b>${gift(g)}</b></button>`).join('')}</div>`
      : `<button class="btn gold wide" id="mzNext">${t('maze_go')}</button>`}
    <button class="btn dim wide" id="mzQuit">${t('maze_quit')}</button>`)
  $$('[data-g]', o).forEach(b => b.onclick = async () => { try { setState(await api('maze/pick', { k: b.dataset.g })); sfx.coin(); o.remove(); openMaze() } catch (e) { errToast(e) } })
  $('#mzNext', o) && ($('#mzNext', o).onclick = () => { o.remove(); startBattle('maze') })
  $('#mzQuit', o).onclick = async () => { try { setState(await api('maze/quit')); o.close(); go('home') } catch (e) { errToast(e) } }
}

// ---------------- boot ----------------
function renderStatic() {
  const tab = (k, lbl) => `<button class="n3 n3-${k}" data-t="${k}"><span>${t(lbl)}</span><i class="dot"></i></button>`
  $('#tabs').innerHTML = `<img class="n3-bg" src="${U3('navbar.webp')}">` + tab('home', 'home') + tab('cards', 'collection') + `<button class="n3-play" id="tPlay"></button>` + tab('shop', 'shop') + tab('top', 'profile')
  $$('#tabs [data-t]').forEach(b => b.onclick = () => { sfx.tap(); haptic(); if (b.dataset.t === 'cards') S.ctab = 'col'; go(b.dataset.t) })
  $('#tPlay').onclick = () => { sfx.tap(); S.st?.active ? resume(S.st.active) : startBattle('quick') }
  document.title = 'Dreadroll'
}

async function boot() {
  if (tw) { tw.ready(); tw.expand(); try { tw.setHeaderColor('#0b090d'); tw.setBackgroundColor('#0b090d'); tw.disableVerticalSwipes?.() } catch (e) {} }
  detectLang()
  const c = await fetchR('/api/content', { cache: 'no-store' }, 8, [500, 502, 503, 504]).then(r => r.json())
  Object.assign(CT, c)
  const ref = Q.get('ref') || (startParam.startsWith('ref_') ? startParam.slice(4) : '')
  const room = Q.get('room') || (startParam.startsWith('room_') ? startParam.slice(5) : '')
  if (!tw?.initData) { try { if (!localStorage.getItem('ks_g')) await guest() } catch (e) { await guest() } }
  const st = await api('state', { ref }, true)
  if (st.ul) setLang(st.ul)
  S.st = st; renderStatic(); renderTop(); go('home')
  $('#boot').classList.add('gone'); setTimeout(() => $('#boot')?.remove(), 600)
  if (room) openRoom(room)
  else if (st.active) resume(st.active)
  setInterval(() => { if (!document.hidden && !document.querySelector('.battle')) api('state').then(x => { S.st = x; renderTop() }).catch(() => {}) }, 60000)
  window.__ks = { S, go, api, startBattle, showCards, openRoom }
}
boot().catch(e => { console.error(e); window.__E?.unshift((e?.code ? e.code + ': ' : '') + (e?.message || e)); window.__diag ? window.__diag(e?.code === 'bad initData' || e?.code === 'expired' ? 'вход через Telegram не прошёл проверку' : 'ошибка запуска') : ($('#boot').innerHTML = `<p>${t('err')}</p><button onclick="location.reload()">↻</button>`) })
