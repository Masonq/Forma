import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/700.css'
import './style.css'
import gsap from 'gsap'
import { t, detectLang, setLang, getLang } from './i18n.js'
import { CT, cardHTML, cname, ename, enemyArt, avaArt, art, effects, suitIcon } from './cards.js'
import { sfx, setSound, soundOn } from './sfx.js'
import { openBattle } from './battle.js'

const AV = '1'
window.__AV = AV
const tw = window.Telegram?.WebApp
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const Q = new URLSearchParams(location.search)
const startParam = tw?.initDataUnsafe?.start_param || ''
export const S = { st: null, tab: 'home', deckEdit: null, filter: { s: '', r: '' }, ctab: 'col' }

// ---------------- api ----------------
function auth() {
  if (tw?.initData) return { init: tw.initData }
  let g = ''; try { g = localStorage.getItem('ks_g') || '' } catch (e) {}
  return { g }
}
export async function api(p, body = {}) {
  const r = await fetch('/api/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...auth(), ...body }) })
  if (r.status === 401 && !tw?.initData) { await guest(); return api(p, body) }
  const j = await r.json().catch(() => ({}))
  if (!r.ok) { const e = new Error(j.detail || 'err'); e.code = j.detail; throw e }
  return j
}
async function guest() {
  const r = await fetch('/api/guest', { method: 'POST' }); const j = await r.json()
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
const rankName = i => (getLang() === 'ru' ? CT.ranks?.[i]?.[1] : CT.ranks?.[i]?.[2]) || ''

// ---------------- top bar ----------------
function renderTop() {
  const s = S.st; if (!s) return
  $('#hdr').innerHTML = `
    <button class="me" id="bMe"><span class="ava"><img src="${avaArt(s.ava)}" onerror="this.remove()"><em>${s.lvl}</em></span>
      <span class="who"><b>${esc(s.name)}</b><small><i class="rk rk${s.rank}"></i>${rankName(s.rank)}</small></span></button>
    <div class="res">
      <button class="pill" data-go="shop">${IC.gold}<b>${fmt(s.gold)}</b></button>
      <button class="pill" data-go="gems">${IC.gems}<b>${fmt(s.gems)}</b><i class="plus"></i></button>
      <button class="pill en" id="bEn">${IC.energy}<b>${s.energy}</b><small>/${s.emax}</small></button>
    </div>`
  $('#bMe').onclick = () => openProfile()
  $$('#hdr [data-go]').forEach(b => b.onclick = () => { sfx.tap(); go('shop'); if (b.dataset.go === 'gems') setTimeout(() => $('#gemsBlock')?.scrollIntoView({ behavior: 'smooth' }), 60) })
  $('#bEn').onclick = () => toast(s.energy >= s.emax ? `${t('energy')}: ${s.energy}/${s.emax}` : `${t('next_energy')} ${Math.floor(s.enext / 60)}:${String(s.enext % 60).padStart(2, '0')}`)
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === S.tab))
  const badge = (k, v) => { const e = $(`#tabs [data-t="${k}"] .dot`); if (e) e.style.display = v ? 'block' : 'none' }
  const p = s.pass, claimable = Array.from({ length: p.lv }, (_, i) => i + 1).some(l => !p.f.includes(l) || (p.prem && !p.p.includes(l)))
  badge('pass', claimable); badge('shop', !s.shop.bought.includes('free')); badge('cards', (s.new || []).length)
}
const esc = s => (s ?? '').toString().replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
export { esc }

// ---------------- navigation ----------------
export function go(tab) {
  S.tab = tab; $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === tab))
  const m = $('#main'); m.scrollTop = 0
  ;({ home, cards, shop, pass, top })[tab]()
  gsap.fromTo('#main > *', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .25, stagger: .03, clearProps: 'all' })
}

// ---------------- HOME ----------------
function modeTile(k, ico, extra = '') {
  return `<button class="mode m-${k}" data-m="${k}"><span class="m-ico"><img src="${art('ui/mode_' + k + '.webp')}" onerror="this.remove()">${ico}</span>
    <span class="m-tx"><b>${t(k)}</b><small>${t(k + '_d')}</small>${extra}</span><span class="m-en">${IC.energy}${CT.modes[k].energy}</span></button>`
}
const MICO = {
  duel: '<svg viewBox="0 0 24 24"><path d="M5 3l7 7-2 2-7-7V3zm14 0h2v2l-9 9-2-2zM4 16l4 4-2 2-1-1-2 2-1-1 2-2-1-1zm16 0l2 2-1 1 2 2-1 1-2-2-1 1-2-2z"/></svg>',
  team: '<svg viewBox="0 0 24 24"><path d="M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm8 0a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM1 20c0-3.5 3-6 7-6s7 2.5 7 6v1H1zm15.5-6c3.5 0 6.5 2 6.5 5.5V21h-6v-1c0-2.3-.9-4.3-2.4-5.7.6-.2 1.2-.3 1.9-.3z"/></svg>',
  boss: '<svg viewBox="0 0 24 24"><path d="M3 8l4 3 5-7 5 7 4-3-2 11H5zm2 12h14v2H5z"/></svg>',
  maze: '<svg viewBox="0 0 24 24"><path d="M3 3h18v18H3zm2 2v14h14V5zm2 2h10v2H9v4h6v-2h-4V9h6v6H7z"/></svg>',
}
function home() {
  const s = S.st, b = s.boss, mz = s.maze
  $('#main').innerHTML = `
    <section class="hero">
      <div class="logo"><img src="${art('ui/logo.webp')}" onerror="this.remove()"><h1>${t('title')}</h1></div>
      ${s.active ? `<button class="cta resume" id="bResume"><span>${t('continue')}</span><small>${t('round')}</small></button>` :
      `<button class="cta" id="bPlay"><span>${t('play')}</span><small>${t('quick')} · ${IC.energy}${CT.modes.quick.energy}</small></button>`}
      <div class="quick-row">
        <button class="qbtn${s.daily.can ? ' hot' : ''}" id="bDaily"><i class="ico chest"></i><span>${t('daily')}</span></button>
        <button class="qbtn${s.mail ? ' hot' : ''}" id="bMail"><i class="ico mail"></i><span>${t('mail')}</span>${s.mail ? `<em>${s.mail}</em>` : ''}</button>
        <button class="qbtn" id="bFriends"><i class="ico friends"></i><span>${t('friends')}</span></button>
        <button class="qbtn" id="bSet"><i class="ico gear"></i><span>${t('settings')}</span></button>
      </div>
    </section>
    <section class="modes">
      ${modeTile('duel', MICO.duel)}
      ${modeTile('team', MICO.team)}
      ${modeTile('boss', MICO.boss, `<span class="bar"><i style="width:${Math.max(0, b.hp / b.mx * 100)}%"></i></span><em class="tries">${b.dead ? t('boss_dead') : t('boss_tries', { n: b.tries })}</em>`)}
      ${modeTile('maze', MICO.maze, mz ? `<em class="tries">${t('maze_step', { n: mz.step + 1 })}</em>` : `<em class="tag">${t('event')}</em>`)}
    </section>`
  $('#bPlay') && ($('#bPlay').onclick = () => startBattle('quick'))
  $('#bResume') && ($('#bResume').onclick = () => resume(s.active))
  $('#bDaily').onclick = openDaily; $('#bMail').onclick = openMail; $('#bFriends').onclick = openFriends; $('#bSet').onclick = openSettings
  $$('.mode').forEach(m => m.onclick = () => {
    sfx.tap(); const k = m.dataset.m
    if (k === 'duel') return openSearch()
    if (k === 'team') return openRoom()
    if (k === 'boss') return b.dead ? toast(t('boss_dead')) : startBattle('boss')
    if (k === 'maze') return openMaze()
  })
}

export async function startBattle(mode) {
  try { haptic('medium'); const r = await api('battle/start', { mode }); openBattle(r.bid, r.b, onBattleEnd) }
  catch (e) { errToast(e) }
}
async function resume(bid) { try { const v = await api('battle/get', { bid, seq: -9 }); openBattle(bid, v, onBattleEnd) } catch (e) { errToast(e); refresh() } }
async function onBattleEnd(view) {
  await refresh()
  if (view?.mode === 'maze' && S.st.maze) openMaze()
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
    <div class="ranks">${r.map((x, i) => `<div class="rkrow${i === s.rank ? ' on' : ''}"><i class="rk rk${i}"></i><b>${getLang() === 'ru' ? x[1] : x[2]}</b><small>${x[0]}+</small></div>`).join('')}</div>`)
}

// ---------------- CARDS ----------------
function cards() {
  const s = S.st, owned = s.cards, all = Object.keys(CT.cards)
  const got = all.filter(c => owned[c]).length
  const deck = S.deckEdit || s.deck
  const f = S.filter
  const list = all.filter(c => (!f.s || c[0] === f.s) && (!f.r || CT.cards[c].r === f.r))
    .sort((a, b) => (!!owned[b] - !!owned[a]) || ('CREL'.indexOf(CT.cards[a].r) - 'CREL'.indexOf(CT.cards[b].r)) || CT.cards[a].cost - CT.cards[b].cost)
  const canUp = c => owned[c] && owned[c].lv < 5 && owned[c].n - 1 >= CT.up_copies[owned[c].lv]
  const newSet = new Set(s.new || [])
  $('#main').innerHTML = `
    <div class="seg big"><button data-ct="col" class="${S.ctab === 'col' ? 'on' : ''}">${t('collection')}</button><button data-ct="deck" class="${S.ctab === 'deck' ? 'on' : ''}">${t('deck')} <small>${deck.length}/12</small></button></div>
    ${S.ctab === 'col' ? `
    <div class="prog"><span>${t('progress')}</span><div class="pbar"><i style="width:${got / all.length * 100}%"></i></div><b>${got}/${all.length} · ${Math.round(got / all.length * 100)}%</b></div>
    <div class="chips">${['', 'k', 'b', 'r', 's'].map(x => `<button data-fs="${x}" class="${f.s === x ? 'on' : ''}">${x ? suitIcon(x) + t('s_' + x) : t('all')}</button>`).join('')}</div>
    <div class="chips">${['', 'C', 'R', 'E', 'L'].map(x => `<button data-fr="${x}" class="r${x} ${f.r === x ? 'on' : ''}">${x ? t('r_' + x) : t('all')}</button>`).join('')}</div>
    <div class="cgrid">${list.map(c => cardHTML(c, { lv: owned[c]?.lv, n: owned[c]?.n, locked: !owned[c], isNew: newSet.has(c), inDeck: deck.includes(c), up: canUp(c) })).join('')}</div>`
    : `
    <p class="hint">${t('deck_need')}</p>
    <div class="cgrid deck">${deck.map(c => cardHTML(c, { lv: owned[c]?.lv, inDeck: true })).join('')}${Array.from({ length: Math.max(0, 12 - deck.length) }, () => '<div class="card empty"></div>').join('')}</div>
    ${S.deckEdit ? `<button class="btn gold wide sticky" id="bSaveDeck" ${deck.length === 12 ? '' : 'disabled'}>${t('save_deck')}</button>` : ''}
    <h3 class="sub">${t('collection')}</h3>
    <div class="cgrid">${all.filter(c => owned[c] && !deck.includes(c)).map(c => cardHTML(c, { lv: owned[c].lv, n: owned[c].n })).join('')}</div>`}`
  $$('[data-ct]').forEach(b => b.onclick = () => { S.ctab = b.dataset.ct; cards() })
  $$('[data-fs]').forEach(b => b.onclick = () => { f.s = b.dataset.fs; cards() })
  $$('[data-fr]').forEach(b => b.onclick = () => { f.r = b.dataset.fr; cards() })
  $$('.cgrid .card[data-c]').forEach(el => el.onclick = () => { sfx.tap(); cardDetail(el.dataset.c) })
  $('#bSaveDeck') && ($('#bSaveDeck').onclick = async () => {
    try { setState(await api('deck', { deck: S.deckEdit })); S.deckEdit = null; sfx.build(); toast('✓'); cards() } catch (e) { errToast(e) }
  })
  if (newSet.size && S.ctab === 'col') api('seen').then(() => { S.st.new = []; renderTop() }).catch(() => {})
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
    S.deckEdit = d; S.ctab = 'deck'; o.close(); go('cards')
  }
  $('#bAva').onclick = async () => { try { setState(await api('ava', { c: cid })); o.close(); toast('✓') } catch (e) { errToast(e) } }
}

// ---------------- pack opening ----------------
export function showCards(got, packKey) {
  const o = document.createElement('div'); o.className = 'ov packov'
  o.innerHTML = `<div class="pk-stage">
    ${packKey ? `<div class="pk-box" id="pkBox"><img src="${art('ui/pack_' + packKey + '.webp')}" onerror="this.remove()"><div class="pk-ph"><b>${t('p_' + packKey)}</b></div><small>${t('tap_open')}</small></div>` : ''}
    <div class="pk-cards ${got.length > 5 ? 'many' : ''}">${got.map((c, i) => `<div class="flip" style="--i:${i}"><div class="fb"></div><div class="ff">${cardHTML(c, { lv: S.st.cards[c]?.lv, isNew: S.st.cards[c]?.n === 1 })}</div></div>`).join('')}</div>
    <button class="btn gold wide" id="pkOk" style="opacity:0">${t('continue')}</button></div>`
  document.body.appendChild(o)
  const flips = $$('.flip', o)
  gsap.set(flips, { opacity: 0, y: 60, scale: .6 })
  const deal = () => {
    gsap.to(flips, { opacity: 1, y: 0, scale: 1, duration: .45, stagger: .08, ease: 'back.out(1.6)' })
    flips.forEach((f, i) => setTimeout(() => {
      f.classList.add('open'); const r = CT.cards[got[i]].r
      if (r === 'E' || r === 'L') { sfx.big(); haptic('heavy'); f.classList.add('glow') } else sfx.hop()
    }, 600 + i * 160))
    gsap.to('#pkOk', { opacity: 1, delay: .8 + got.length * .16 })
  }
  if (packKey) {
    const box = $('#pkBox', o); gsap.fromTo(box, { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(1.7)' })
    gsap.to(box, { rotation: 2, yoyo: true, repeat: -1, duration: .12, ease: 'sine.inOut', delay: .5 })
    box.onclick = () => { sfx.boom(); haptic('heavy'); gsap.killTweensOf(box); gsap.to(box, { scale: 1.4, opacity: 0, duration: .35, onComplete: () => { box.remove(); deal() } }) }
  } else deal()
  $('#pkOk', o).onclick = () => { o.remove(); renderTop() }
}

// ---------------- SHOP ----------------
function shop() {
  const s = S.st, sh = s.shop
  const offer = o => {
    const done = sh.bought.includes(o.k)
    const body = o.card ? `<div class="of-card">${cardHTML(o.card, { lv: s.cards[o.card]?.lv, small: true })}<em>×${o.n}</em></div>`
      : o.energy ? `<div class="of-ico"><i class="ico en xl"></i><b>+${o.energy}</b></div>` : `<div class="of-ico"><i class="ico chest xl"></i><b>+${o.gold}</b></div>`
    const price = o.cur === 'free' ? t('free') : `${o.cur === 'gold' ? IC.gold : IC.gems}${o.price}`
    return `<button class="offer${done ? ' done' : ''}${o.cur === 'free' ? ' free' : ''}" data-of="${o.k}" ${done ? 'disabled' : ''}>${body}<span class="pr">${done ? t('bought') : price}</span></button>`
  }
  $('#main').innerHTML = `
    <h3 class="sub">${t('packs')}</h3>
    <div class="packs">${Object.entries(CT.packs).map(([k, p]) => `<button class="pack p-${k}" data-p="${k}">
      <span class="pk-img"><img src="${art('ui/pack_' + k + '.webp')}" onerror="this.remove()"><i class="pk-fb"></i></span>
      <b>${t('p_' + k)}</b><small>${t('p_' + k + '_d')}</small><span class="pr">${p.cur === 'gold' ? IC.gold : IC.gems}${p.price}</span></button>`).join('')}</div>
    <h3 class="sub">${t('daily_offers')}</h3>
    <div class="offers">${sh.offers.map(offer).join('')}</div>
    <h3 class="sub" id="gemsBlock">${t('gems_for_stars')}</h3>
    <div class="gemsrow">${Object.entries(CT.stars).filter(([k]) => k !== 'pass').map(([k, it]) => `<button class="gpack${it.best ? ' best' : ''}" data-st="${k}">
      ${it.best ? `<em>${t('best')}</em>` : ''}<i class="ico gem xl g${k}"></i><b>${it.gems}</b><span class="pr"><i class="ico star"></i>${it.stars}</span></button>`).join('')}</div>`
  $$('[data-p]').forEach(b => b.onclick = async () => {
    const k = b.dataset.p, p = CT.packs[k]
    if (s[p.cur] < p.price) return toast(t('no_money'))
    try { const r = await api('pack', { p: k }); setState(r.st); showCards(r.got, k); shop() } catch (e) { errToast(e) }
  })
  $$('[data-of]').forEach(b => b.onclick = async () => {
    try { const r = await api('shop', { k: b.dataset.of }); setState(r.st); sfx.coin(); if (r.got?.length) showCards(r.got); shop() } catch (e) { errToast(e) }
  })
  $$('[data-st]').forEach(b => b.onclick = () => buyStars(b.dataset.st))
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
  const s = S.st, p = s.pass, P = CT.pass
  const cell = (rw, lv, prem) => {
    const got = (prem ? p.p : p.f).includes(lv), open = lv <= p.lv, lock = prem && !p.prem
    const ic = rw.pack ? `<img src="${art('ui/pack_' + rw.pack + '.webp')}" onerror="this.remove()"><i class="pk-mini p-${rw.pack}"></i>` : rw.gems ? IC.gems : IC.gold
    const n = rw.pack ? t('p_' + rw.pack) : fmt(rw.gems || rw.gold)
    return `<button class="pc${got ? ' got' : open && !lock ? ' can' : ''}${lock ? ' lock' : ''}" data-lv="${lv}" data-pr="${prem ? 1 : 0}" ${open && !got && !lock ? '' : 'disabled'}>
      <span class="pc-i">${ic}</span><b>${n}</b>${got ? '<i class="ck"></i>' : lock ? '<i class="lk"></i>' : ''}</button>`
  }
  const into = p.xp - p.lv * P.xp
  $('#main').innerHTML = `
    <section class="pass-hd"><div><h2>${t('pass_title')}</h2><small>${t('season')} ${p.s}</small></div>
      <div class="pass-lv"><b>${p.lv}</b><small>/${P.lv}</small></div></section>
    <div class="prog"><span>${t('pass_xp')}</span><div class="pbar"><i style="width:${p.lv >= P.lv ? 100 : into / P.xp * 100}%"></i></div><b>${p.lv >= P.lv ? 'MAX' : into + '/' + P.xp}</b></div>
    ${p.prem ? '' : `<button class="btn prem wide" id="bPrem">${t('pass_buy')} · <i class="ico star"></i>${CT.stars.pass.stars}</button>`}
    <div class="ptrack"><div class="pt-h"><span>${t('pass_free')}</span><span></span><span class="pm">${t('pass_prem')}</span></div>
    ${P.f.map((rw, i) => `<div class="pt-row${i + 1 <= p.lv ? ' reached' : ''}">${cell(rw, i + 1, 0)}<span class="pt-n">${i + 1}</span>${cell(P.p[i], i + 1, 1)}</div>`).join('')}</div>`
  $('#bPrem') && ($('#bPrem').onclick = () => buyStars('pass'))
  $$('.pc[data-lv]').forEach(b => b.onclick = async () => {
    try { const r = await api('pass/claim', { lv: +b.dataset.lv, prem: +b.dataset.pr }); setState(r.st); sfx.coin(); if (r.got?.length) showCards(r.got, r.rw.pack); pass() } catch (e) { errToast(e) }
  })
  const first = $('.pc.can'); if (first) setTimeout(() => first.scrollIntoView({ block: 'center' }), 50)
}

// ---------------- TOP ----------------
let topScope = 'all'
async function top() {
  $('#main').innerHTML = `<div class="seg big"><button data-sc="all" class="${topScope === 'all' ? 'on' : ''}">${t('world')}</button><button data-sc="friends" class="${topScope === 'friends' ? 'on' : ''}">${t('friends')}</button></div><div id="tl" class="tl"><div class="spin"></div></div>`
  $$('[data-sc]').forEach(b => b.onclick = () => { topScope = b.dataset.sc; top() })
  const r = await api('top', { scope: topScope }).catch(() => ({ rows: [], pos: 0 }))
  if (S.tab !== 'top') return
  $('#tl').innerHTML = `<div class="mypos"><span>${t('you')}</span><b>${r.pos} ${t('place')}</b><span><i class="rk rk${S.st.rank}"></i>${S.st.rating}</span></div>` +
    (r.rows.length ? r.rows.map((u, i) => `<div class="lrow${u.id === S.st.uid ? ' me' : ''}"><span class="pos p${i + 1}">${i + 1}</span>
      <span class="ava sm"><img src="${avaArt(u.ava)}" onerror="this.remove()"><em>${u.lvl}</em></span>
      <span class="grow"><b>${esc(u.name)}</b><small><i class="rk rk${u.rank}"></i>${rankName(u.rank)}</small></span><span class="rt">${u.rating}</span></div>`).join('')
      : `<p class="empty">${t('no_friends')}</p>`)
}

// ---------------- duel search ----------------
async function openSearch() {
  if (S.st.energy < CT.modes.duel.energy) return toast(t('no_energy'))
  let stop = false
  const o = sheet(`<div class="search"><div class="ring"><span class="ava lg"><img src="${avaArt(S.st.ava)}" onerror="this.remove()"></span><i></i><i></i></div>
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
  $('#tabs').innerHTML = [['home', 'home'], ['cards', 'cards'], ['shop', 'shop'], ['pass', 'pass'], ['top', 'top']].map(([k]) =>
    `<button data-t="${k}"><i class="ti ti-${k}"></i><span>${t(k)}</span><i class="dot"></i></button>`).join('')
  $$('#tabs button').forEach(b => b.onclick = () => { sfx.tap(); haptic(); go(b.dataset.t) })
  document.title = t('title')
}

async function boot() {
  if (tw) { tw.ready(); tw.expand(); try { tw.setHeaderColor('#0b090d'); tw.setBackgroundColor('#0b090d'); tw.disableVerticalSwipes?.() } catch (e) {} }
  detectLang()
  const c = await fetch('/api/content').then(r => r.json())
  Object.assign(CT, c)
  const ref = Q.get('ref') || (startParam.startsWith('ref_') ? startParam.slice(4) : '')
  const room = Q.get('room') || (startParam.startsWith('room_') ? startParam.slice(5) : '')
  if (!tw?.initData) { try { if (!localStorage.getItem('ks_g')) await guest() } catch (e) { await guest() } }
  const st = await api('state', { ref })
  if (st.ul) setLang(st.ul)
  S.st = st; renderStatic(); renderTop(); go('home')
  $('#boot').classList.add('gone'); setTimeout(() => $('#boot')?.remove(), 600)
  if (room) openRoom(room)
  else if (st.active) resume(st.active)
  setInterval(() => { if (!document.hidden && !document.querySelector('.battle')) api('state').then(x => { S.st = x; renderTop() }).catch(() => {}) }, 60000)
  window.__ks = { S, go, api, startBattle, showCards, openRoom }
}
boot().catch(e => { console.error(e); $('#boot').innerHTML = `<p>${t('err')}</p><button onclick="location.reload()">↻</button>` })
