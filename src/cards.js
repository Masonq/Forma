// Card + enemy rendering shared by every screen.
import { t, getLang } from './i18n.js'

export const CT = { cards: {}, enemies: {} }       // filled from /api/content
const SCALE = new Set(['dmg', 'pierce', 'aoe', 'arm', 'heal', 'poison', 'poisonall', 'teamarm', 'exec', 'atkplus'])
export const AV = window.__AV || '1'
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
export const cname = cid => { const c = CT.cards[cid]; return c ? (getLang() === 'ru' ? c.ru : c.en) : cid }
export const ename = mid => { const e = CT.enemies[mid]; return e ? (getLang() === 'ru' ? e.ru : e.en) : mid }
export const effText = (cid, lv) => effects(cid, lv).map(([op, n]) => t('e_' + op, { n })).join('. ')

// a card face. opts: {lv, n, need, small, locked, isNew, inDeck}
export function cardHTML(cid, o = {}) {
  const c = CT.cards[cid]; if (!c) return ''
  const lv = o.lv || 1
  return `<div class="card r-${c.r} s-${c.suit}${o.small ? ' sm' : ''}${o.locked ? ' locked' : ''}" data-c="${cid}">
    <div class="c-art"><img src="${art('cards/' + cid + '.webp')}" alt="" loading="lazy" onerror="this.remove()"><div class="c-ph">${suitIcon(c.suit)}</div></div>
    <div class="c-frame"></div>
    <div class="c-cost"><b>${c.cost}</b></div>
    ${o.locked ? '' : `<div class="c-lv">${t('lvl')} ${lv}</div>`}
    <div class="c-name">${cname(cid)}</div>
    <div class="c-eff">${effText(cid, lv)}</div>
    <div class="c-rar"><i></i>${t('r_' + c.r)}</div>
    ${o.n != null && !o.locked ? `<div class="c-n">×${o.n}</div>` : ''}
    ${o.isNew ? `<div class="c-new">${t('new')}</div>` : ''}
    ${o.inDeck ? `<div class="c-deck"></div>` : ''}
    ${o.up ? `<div class="c-up"></div>` : ''}
  </div>`
}

export function enemyArt(mid) { return art('enemies/' + mid + '.webp') }
export function avaArt(cid) { return art('cards/' + cid + '.webp') }
