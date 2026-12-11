// Card + enemy rendering shared by every screen.
import { t, getLang } from './i18n.js'

export const CT = { cards: {}, enemies: {} }       // filled from /api/content
const SCALE = new Set(['dmg', 'pierce', 'aoe', 'arm', 'heal', 'poison', 'poisonall', 'teamarm', 'exec', 'atkplus'])
export const AV = '15'
export const art = p => `/art/${p}?v=${AV}`
const SUIT_GLYPH = {
  k: '<path fill-rule="evenodd" d="M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z"/>',
  b: '<path d="M12 2c3 5 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 3-7 6-12z"/>',
  r: '<path d="M12 2l8 5v10l-8 5-8-5V7zM12 6l-1 5h-3l4 7 1-5h3z"/>',
  s: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
}
export const suitIcon = s => `<svg viewBox="0 0 24 24" class="sico s-${s}"><g fill="currentColor">${SUIT_GLYPH[s]}</g></svg>`

export function effects(cid, lv = 1) {
  const c = CT.cards[cid]; if (!c) return []
  return c.eff.map(([op, v]) => [op, SCALE.has(op) ? Math.round(v * (1 + 0.12 * (lv - 1))) : v])
}
export const cname = cid => { const c = CT.cards[cid]; return c ? (getLang() === 'ru' ? c.ru || c.en : c.en) : cid }
export const ename = mid => { const e = CT.enemies[mid]; return e ? (getLang() === 'ru' ? e.ru || e.en : e.en) : mid }
export const effText = (cid, lv) => effects(cid, lv).map(([op, n]) => t('e_' + op, { n })).join('. ')

const UI2 = n => art('ui2/' + n)
// collection-style card, frame cut from reference r2: opts {lv, n, locked, isNew, inDeck, up}
const RA = n => `/art/r/${n}?v=${AV}`
const ICO = {
  sw: '<path d="M20 3l1 1-9.5 9.5 1.5 1.5-1.5 1.5-1.8-1.8L6 18.4V20H4v-2h1.6l3.7-3.7-1.8-1.8L9 11l1.5 1.5L20 3z"/>',
  sh: '<path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/>',
  he: '<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/>',
  sk: SUIT_GLYPH.k,
  ma: '<path d="M12 2l6 9-6 11-6-11z"/>',
  ca: '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm5 5l-3 4 3 4 3-4z"/>',
  di: '<path fill-rule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM8 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',
  st: '<path d="M12 2l2.2 6.8H21l-5.5 4 2.1 6.7L12 15.4l-5.6 4.1 2.1-6.7-5.5-4h6.8z"/>',
}
const OPI = { dmg: 'sw', pierce: 'sw', aoe: 'sw', exec: 'sw', fate: 'sw', atkplus: 'sw', boost: 'sw', arm: 'sh', teamarm: 'sh', heal: 'he', life: 'he', poison: 'sk', poisonall: 'sk', weak: 'sk', self: 'sk', mana: 'ma', draw: 'ca', dice: 'di', reroll: 'di', cleanse: 'st' }
const svgI = k => `<svg viewBox="0 0 24 24"><g fill="currentColor">${ICO[k]}</g></svg>`
export function cardHTML(cid, o = {}) {
  const c = CT.cards[cid]; if (!c) return ''
  const lv = o.lv || 1
  const st = o.locked ? '' : effects(cid, lv).slice(0, 3).map(([op, n]) => `<span title="${t('e_' + op, { n })}">${svgI(OPI[op] || 'st')}<b>${typeof n === 'number' && op !== 'life' && op !== 'cleanse' && op !== 'boost' ? (op === 'mana' || op === 'draw' || op === 'dice' || op === 'reroll' || op === 'atkplus' ? '+' : '') + n : ''}</b></span>`).join('')
  return `<div class="card rc r-${c.r} s-${c.suit}${o.locked ? ' locked' : ''}" data-c="${cid}">
    <div class="rc-art"><img src="${art('cards/' + cid + '.webp')}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="rc-name"><b>${cname(cid)}</b></div>
    <img class="rc-frame" src="${RA('card_' + c.r + '.webp')}" alt="">
    <img class="rc-suit" src="${RA('suit_' + c.suit + '.webp')}" alt="">
    <b class="rc-cost">${c.cost}</b>
    <b class="rc-rar">${t('r_' + c.r)}</b>
    ${o.n != null && !o.locked ? `<b class="rc-n">x${o.n}</b>` : ''}
    <div class="rc-st">${st}</div>
    ${lv > 1 && !o.locked ? `<b class="rc-lv">${lv}</b>` : ''}
    ${o.isNew ? (getLang() === 'ru' ? `<img class="rc-new" src="${RA('tag_new.webp')}" alt="">` : `<b class="rc-newt">${t('new')}</b>`) : ''}
    ${o.locked ? '<div class="c-lock"></div>' : ''}
    ${o.inDeck ? `<div class="c-deck"></div>` : ''}
    ${o.up ? `<div class="c-up"></div>` : ''}
  </div>`
}
// hand-style card (frame A cut from the battle reference)
export function cardAHTML(cid, o = {}) {
  const c = CT.cards[cid]; if (!c) return ''
  const lv = o.lv || 1
  return `<div class="card ca r-${c.r} s-${c.suit}" data-c="${cid}">
    <div class="ca-art"><img src="${art('cards/' + cid + '.webp')}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="ca-name">${cname(cid)}</div>
    <div class="ca-eff">${effText(cid, lv)}</div>
    <img class="ca-frame" src="${UI2('cardA.png')}" alt="">
    <div class="ca-cost"><b>${c.cost}</b></div>
    <div class="ca-rar">${t('r_' + c.r)}</div>
    ${lv > 1 ? `<div class="ca-lv">${lv}</div>` : ''}
  </div>`
}

export function enemyArt(mid) { return art('enemies/' + mid + '.webp') }
export function avaArt(cid) { return art('cards/' + cid + '.webp') }
