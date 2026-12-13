import { Bowl } from './table3d.js?v=190';
import { Ambient } from './ambient.js?v=190';
import { Fx, COL } from './fx.js?v=155';
import { EN } from './i18n_en.js?v=190';
// Language: Russian for ru/uk/be/kk Telegram users, English for everyone else; the choice in the menu is remembered.
// Every Russian text in this file is written as T`…`: in English it is looked up in i18n_en.js (built by tools/i18n.py).
const LANG = (() => { try { const s = localStorage.getItem('grim_lang'); if (s === 'ru' || s === 'en') return s; } catch {}
  const tl = (window.Telegram && Telegram.WebApp && Telegram.WebApp.initDataUnsafe && Telegram.WebApp.initDataUnsafe.user && Telegram.WebApp.initDataUnsafe.user.language_code) || navigator.language || 'en';
  return /^(ru|uk|be|kk)/i.test(tl) ? 'ru' : 'en'; })();
document.documentElement.lang = LANG;
function T(s, ...v) {
  const ru = s.reduce((a, x, i) => a + x + (i < v.length ? v[i] : ''), '');
  if (LANG === 'ru') return ru;
  const e = EN[s.length === 1 ? s[0] : s.reduce((a, x, i) => a + x + (i < v.length ? `{${i}}` : ''), '')];
  return e == null ? ru : v.length ? e.replace(/\{(\d+)\}/g, (m, i) => v[+i]) : e;
}
// words that come from the server (league names, notes)
const trS = (s) => (LANG === 'ru' || s == null ? s : EN[s] || String(s).replace(/^(.*) пришёл по твоему приглашению$/, '$1 joined by your invitation'));
// the static page: texts and labels of index.html
function trPage() { if (LANG === 'ru') return; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const t = n.nodeValue.trim(); if (t && EN[t]) n.nodeValue = n.nodeValue.replace(t, EN[t]); }
  document.querySelectorAll('[aria-label],[title]').forEach((el) => ['aria-label', 'title'].forEach((a) => { const v = el.getAttribute(a); if (v && EN[v]) el.setAttribute(a, EN[v]); })); }
trPage();
// Telegram WebApp: full height, no swipe-to-close while shaking the table or swiping cards, safe areas under Telegram's own header
(() => {
  const TG = window.Telegram && window.Telegram.WebApp; if (!TG || !TG.platform || TG.platform === 'unknown') return;
  try {
    TG.ready(); TG.expand(); TG.disableVerticalSwipes && TG.disableVerticalSwipes();
    TG.setHeaderColor && TG.setHeaderColor('#050403'); TG.setBackgroundColor && TG.setBackgroundColor('#050403');
    const ins = () => { const a = TG.safeAreaInset || {}, b = TG.contentSafeAreaInset || {}, r = document.documentElement.style;
      r.setProperty('--tg-top', ((a.top || 0) + (b.top || 0)) + 'px'); r.setProperty('--tg-bot', ((a.bottom || 0) + (b.bottom || 0)) + 'px'); };
    ins(); TG.onEvent('safeAreaChanged', ins); TG.onEvent('contentSafeAreaChanged', ins); TG.onEvent('viewportChanged', () => dispatchEvent(new Event('resize')));
  } catch (e) {}
})();
{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
let speed = 1;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms / speed));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const buzz = (ms) => { try { if (M && M.opt && M.opt.vib === false) return; navigator.vibrate && navigator.vibrate(ms); } catch {} };
const rnd = (n) => Math.floor(Math.random() * n);
const pickW = (w) => { let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) if ((r -= w[i]) < 0) return i; return w.length - 1; };
const plural = (n, a, b, c) => { if (LANG !== 'ru') return Math.abs(n) === 1 ? a : c; const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? b : c; };

/* ================= DATA ================= */
const SYM = ['blade', 'fire', 'seal', 'eye', 'skull', 'moon'];
const FACES = ['blade', 'skull', 'fire', 'moon', 'seal', 'eye'];   // six different faces, each 1 in 6 (13 Dec 2026)
const GLYPH = {
  blade: '<path d="M18 3l3 3-11 11-3 1 1-3z" fill="#F6D58A"/><path d="M6 15l3 3-3 3-3-3z" fill="#C48A2C"/>',
  fire: '<path d="M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="#FF8A3A"/><path d="M12 12c1 2 3 3 3 5a3 3 0 01-6 0c0-1 1-2 1-3 1 1 2 0 2-2z" fill="#FFD27A"/>',
  seal: '<circle cx="12" cy="12" r="9" fill="none" stroke="#8FD3FF" stroke-width="2"/><path d="M12 5l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="#8FD3FF"/>',
  eye: '<path d="M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7z" fill="none" stroke="#E2AE4C" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="#E2AE4C"/>',
  skull: '<path d="M12 3c-4.4 0-8 3.2-8 7.5 0 2.6 1.3 4.3 3 5.3V19c0 .6.4 1 1 1h8c.6 0 1-.4 1-1v-3.2c1.7-1 3-2.7 3-5.3C20 6.2 16.4 3 12 3z" fill="#E8DFC8"/><circle cx="9" cy="11" r="2" fill="#3a2a3a"/><circle cx="15" cy="11" r="2" fill="#3a2a3a"/><path d="M10 17v3M12 17v3M14 17v3" stroke="#8a7a6a" stroke-width="1"/>',
  moon: '<path d="M15 3a9 9 0 100 18 7 7 0 010-18z" fill="#C9C2FF"/><path d="M19 5l.7 1.6 1.6.7-1.6.7L19 9.6l-.7-1.6-1.6-.7 1.6-.7z" fill="#E6E2FF"/>',
};
// small interface icons in the gold line style (no emoji anywhere in the UI)
const UI = {
  star: '<svg class="i-star" viewBox="0 0 24 24"><path d="M12 2.6l2.85 6.05 6.6.82-4.87 4.55 1.27 6.55L12 17.33l-5.85 3.24 1.27-6.55L2.55 9.47l6.6-.82z"/></svg>',
  check: '<svg class="i-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4l3 3 6.6-6.8"/></svg>',
  plus: '<svg class="i-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>',
  heart: '<svg class="i-ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.4C1 8.3 3 4.5 6.7 4.5c2.2 0 3.7 1.3 5.3 3.2 1.6-1.9 3.1-3.2 5.3-3.2 3.7 0 5.7 3.8 4.3 7.1C19.5 16.4 12 21 12 21z"/></svg>',
  claw: '<svg class="i-ic" viewBox="0 0 24 24" fill="currentColor"><path d="M20.6 2.4l1 1-.6 3.4-9.5 9.5-3.8-3.8 9.5-9.5z"/><path d="M4.4 11.6l1.4-1.4 8 8-1.4 1.4z"/><path d="M8.1 16.9l1.4 1.4-4.3 4.3a1 1 0 01-1.4 0l-.4-.4a1 1 0 010-1.4z"/></svg>',
  cards: '<svg class="i-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="8" y="4" width="11" height="15" rx="2" transform="rotate(10 13.5 11.5)"/><rect x="4" y="5" width="11" height="15" rx="2" fill="#1a120c" transform="rotate(-8 9.5 12.5)"/></svg>',
  shield: '<svg class="i-ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l8 3v6c0 5.5-3.8 9.6-8 11-4.2-1.4-8-5.5-8-11V5z"/></svg>',
  fire: '<svg class="i-ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 4 5 6 5 11a5 5 0 01-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z"/></svg>',
  lock: '<svg class="i-ic" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0110 0v3h1v11H6V10zm2 0h6V7a3 3 0 00-6 0z"/></svg>',
  hourglass: '<svg class="i-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/></svg>',
};
const starsRow = (n, of = 3) => { let h = ''; for (let i = 0; i < of; i++) h += UI.star.replace('class="i-star"', `class="i-star${i < n ? ' on' : ''}"`); return `<span class="srow">${h}</span>`; };
const glyph = (s, ok) => `<svg viewBox="0 0 24 24" class="${ok ? 'ok' : ''}">${GLYPH[s]}</svg>`;
const RARS = ['common', 'rare', 'epic', 'legend'];
const RAR = { common: T`Обычная`, rare: T`Редкая`, epic: T`Эпическая`, legend: T`Легендарная` };
const CARDS = {
  slash:    { name: T`Рассечь`, kind: 'strike', rar: 'common', art: 'cf_slash', req: { blade: 1 }, dmg: 6, up: { dmg: 1 } },
  crescent: { name: T`Лунный серп`, kind: 'strike', rar: 'common', art: 'cf_crescent', req: { moon: 2 }, dmg: 8, up: { dmg: 1 } },
  whirl:    { name: T`Вихрь клинков`, kind: 'strike', rar: 'common', art: 'cf_whirl', req: { blade: 1, moon: 1 }, dmg: 12, up: { dmg: 2 } },
  fireball: { name: T`Адский огонь`, kind: 'strike', rar: 'common', art: 'cf_fireball', req: { fire: 1, skull: 1 }, dmg: 15, up: { dmg: 2 } },
  ward:     { name: T`Печать`, kind: 'trick', rar: 'common', art: 'cf_ward', req: { seal: 2 }, block: 8, up: { block: 2 } },
  veil:     { name: T`Лунный покров`, kind: 'trick', rar: 'common', art: 'cf_veil', req: { moon: 1, seal: 1 }, block: 7, up: { block: 2 } },
  cut:      { name: T`Подрез`, kind: 'trick', rar: 'common', art: 'cf_cut', req: { blade: 1, eye: 1 }, next: 5, up: { next: 1 } },
  chains:   { name: T`Цепи ока`, kind: 'trick', rar: 'rare', art: 'cf_chains', req: { eye: 2 }, weaken: 5, up: { weaken: 1 } },
  curse:    { name: T`Проклятие`, kind: 'trick', rar: 'rare', art: 'cf_curse', req: { skull: 2 }, weaken: 6, up: { weaken: 1 } },
  bleed:    { name: T`Кровопуск`, kind: 'strike', rar: 'rare', art: 'cf_bleed', req: { skull: 1, eye: 1 }, dmg: 9, heal: 4, up: { dmg: 1, heal: 1 } },
  brand:    { name: T`Клеймо`, kind: 'strike', rar: 'rare', art: 'cf_brand', req: { fire: 1 }, dmg: 7, pierce: true, up: { dmg: 1 } },
  wall:     { name: T`Стена печатей`, kind: 'trick', rar: 'rare', art: 'cf_wall', req: { seal: 2 }, block: 13, up: { block: 2 } },
  bloodmoon: { name: T`Кровавая луна`, kind: 'trick', rar: 'rare', art: 'cf_bloodmoon', req: { moon: 1, eye: 1 }, heal: 9, up: { heal: 1 } },
  spear:    { name: T`Копьё света`, kind: 'strike', rar: 'rare', art: 'cf_spear', req: { seal: 1, blade: 1 }, dmg: 12, pierce: true, up: { dmg: 1 } },
  drown:    { name: T`Утопление`, kind: 'strike', rar: 'rare', art: 'cf_drown', req: { moon: 1, skull: 1 }, dmg: 10, weaken: 3, up: { dmg: 1, weaken: 1 } },
  censer:   { name: T`Кадило`, kind: 'strike', rar: 'epic', art: 'cf_censer', req: { fire: 1, seal: 1 }, dmg: 4, block: 4, up: { dmg: 1, block: 1 } },
  eclipse:  { name: T`Затмение`, kind: 'trick', rar: 'epic', art: 'cf_eclipse', req: { moon: 2, eye: 1 }, weaken: 12, up: { weaken: 2 } },
  execute:  { name: T`Казнь`, kind: 'strike', rar: 'epic', art: 'cf_execute', req: { skull: 2, blade: 1 }, dmg: 30, up: { dmg: 3 } },
  inferno:  { name: T`Пекло`, kind: 'strike', rar: 'epic', art: 'cf_inferno', req: { fire: 2, skull: 1 }, dmg: 34, up: { dmg: 3 } },
  bonestorm: { name: T`Костяной вихрь`, kind: 'strike', rar: 'epic', art: 'cf_bonestorm', req: { skull: 2, moon: 1 }, dmg: 26, up: { dmg: 3 } },
  mirror:   { name: T`Зеркало`, kind: 'trick', rar: 'epic', art: 'cf_mirror', req: { eye: 2, seal: 1 }, block: 12, next: 6, up: { block: 2, next: 1 } },
  abyss:    { name: T`Удар бездны`, kind: 'strike', rar: 'epic', art: 'cf_abyss', req: { blade: 2, skull: 1 }, dmg: 28, up: { dmg: 3 } },
  relic:    { name: T`Святыня`, kind: 'strike', rar: 'legend', art: 'cf_relic', req: { seal: 1, skull: 1, moon: 1 }, dmg: 22, block: 8, cleanse: true, up: { dmg: 2, block: 1 } },
  judgment: { name: T`Судный час`, kind: 'strike', rar: 'legend', art: 'cf_judgment', req: { blade: 2, moon: 1 }, dmg: 42, up: { dmg: 4 } },
  heavens:  { name: T`Гнев небес`, kind: 'strike', rar: 'legend', art: 'cf_heavens', req: { fire: 2, eye: 1, seal: 1 }, dmg: 36, heal: 8, up: { dmg: 4, heal: 1 } },
  envycrown: { name: T`Корона зависти`, kind: 'strike', rar: 'legend', art: 'cf_envycrown', req: { eye: 1, moon: 1, skull: 1, blade: 1 }, dmg: 32, weaken: 6, up: { dmg: 3, weaken: 1 } },
};
const CARD_ORDER = Object.keys(CARDS);
const START = ['slash', 'crescent', 'whirl', 'fireball', 'ward', 'cut'];
const MAX_LV = 5;
const NEED = { common: [2, 4, 8, 16], rare: [1, 2, 4, 8], epic: [1, 1, 2, 4], legend: [1, 1, 1, 2] };
const COST = [30, 90, 250, 600];
const CHESTS = {
  bone:   { name: T`Костяной`, img: 'ch_bone', min: 15, souls: [20, 40], cards: 3, odds: [85, 15, 0, 0], sure: null, next: 'iron' },
  iron:   { name: T`Железный`, img: 'ch_iron', min: 60, souls: [50, 90], cards: 6, odds: [72, 24, 4, 0], sure: null, next: 'gold' },
  gold:   { name: T`Золотой`, img: 'ch_gold', min: 180, souls: [150, 250], cards: 12, odds: [60, 30, 9.5, 0.5], sure: 'rare', next: 'hell' },
  hell:   { name: T`Адский`, img: 'ch_hell', min: 360, souls: [350, 450], cards: 22, odds: [50, 32, 16.5, 1.5], sure: 'epic', next: 'prince' },
  prince: { name: T`Княжеский`, img: 'ch_prince', min: 600, souls: [700, 900], cards: 30, odds: [40, 35, 20, 5], sure: 'legend', next: null },
};
const CH_ORDER = ['bone', 'iron', 'gold', 'hell', 'prince'];
const DROP = { 1: [80, 18, 2, 0, 0], 2: [65, 27, 7, 1, 0], 3: [50, 35, 12, 3, 0] };
const SPIN_UP = { bone: 0.1, iron: 0.06, gold: 0.03, hell: 0.01, prince: 0 };
const SHOP = [{ t: 'iron', brim: 40 }, { t: 'gold', brim: 120 }, { t: 'hell', brim: 300 }, { t: 'prince', brim: 800 }];
// the hunter's health grows with his level: +2 max HP per level (battle, prep text and the health bar all read HUNTER.hp)
const HUNTER = { name: T`Послушник`, get hp() { return 50 + 2 * (hunterLv().L - 1); } };
let FIRST_BLOOD = 5;   // «Первая кровь»: the first strike of every battle hits +5
const MILL_MAX = 8; let MILL_DMG = 12;
const DEMONS1 = [
  { id: 'baal', name: T`Баал`, gen: T`Баала`, sub: T`Король Востока · 1-й дух`, hp: 105, best: 6,
    moves: [[{ t: 'atk', v: 9 }], [{ t: 'atk', v: 5, n: 2 }], [{ t: 'atk', v: 13 }]],
    rule: T`Невидимка`, text: T`В чётные ходы (2-й, 4-й, 6-й…) я невидим: твои удары картами наносят мне вдвое меньше урона, и ты не видишь, как я ударю.`, strip: T`Чётный ход: я невидим — урон ×0,5`, tip: T`В чётные ходы ставь щит «Печатью» и не трать сильные удары, а в нечётные сначала сыграй «Подрез», потом самый сильный удар.` },
  { id: 'agares', name: T`Агарес`, gen: T`Агареса`, sub: T`Герцог · 2-й дух`, hp: 110, best: 7,
    moves: [[{ t: 'atk', v: 10 }], [{ t: 'shield', v: 8 }, { t: 'atk', v: 8 }], [{ t: 'atk', v: 16 }]],
    rule: T`Дрожь земли`, text: T`Каждый 3-й ход (3-й, 6-й, 9-й…) земля дрожит: у тебя только 2 броска вместо 3.`, strip: T`Ходы 3, 6, 9…: земля дрожит — 2 броска`, tip: T`В такой ход сразу после первого броска откладывай все нужные кубики.` },
  { id: 'amon', name: T`Амон`, gen: T`Амона`, sub: T`Маркиз · 7-й дух`, hp: 115, best: 6,
    moves: [[{ t: 'atk', v: 9 }], [{ t: 'atk', v: 18 }], [{ t: 'atk', v: 6, n: 2 }]],
    rule: T`Огненная пасть`, text: T`Если за ход ты не сыграешь ни одной карты «Удар», я тебя подожгу. Огонь жжёт 4 хода подряд: −4, −3, −2 и −1 здоровья (всего −10). Щит от огня не спасает.`, strip: T`Ход без «Удара» — подожжёт`, tip: T`Каждый ход играй хотя бы один «Удар», даже слабый: он дешевле 10 урона огнём. Загорелся — щит не поможет, тушит только легендарная «Святыня».` },
  { id: 'belphegor', name: T`Бельфегор`, gen: T`Бельфегора`, sub: T`Князь Лени`, hp: 135, best: 10, prince: true,
    moves: [[{ t: 'atk', v: 10 }], [{ t: 'atk', v: 17 }], [{ t: 'sleep', v: 16 }]],
    rule: T`Лень`, text: T`У тебя всегда только 2 броска вместо 3. В конце каждого 3-го хода я засыпаю под щитом 16 — он поглощает твой урон в следующий ход.`, strip: T`Лень: 2 броска вместо 3`, tip: T`Откладывай нужные кубики уже после первого броска. Пока я сплю, бей «Клеймом» — оно проходит сквозь щит.` },
];
// Circle II · Greed. Rule numbers live on the demon (toll, chainEvery, unusedDmg, skin, steal…): the battle and the simulator read them from here.
const DEMONS2 = [
  { id: 'plutus', name: T`Плутус`, gen: T`Плутуса`, sub: T`Страж Жадности · сборщик пошлин`, hp: 125, best: 6, toll: 2,
    moves: [[{ t: 'atk', v: 11 }], [{ t: 'atk', v: 7, n: 2 }], [{ t: 'shield', v: 8 }, { t: 'atk', v: 12 }]],
    rule: T`Пошлина`, text: T`Первый бросок за ход — бесплатно. За каждый следующий бросок ты платишь мне 2 здоровья.`, strip: T`Каждый бросок после первого — −2 здоровья`, tip: T`Откладывай нужные кубики уже после первого броска и перебрасывай только ради сильной карты. Иногда выгоднее сразу сыграть то, что выпало.` },
  { id: 'gaap', name: T`Гаап`, gen: T`Гаапа`, sub: T`Председатель · 33-й дух`, hp: 130, best: 6, chainEvery: 2,
    moves: [[{ t: 'atk', v: 11 }], [{ t: 'atk', v: 7, n: 2 }], [{ t: 'atk', v: 17 }]],
    rule: T`Оковы`, text: T`Каждый 2-й ход (2-й, 4-й, 6-й…) я заковываю один твой кубик в цепи: его нельзя отложить и нельзя потратить на карту.`, strip: T`Чётный ход: один кубик в оковах`, tip: T`В ход оков у тебя только 4 кубика: собирай карты на 2–3 символа, а удары на 4 кубика оставь на нечётные ходы.` },
  { id: 'aim', name: T`Аим`, gen: T`Аима`, sub: T`Герцог · 23-й дух`, hp: 118, best: 6, unusedDmg: 3,
    moves: [[{ t: 'atk', v: 10 }], [{ t: 'shield', v: 10 }, { t: 'atk', v: 8 }], [{ t: 'atk', v: 16 }]],
    rule: T`Поджог казны`, text: T`В конце хода я сжигаю каждый кубик, который ты не потратил на карты: за каждый — 3 урона тебе. Щит от этого огня не спасает.`, strip: T`Каждый непотраченный кубик — −3 здоровья`, tip: T`Трать как можно больше кубиков за ход: две дешёвые карты лучше одной. Даже «Печать» на 2 кубика спасает от 6 урона огнём.` },
  { id: 'mammon', name: T`Маммон`, gen: T`Маммона`, sub: T`Князь Жадности`, hp: 160, best: 9, prince: true, skin: 6, steal: 0.2, stealEvery: 3, stealStop: 0.3,
    moves: [[{ t: 'atk', v: 12 }], [{ t: 'shield', v: 12 }, { t: 'atk', v: 10 }], [{ t: 'atk', v: 20 }]],
    rule: T`Золотая кожа`, text: T`Удар, который доходит до меня слабее 6, отскакивает от золотой кожи — 0 урона. Каждый 3-й ход я краду 20% твоих душ, но только пока у меня не меньше 30% здоровья. Победишь — вернёшь украденное.`, strip: T`Удары слабее 6 — 0 урона · кража душ`, tip: T`Бей крупными ударами и не трать мелкие по моему щиту. Чем быстрее собьёшь мне здоровье ниже 30%, тем меньше душ я унесу.` },
];
// Circle III · Wrath. rage — his blows grow every turn; fort — a shield at the start of every turn; thorns — every strike card hurts the hunter; wrath — below wrathAt health his blows hit ×(1+wrath)
const DEMONS3 = [
  { id: 'berith', name: T`Берит`, gen: T`Берита`, sub: T`Герцог · 28-й дух`, hp: 135, best: 7, rage: 2,
    moves: [[{ t: 'atk', v: 10 }], [{ t: 'atk', v: 6, n: 2 }], [{ t: 'shield', v: 8 }, { t: 'atk', v: 10 }]],
    rule: T`Ярость`, text: T`Моя ярость растёт: каждый следующий ход мои удары сильнее на 2 (на 2-м ходу +2, на 3-м +4, на 5-м +8…). Чем дольше бой — тем больнее.`, strip: T`Каждый ход удары +2`, tip: T`Не затягивай бой: бери карты на урон и бей каждый ход, пока ярость не разгорелась.` },
  { id: 'sabnock', name: T`Сабнак`, gen: T`Сабнака`, sub: T`Маркиз · 43-й дух`, hp: 140, best: 7, fort: 6,
    moves: [[{ t: 'atk', v: 12 }], [{ t: 'atk', v: 8, n: 2 }], [{ t: 'atk', v: 17 }]],
    rule: T`Крепость`, text: T`В начале каждого твоего хода я поднимаю каменный щит 6. Он поглощает урон твоих ударов. «Клеймо», «Копьё света» и удар Чаши душ бьют сквозь щит.`, strip: T`Каждый ход щит 6`, tip: T`Слабые удары уходят в щит — копи на сильную карту или открывай ход «Клеймом» или «Копьём света».` },
  { id: 'andras', name: T`Андрас`, gen: T`Андраса`, sub: T`Маркиз раздора · 63-й дух`, hp: 140, best: 7, thorns: 2,
    moves: [[{ t: 'atk', v: 12 }], [{ t: 'shield', v: 10 }, { t: 'atk', v: 10 }], [{ t: 'atk', v: 18 }]],
    rule: T`Шипы раздора`, text: T`Каждая карта «Удар», которую ты играешь, ранит и тебя: −2 здоровья. Щит от шипов не спасает.`, strip: T`Каждый твой «Удар» — −2 здоровья`, tip: T`Лучше один сильный удар, чем три слабых. Лечись «Кровавой луной» — это уловка, шипы за неё не ранят.` },
  { id: 'satan', name: T`Сатана`, gen: T`Сатаны`, sub: T`Князь Гнева`, hp: 170, best: 10, prince: true, wrath: 0.5, wrathAt: 0.5,
    moves: [[{ t: 'atk', v: 12 }], [{ t: 'shield', v: 10 }, { t: 'atk', v: 10 }], [{ t: 'atk', v: 19 }]],
    rule: T`Гнев князя`, text: T`Пока у меня больше половины здоровья, я спокоен. Опусти меня ниже половины — и я впаду в гнев: все мои удары станут в 1,5 раза сильнее до конца боя.`, strip: T`Ниже ½ здоровья — удары ×1,5`, tip: T`Подведи его к половине и добей одним-двумя мощными ходами — с запасом щита на его гнев.` },
];
// Circle IV · Envy. regen — every regenEvery turns he heals; blockMul — your shield works at this share; jealous — his blow +N for every card you played this turn; hide — every card blow (not «сквозь щит») loses hide damage
const DEMONS4 = [
  { id: 'vepar', name: T`Вепар`, gen: T`Вепара`, sub: T`Герцог морей · 42-й дух`, hp: 160, best: 7, regen: 10, regenEvery: 2,
    moves: [[{ t: 'atk', v: 13 }], [{ t: 'atk', v: 8, n: 2 }], [{ t: 'shield', v: 10 }, { t: 'atk', v: 12 }]],
    rule: T`Прилив`, text: T`Каждый 2-й ход (2-й, 4-й, 6-й…) прилив залечивает мои раны: в конце хода я восстанавливаю 10 здоровья.`, strip: T`Чётный ход: прилив лечит его на 10`, tip: T`Бей сильнее всего в чётные ходы — то, что не добьёшь, прилив вернёт.` },
  { id: 'focalor', name: T`Фокалор`, gen: T`Фокалора`, sub: T`Герцог бурь · 41-й дух`, hp: 150, best: 7, blockMul: 0.5,
    moves: [[{ t: 'atk', v: 14 }], [{ t: 'atk', v: 9, n: 2 }], [{ t: 'atk', v: 19 }]],
    rule: T`Шторм`, text: T`Мой шторм разбивает щиты: любой щит, который ты ставишь картами, вдвое слабее.`, strip: T`Твой щит ×0,5`, tip: T`Здесь лучше бить и ослаблять его удар («Цепи ока», «Проклятие»), чем закрываться.` },
  { id: 'forneus', name: T`Форнеус`, gen: T`Форнеуса`, sub: T`Маркиз глубин · 30-й дух`, hp: 155, best: 7, jealous: 3,
    moves: [[{ t: 'atk', v: 12 }], [{ t: 'shield', v: 10 }, { t: 'atk', v: 10 }], [{ t: 'atk', v: 16 }]],
    rule: T`Ревность`, text: T`Я ревную к каждой твоей карте: за каждую карту, сыгранную в этот ход, мой удар в конце хода сильнее на 3.`, strip: T`Каждая твоя карта — его удар +3`, tip: T`Меньше карт, но сильнее: одна мощная карта лучше трёх слабых.` },
  { id: 'leviathan', name: T`Левиафан`, gen: T`Левиафана`, sub: T`Князь Зависти`, hp: 200, best: 10, prince: true, hide: 5,
    moves: [[{ t: 'atk', v: 14 }], [{ t: 'shield', v: 12 }, { t: 'atk', v: 12 }], [{ t: 'atk', v: 22 }]],
    rule: T`Чешуя бездны`, text: T`Моя чешуя гасит каждый удар картой: −5 урона от каждого удара. «Клеймо», «Копьё света» и удар Чаши душ бьют сквозь чешую.`, strip: T`Каждый удар картой −5`, tip: T`Слабые удары почти не проходят — копи кубики на сильные карты и бей сквозь щит.` },
];
// Circles of hell: each has its demons, its own progress, path of the circle and rewards.
// rew: souls for a win (prince / others) + per turn under the 3-star limit, brimstone, chestUp — chests one grade better, pmin — the least chest a prince gives.
// path: «Путь круга» rewards of this circle — souls/brimstone multiplier and the two chest grades (early / later levels).
const CIRCLES = [
  { id: 1, roman: 'I', name: T`Лень`, gen: T`Лени`, demons: DEMONS1, rew: { souls: 30, prince: 100, turn: 5, brim: 5, pbrim: 10, chestUp: 0, pmin: 'gold' }, path: { mul: 1, chest: ['iron', 'gold'] } },
  { id: 2, roman: 'II', name: T`Жадность`, gen: T`Жадности`, demons: DEMONS2, promo: 'promo_mammon', rew: { souls: 50, prince: 160, turn: 8, brim: 8, pbrim: 16, chestUp: 1, pmin: 'hell' }, path: { mul: 1.6, chest: ['gold', 'hell'] } },
  { id: 3, roman: 'III', name: T`Гнев`, gen: T`Гнева`, demons: DEMONS3, promo: 'promo_wrath', rew: { souls: 70, prince: 230, turn: 11, brim: 11, pbrim: 22, chestUp: 2, pmin: 'hell' }, path: { mul: 2.2, chest: ['gold', 'hell'] } },
  { id: 4, roman: 'IV', name: T`Зависть`, gen: T`Зависти`, demons: DEMONS4, promo: 'promo_envy', rew: { souls: 90, prince: 300, turn: 14, brim: 14, pbrim: 28, chestUp: 2, pmin: 'hell' }, path: { mul: 2.8, chest: ['hell', 'hell'] } },
];
const NEXT_CIRCLE = { roman: 'V', name: T`Похоть`, gen: T`Похоти`, promo: 'promo_lust' };   // advertised on the promo card once every circle is open
CIRCLES.forEach((c) => c.demons.forEach((d) => (d.c = c)));
const DEMONS = CIRCLES.flatMap((c) => c.demons);
// Art that is not drawn yet, in one place: a demon id listed here borrows another demon's files (cut-out <id>2.webp, portrait <id>.webp,
// hall_<id>.webp, glow_<id>.png and its hall_fx.json entry), tinted gold by CSS (.gild). For a new circle add e.g. `belial: 'baal'`;
// when the real files are in assets/ (tools/portrait.py makes the portrait, tools/hallfx.py the glow and flames), delete the line.
const ART_TODO = {};
const artId = (id) => ART_TODO[id] || id;
const gilded = (id) => !!ART_TODO[id];
let D = DEMONS[0];

/* ================= META (saved) ================= */
const KEY = 'kk_meta_v1';
function fresh() { const cards = {}; START.forEach((id) => (cards[id] = { lv: 1, n: 0 })); return { souls: 0, brim: 30, keys: 1, chests: [null, null, null, null], cards, prog: 0, stars: {}, wins: 0, xp: 0, path: { pts: 0, got: 0 }, circ: null, cur: 1, night: 0, daily: null, best: {}, opt: { vib: true }, decks: null, dAct: 0, news: 0 }; }
let M;
try { M = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch { M = fresh(); }
M = Object.assign(fresh(), M);
// Save v2: progress and «Путь круга» per circle in M.circ[id] = { prog, path }. An old save (one circle: M.prog, M.path) moves into circle I;
// M.prog / M.path stay as a copy of circle I, so an older build still reads the same progress.
const circOf = (cid) => M.circ[cid];
const circleOpen = (cid) => { const i = CIRCLES.findIndex((c) => c.id === cid); return i === 0 || (i > 0 && circOf(CIRCLES[i - 1].id).prog >= CIRCLES[i - 1].demons.length); };
function migrate() {
  if (!M.circ || typeof M.circ !== 'object') M.circ = {};
  for (const c of CIRCLES) {
    const o = (M.circ[c.id] = M.circ[c.id] && typeof M.circ[c.id] === 'object' ? M.circ[c.id] : {});
    if (c.id === 1) { if (!(o.prog >= 0)) o.prog = M.prog || 0; if (!o.path) o.path = M.path; }
    o.prog = Math.max(0, Math.min(c.demons.length, o.prog | 0)); o.path = Object.assign({ pts: 0, got: 0 }, o.path);
  }
  M.path = M.circ[1].path; M.prog = M.circ[1].prog;
  if (M.ver !== 2 || !CIRCLES.some((c) => c.id === M.cur) || !circleOpen(M.cur)) M.cur = [...CIRCLES].reverse().find((c) => circleOpen(c.id)).id;
  M.ver = 2;
}
migrate();
const saveLocal = () => { M.prog = M.circ[1].prog; M.path = M.circ[1].path; try { localStorage.setItem(KEY, JSON.stringify(M)); } catch {} };
const save = () => { M._ts = Date.now(); saveLocal(); cloudPush(); };

/* ================= cloud: progress on the server (Telegram only), balance and news from the admin ================= */
const TGI = (window.Telegram && Telegram.WebApp && Telegram.WebApp.initData) || '';
let cloudTok = null, cloudT = 0;
async function api(path, method = 'GET', body) {
  const h = { 'Content-Type': 'application/json' }; if (cloudTok) h.Authorization = 'Bearer ' + cloudTok;
  const r = await fetch('/api' + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined });
  return { s: r.status, j: await r.json().catch(() => ({})) };
}
function cloudPush(now) {
  if (!cloudTok) return; clearTimeout(cloudT);
  cloudT = setTimeout(async () => { try { const r = await api('/save', 'PUT', { save: M }); if (r.s === 409) adoptSave(r.j.save); } catch {} }, now ? 0 : 1500);
}
function adoptSave(s) {
  M = Object.assign(fresh(), s || {}); if (!s) M._ts = Date.now(); migrate(); saveLocal();
  if (!s) cloudPush(true);
  if ($('#s-lair').classList.contains('on')) renderLair();
}
let BOT_NAME = '';
function applyCfg(cfg) {
  if (cfg && cfg.bot) BOT_NAME = cfg.bot;
  const b = (cfg && cfg.bal) || {};
  for (const d of DEMONS) { const o = b.demons && b.demons[d.id]; if (o && o.hp > 0) d.hp = +o.hp; }
  for (const t of Object.keys(CHESTS)) { const o = b.chests && b.chests[t]; if (!o) continue; if (o.min > 0) CHESTS[t].min = +o.min; if (o.souls && o.souls[1] >= o.souls[0]) CHESTS[t].souls = [+o.souls[0], +o.souls[1]]; }
  if (b.fb >= 0) FIRST_BLOOD = +b.fb; if (b.mill > 0) MILL_DMG = +b.mill;
  if (cfg && cfg.news && cfg.news.v) { SRV_NEWS = cfg.news; NEWS_VER = 100 + cfg.news.v; }
}
async function cloudInit() {
  try {
    if (!TGI) { const c = await api('/config'); if (c.s === 200) applyCfg(c.j); return; }
    const a = await api('/auth', 'POST', { init: TGI }); if (a.s !== 200) return;
    cloudTok = a.j.token;
    const me = await api('/me'); if (me.s !== 200) return;
    applyCfg(me.j.config);
    if (me.j.banned) { cloudTok = null; setTimeout(() => modal(T`<h2>Доступ закрыт</h2><p>Аккаунт заблокирован. Если это ошибка — напиши боту.</p>`), 600); return; }
    const sv = me.j.save;
    if (sv && (sv._ts || 0) > (M._ts || 0)) adoptSave(sv); else cloudPush(true);
    loadDuelBadge();
  } catch {}
}
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const track = (t, d, v) => { if (cloudTok) api('/event', 'POST', { t, d, v }).catch(() => {}); };
const sumStars = (c) => (c ? c.demons : DEMONS).reduce((a, d) => a + (M.stars[d.id] || 0), 0);
const CC = () => CIRCLES.find((c) => c.id === M.cur) || CIRCLES[0];   // the circle shown in the lair
const owned = (id) => !!M.cards[id];
// card level shown as dots on the top of the value ribbon
const lvDots = (id) => { const L = M.cards[id] ? M.cards[id].lv : 1; let s = ''; for (let i = 1; i <= MAX_LV; i++) s += `<b${i <= L ? ' class="on"' : ''}></b>`; return `<span class="lvd">${s}</span>`; };
// battle deck: at most DECK_MAX cards go into a fight
const DECK_MAX = 6, DECKS = 5;
// five deck slots, each its own deck of up to 6 cards; the old single deck (M.deck) moves into slot 1
function fixDeck() {
  if (!Array.isArray(M.decks) || M.decks.length !== DECKS) { const d0 = Array.isArray(M.deck) ? M.deck : CARD_ORDER.filter(owned); M.decks = [d0, [], [], [], []]; }
  delete M.deck;
  M.decks = M.decks.map((d) => (Array.isArray(d) ? d : []).filter((id, i, a) => CARDS[id] && owned(id) && a.indexOf(id) === i).slice(0, DECK_MAX));
  if (!(M.dAct >= 0 && M.dAct < DECKS)) M.dAct = 0;
  if (!M.decks.some((d) => d.length)) M.decks[0] = START.filter(owned).slice(0, DECK_MAX);
}
const curDeck = () => M.decks[M.dAct];
const inDeck = (id) => curDeck().includes(id);
function toggleDeck(id, keepOne) {
  const d = curDeck();
  if (inDeck(id)) { if (keepOne && d.length <= 1) return toast(T`В колоде должна остаться хотя бы одна карта`); d.splice(d.indexOf(id), 1); }
  else { if (d.length >= DECK_MAX) return toast(T`В колоде максимум ${DECK_MAX} карт — сначала убери одну`); d.push(id); }
  save(); buzz(8); return true;
}
const lv = (id) => (M.cards[id] ? M.cards[id].lv : 1);
const st = (id, k) => (CARDS[id][k] || 0) + ((CARDS[id].up || {})[k] || 0) * (lv(id) - 1);
const needN = (id) => NEED[CARDS[id].rar][lv(id) - 1];
const canUp = (id) => owned(id) && lv(id) < MAX_LV && M.cards[id].n >= needN(id) && M.souls >= COST[lv(id) - 1];
fixDeck();

/* ================= HUNTER LEVEL, PATH, GIFTS, DAILY (saved) ================= */
const XP_NEED = (L) => 40 + (L - 1) * 20;
function hunterLv(xp = M.xp || 0) { let L = 1, x = xp; while (x >= XP_NEED(L)) { x -= XP_NEED(L); L++; } return { L, x, need: XP_NEED(L) }; }
// «Путь круга»: every battle win adds a point, every 10 points open the next path level with a reward
const PATH_STEP = 10;
// every circle has its own path: circle II pays more souls and brimstone and better chests (CIRCLES[].path)
function pathRew(k, c = CC()) { const t = ['souls', 'brim', 'key', 'chest'][(k - 1) % 4], r = Math.floor((k - 1) / 4); return t === 'souls' ? { souls: Math.round((100 + 50 * r) * c.path.mul) } : t === 'brim' ? { brim: Math.round((15 + 5 * r) * c.path.mul) } : t === 'key' ? { keys: 1 } : { chest: c.path.chest[r < 2 ? 0 : 1] }; }
const pathOf = (c = CC()) => circOf(c.id).path;
const pathLv = (c) => Math.floor(pathOf(c).pts / PATH_STEP) + 1;
const pathReady = (c) => Math.floor(pathOf(c).pts / PATH_STEP) - pathOf(c).got;
// «Дар ночи»: a free chest every 18 hours; «Кровавая луна»: a weekly event (Saturdays, 20:00) — only the timer for now
const NIGHT_MS = 18 * 3600e3;
const nightReady = () => Date.now() >= (M.night || 0);
function moonNext() { const d = new Date(); d.setHours(20, 0, 0, 0); let add = (6 - d.getDay() + 7) % 7; if (add === 0 && Date.now() >= d.getTime()) add = 7; d.setDate(d.getDate() + add); return d.getTime(); }
// daily trials: reset every local day; the first win of the day gives ×2 souls
const DAILY = [
  { name: T`Победи демона`, need: 1, rew: { brim: 10 } },
  { name: T`Сыграй 10 карт «Удар»`, need: 10, rew: { souls: 60 } },
  { name: T`Зажги 8 свечей душ`, need: 8, rew: { keys: 1 } },
];
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function daily() { if (!M.daily || M.daily.d !== today()) M.daily = { d: today(), x2: false, t: [0, 0, 0], c: [false, false, false] }; return M.daily; }
function dailyAdd(i, n) { const q = daily(); if (q.t[i] >= DAILY[i].need) return; q.t[i] = Math.min(DAILY[i].need, q.t[i] + n); save(); }
const dailyLeft = () => { const q = daily(); return DAILY.filter((_, i) => !q.c[i]).length; };
const dailyClaimable = () => { const q = daily(); return DAILY.some((t, i) => !q.c[i] && q.t[i] >= t.need); };
function giveRew(r) { M.souls += r.souls || 0; M.brim += r.brim || 0; M.keys += r.keys || 0; save(); }
const rewHTML = (r) => r.souls ? `<img src="assets/ic_soul.webp?v=190" alt="">${r.souls}` : r.brim ? `<img src="assets/ic_brim.webp?v=190" alt="">${r.brim}` : r.keys ? `<img src="assets/ic_key.webp?v=190" alt="">${r.keys}` : r.chest ? `<img src="assets/${CHESTS[r.chest].img}.webp?v=190" alt="">${CHESTS[r.chest].name}` : '';
const rewText = (r) => r.souls ? `${r.souls} ${plural(r.souls, T`душа`, T`души`, T`душ`)}` : r.brim ? T`${r.brim} серы` : r.keys ? `${r.keys} ${plural(r.keys, T`ключ`, T`ключа`, T`ключей`)}` : r.chest ? T`${CHESTS[r.chest].name.toLowerCase()} сундук` : '';
function giveChest(t) { const i = M.chests.findIndex((c) => !c); if (i < 0) { const s = Math.round(CHESTS[t].souls[1] * 0.3); M.souls += s; save(); return { lost: true, souls: s }; } M.chests[i] = { t, u: null }; save(); return { slot: i }; }
const unlocking = () => M.chests.some((c) => c && c.u && c.u > Date.now());
const speedCost = (c) => { const left = c.u ? Math.max(0, c.u - Date.now()) / 6e4 : CHESTS[c.t].min; return Math.max(1, Math.ceil(left / 3)); };
const canMerge = (i) => { const c = M.chests[i]; return c && !c.u && CHESTS[c.t].next ? M.chests.findIndex((o, j) => j !== i && o && !o.u && o.t === c.t) : -1; };
function openChest(i, how) {
  const c = M.chests[i]; if (!c) return null;
  if (how === 'key') { if (M.keys < 1) return null; M.keys--; }
  else if (how === 'brim') { const g = speedCost(c); if (M.brim < g) return null; M.brim -= g; }
  else if (how === 'paid') {}
  else if (!(c.u && c.u <= Date.now())) return null;
  const path = [c.t]; for (let q = 0; q < 3; q++) { const t = path[path.length - 1]; path.push(CHESTS[t].next && Math.random() < SPIN_UP[t] ? CHESTS[t].next : t); }
  const T = path[3], C = CHESTS[T];
  const loot = { t: T, from: c.t, path, souls: C.souls[0] + rnd(C.souls[1] - C.souls[0] + 1), cards: {}, fresh: [], conv: 0 };
  // copies only go to cards that can still grow; a rarity with every card at maximum hands its share to the next rarity down
  const room = (k) => { const c = M.cards[k] || { lv: 1, n: -1 }; let r = -c.n; for (let j = c.lv; j < MAX_LV; j++) r += NEED[CARDS[k].rar][j - 1]; return r - (loot.cards[k] || 0); };
  const by = (r0) => { for (let i = RARS.indexOf(r0); i >= 0; i--) { const p = CARD_ORDER.filter((k) => CARDS[k].rar === RARS[i] && room(k) > 0); if (p.length) return p; } return []; };
  // a stack never overflows a card: what does not fit goes to another card that can still grow, and only then to souls
  const add = (k, n) => { while (n > 0) { if (!k) { const v = n * 60; loot.conv += v; M.souls += v; return; } const take = Math.min(n, Math.max(0, room(k))); if (take) { loot.cards[k] = (loot.cards[k] || 0) + take; n -= take; } if (n > 0) { const p = by(CARDS[k].rar); k = p.length ? p[rnd(p.length)] : null; } } };
  // one rarity never comes as a big pile: at most 3 epic and 1 legendary copies per stack, the rest turns into common copies
  const CAP = { epic: 3, legend: 1 };
  const addC = (r, k, n) => { const m = CAP[r] ? Math.min(n, CAP[r]) : n; add(k, m); if (n > m) { const p = by('common'); add(p.length ? p[rnd(p.length)] : null, n - m); } };
  let left = C.cards;
  if (C.sure) { const pool = by(C.sure), k = pool.length ? pool[rnd(pool.length)] : null, n = Math.max(1, Math.round(C.cards * { rare: 0.3, epic: 0.12, legend: 0.06 }[C.sure])); addC(C.sure, k, n); left -= n; }
  const stacks = Math.min(left, T === 'bone' ? 2 : T === 'iron' ? 3 : 4);
  for (let s = 0; s < stacks && left > 0; s++) { const r = RARS[pickW(C.odds)], pool = by(r), k = pool.length ? pool[rnd(pool.length)] : null, n = s === stacks - 1 ? left : Math.max(1, Math.round(left * (0.35 + Math.random() * 0.3))); addC(r, k, n); left -= n; }
  for (const [k, n] of Object.entries(loot.cards)) {
    if (!M.cards[k]) { M.cards[k] = { lv: 1, n: n - 1 }; loot.fresh.push(k); if (curDeck().length < DECK_MAX) curDeck().push(k); } else M.cards[k].n += n;
    let room = 0; for (let j = M.cards[k].lv; j < MAX_LV; j++) room += NEED[CARDS[k].rar][j - 1];
    const ex = Math.max(0, M.cards[k].n - room); if (ex) { M.cards[k].n -= ex; const v = ex * [5, 15, 60, 200][RARS.indexOf(CARDS[k].rar)]; loot.conv += v; M.souls += v; (loot.over = loot.over || {})[k] = ex; }
  }
  M.souls += loot.souls; M.chests[i] = null; save();
  return loot;
}

/* ================= common UI ================= */
function show(id) { document.body.dataset.s = id; document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('on', s.id === id)); }
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2000); }
function modal(html) { $('#mbox').innerHTML = html; $('#modal').classList.add('on'); }
function closeModal() { $('#modal').classList.remove('on'); }
const fmtLeft = (ms) => { const m = Math.ceil(ms / 6e4); return m >= 60 ? T`${Math.floor(m / 60)} ч ${m % 60 ? (m % 60) + T` мин` : ''}`.trim() : T`${m} мин`; };
// big amounts are shortened in the narrow top plaque: 12 340 -> 12,3к
const fmtN = (n) => n >= 10000 ? (n / 1000).toFixed(n < 100000 ? 1 : 0).replace('.0', '').replace('.', ',') + T`к` : String(n);
function resBar() {
  document.querySelectorAll('.soulsv').forEach((e) => (e.textContent = fmtN(M.souls))); document.querySelectorAll('.brimv').forEach((e) => (e.textContent = fmtN(M.brim)));
  document.querySelectorAll('.keysv').forEach((e) => (e.textContent = M.keys));
}

/* ================= card view ================= */
function cardMain(id) {
  const c = CARDS[id];
  if (c.dmg) return { v: st(id, 'dmg'), cls: '' };
  if (c.block) return { v: st(id, 'block'), cls: 'b' };
  if (c.next) return { v: '+' + st(id, 'next'), cls: 't' };
  if (c.weaken) return { v: '−' + st(id, 'weaken'), cls: 't' };
  if (c.heal) return { v: '+' + st(id, 'heal'), cls: 'h' };
  return { v: '', cls: '' };
}
// what a card does, in words, for captions under the card (chest)
const effTxt = (id) => [CARDS[id].dmg ? T`урон ${st(id, 'dmg')}` : '', cardSub(id)].filter(Boolean).join(' · ');
function cardSub(id) {
  const c = CARDS[id], p = [];
  if (c.block) p.push(T`+${st(id, 'block')} щита`);
  if (c.heal) p.push(`+${st(id, 'heal')} HP`);
  if (c.next) p.push(T`след. удар +${st(id, 'next')}`);
  if (c.weaken) p.push(T`удар демона −${st(id, 'weaken')}`);
  if (c.pierce) p.push(T`сквозь щит`);
  if (c.cleanse) p.push(T`гасит огонь`);
  return p.join(' · ');
}
// Card v3: painted rarity frame (cframe_<rar>), art behind the arched window, value medallion top-left (red damage / blue block / gold trick),
// level tag top-right, name on the banner, rarity gem baked into the frame, rune sockets on the bottom plaque.
const MEDAL = { '': 'med_red', b: 'med_blue', t: 'med_gold', h: 'med_green' };
function cardFrame(id, val, cls, sub, have) {
  const c = CARDS[id], L = M.cards[id] ? M.cards[id].lv : 1;
  const req = []; Object.entries(c.req).forEach(([s, n]) => { for (let i = 0; i < n; i++) req.push([s, have ? ((have[s] || 0) > i ? ' ok' : ' no') : '']); });
  // the rune row is always centred on the plaque, whatever the number of runes (1–4)
  const runes = req.map(([s, ok], i) => `<span class="rune${ok}" style="left:${50 + (i - (req.length - 1) / 2) * (req.length > 3 ? 17 : 20)}%;width:${req.length > 3 ? 16 : 18}%"><img class="sk" src="assets/rune_socket.webp?v=190" alt=""><img class="rg" src="assets/rune_${s}.webp?v=190" alt=""></span>`).join('');
  let pips = ''; for (let i = 1; i <= MAX_LV; i++) pips += `<b${i <= L ? ' class="on"' : ''}></b>`;
  return `<div class="win"><img class="art" src="assets/cf_${id}.webp?v=190" alt=""></div><img class="fr" src="assets/cframe_${c.rar}.webp?v=190" alt="">`
    + `<div class="med"><img src="assets/${MEDAL[cls] || 'med_red'}.webp?v=${CV}" alt=""><span class="num">${val}</span></div>`
    + `<div class="lvl"><img src="assets/lvl_tag.webp?v=190" alt=""><span class="pips">${pips}</span></div>`
    + `<div class="nm${c.name.length >= 12 ? ' l2' : c.name.length >= 10 ? ' l1' : ''}">${c.name}</div>${sub ? `<div class="sub">${sub}</div>` : ''}<div class="runes" style="--rn:${req.length}">${runes}</div>`;
}
// cards whose new full-size art is drawn (assets/cf_<id>.webp?v=166); the rest still show the small icon art in the window
const FULLART = new Set(Object.keys(CARDS));
function cardHTML(id, o = {}) {
  const m = cardMain(id);
  return cardFrame(id, o.val ?? m.v, m.cls, o.sub ?? '', o.have || null);   // outside the battle the effect is written under the card, not on it
}

/* ================= loading ================= */
// Every picture of the game has one version (AV) in every URL, so the loading screen fetches each file once and the game then takes it from the cache.
// To refresh pictures after changing them: replace ?v=190 everywhere (game.js, style.css, index.html, ambient.js, table3d.js, bowl.js) and AV here.
const AV = 190, CV = AV, FOES_ART = ['foe_a', 'foe_b', 'foe_c', 'foe_d'];
// all pictures: what the data names (cards, demons, chests, circles, leagues, duel hunters) + every literal assets/… name in game.js and style.css
async function allAssets() {
  const n = new Set(['cframe_common', 'cframe_rare', 'cframe_epic', 'cframe_legend', 'med_red', 'med_blue', 'med_gold', 'med_green', 'lvl_tag', 'rune_socket']);
  SYM.forEach((s) => ['rune_', 'face_', 'dsym_'].forEach((p) => n.add(p + s)));
  Object.keys(CARDS).forEach((k) => n.add('cf_' + k));
  DEMONS.forEach((d) => [artId(d.id), artId(d.id) + '2', 'hall_' + artId(d.id)].forEach((x) => n.add(x)));
  CH_ORDER.forEach((t) => [CHESTS[t].img, CHESTS[t].img + '_o', `op_${t}_c`, `op_${t}_o`].forEach((x) => n.add(x)));
  CIRCLES.forEach((c) => c.promo && n.add(c.promo)); n.add(NEXT_CIRCLE.promo);
  LG.forEach((l) => n.add('lg_' + l)); FOES_ART.forEach((f) => [f, f + '2', 'hall_' + f].forEach((x) => n.add(x)));
  const urls = new Set([...n].map((x) => `assets/${x}.webp?v=${AV}`));
  DEMONS.forEach((d) => urls.add(`assets/glow_${artId(d.id)}.png?v=${AV}`));
  try {
    const txt = (await Promise.all([fetch(import.meta.url).then((r) => r.text()), fetch((document.querySelector('link[rel=stylesheet]') || {}).href || 'style.css').then((r) => r.text()).catch(() => '')])).join('\n');
    for (const m of txt.matchAll(/assets\/([A-Za-z0-9_]+\.(?:webp|png|jpg))\?v=/g)) urls.add(`assets/${m[1]}?v=${AV}`);
  } catch {}
  return [...urls];
}
const HINTS = [T`Зажигаем свечи…`, T`Чертим печати…`, T`Точим клинки…`, T`Тасуем карты…`, T`Будим демонов…`];
async function boot() {
  // the bar fills smoothly towards the real progress (assets + fonts); it never jumps straight to 100%
  const fill = $('#lfill'), hint = $('#lhint'), pct = $('#lpct');
  let done = 0, total = 0, fonts = 0, shown = 0, last = performance.now(), fin;
  const finished = new Promise((r) => (fin = r));
  const tick = (t) => {
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    const target = 4 + (total ? done / total : 0) * 84 + fonts * 12;
    shown = Math.min(target, shown + dt * (shown < 70 ? 46 : 30));
    fill.style.width = shown.toFixed(1) + '%'; pct.textContent = Math.floor(shown) + '%';
    hint.textContent = HINTS[Math.min(HINTS.length - 1, Math.floor(shown / 100 * HINTS.length))];
    if (shown >= 99.9) fin(); else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => (fonts = 1));
  setTimeout(() => (fonts = 1), 4000);
  // every picture of the game, 8 at a time; the 3D chest module and the fonts on the side
  allAssets().then((list) => {
    total = list.length; let k = 0;
    const next = () => { if (k >= list.length) return; const i = new Image(); i.decoding = 'async'; i.onload = i.onerror = () => { done++; next(); }; i.src = list[k++]; };
    for (let w = 0; w < 8; w++) next();
  });
  chest3dMod().catch(() => {});
  const cloud = Promise.race([cloudInit(), wait(3000)]);
  await finished; await cloud; await wait(250);
  // one-time gift: a ready iron chest, to see the new 3D chest opening
  if (!M.g3dIron) { M.g3dIron = 1; let i = M.chests.findIndex((c) => !c); if (i < 0) i = M.chests.length - 1; M.chests[i] = { t: 'iron', u: 1 }; save(); }
  openLair();
}

/* ================= LAIR ================= */
let selIdx = 0, pendingLv = 0;
// selIdx is the demon's place inside the current circle (CC())
const prog = (c = CC()) => Math.min(c.demons.length, circOf(c.id).prog);
const unlocked = (c = CC()) => Math.min(prog(c), c.demons.length - 1);   // the furthest demon of the circle you may fight
const openCircles = () => CIRCLES.filter((c) => circleOpen(c.id));
// gold line icons of the bottom bar and the lair
const ICO = {
  shop: '<svg viewBox="0 0 24 24"><path d="M8.6 2.8h6.8l-1.9 3.6h-3z"/><path d="M9.8 7.4h4.4c4.2 2.4 6.6 6.2 6.6 9.6 0 3-2.8 4.4-8.8 4.4S3.2 20 3.2 17c0-3.4 2.4-7.2 6.6-9.6z"/><path d="M12 11v6.6M10 12.6c0-.9.9-1.4 2-1.4s2 .5 2 1.3-1 1.3-2 1.5-2 .6-2 1.5.9 1.4 2 1.4 2-.5 2-1.4" fill="none" stroke="#1b120b" stroke-width="1.3" stroke-linecap="round"/></svg>',
  cards: '<svg viewBox="0 0 24 24"><rect x="9.3" y="3.2" width="10.6" height="15" rx="1.8" transform="rotate(12 14.6 10.7)"/><rect x="4" y="5.2" width="10.6" height="15" rx="1.8" transform="rotate(-7 9.3 12.7)" stroke="#1b120b" stroke-width="1.1"/><path d="M9.3 9.6l1.6 3-1.6 3-1.6-3z" fill="#1b120b" transform="rotate(-7 9.3 12.7)"/></svg>',
  fight: '<svg viewBox="0 0 24 24"><path d="M21 2.6l-.6 3.8-9.9 9.9-1.9-1.9 9.9-9.9z"/><path d="M5.3 13.3l1.3-1.3 5.5 5.5-1.3 1.3z"/><path d="M6.4 17.2l.9.9-3 3a.7.7 0 01-1-1z"/><path d="M3 2.6l3.8.6 9.9 9.9-1.9 1.9-9.9-9.9z"/><path d="M18.7 13.3L17.4 12l-5.5 5.5 1.3 1.3z"/><path d="M17.6 17.2l-.9.9 3 3a.7.7 0 001-1z"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M6 2.8h12.6c.8 0 1.4.6 1.4 1.4v14.6H7a1.7 1.7 0 000 3.4h13v.2H7a3 3 0 01-3-3V4.8a2 2 0 012-2z"/><circle cx="12.4" cy="10.4" r="3.6" fill="none" stroke="#1b120b" stroke-width="1.2"/><path d="M12.4 7.6l.8 1.9 2 .2-1.5 1.3.5 2-1.8-1.1-1.8 1.1.5-2-1.5-1.3 2-.2z" fill="#1b120b"/></svg>',
  friends: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.7"/><path d="M2.3 20c.4-4 3.1-6.1 6.7-6.1s6.3 2.1 6.7 6.1z"/><circle cx="16.8" cy="7.6" r="3"/><path d="M16.3 12.7c3.3-.2 5.5 1.8 5.9 5.6h-4.6c-.2-2.3-.6-4-1.3-5.6z"/></svg>',
  swords: '<svg class="i-ic" viewBox="0 0 24 24" fill="currentColor"><path d="M21 2.6l-.6 3.8-9.9 9.9-1.9-1.9 9.9-9.9zM5.3 13.3l1.3-1.3 5.5 5.5-1.3 1.3zM6.4 17.2l.9.9-3 3a.7.7 0 01-1-1zM3 2.6l3.8.6 9.9 9.9-1.9 1.9-9.9-9.9zM18.7 13.3L17.4 12l-5.5 5.5 1.3 1.3zM17.6 17.2l-.9.9 3 3a.7.7 0 001-1z"/></svg>',
  clock: '<svg class="i-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3 2"/></svg>',
  crown: '<svg class="crown" viewBox="0 0 24 14"><path d="M2 12.5L1 3.2l5.4 4.3L12 1l5.6 6.5L23 3.2l-1 9.3z"/></svg>',
  up: '<svg viewBox="0 0 16 16"><path d="M8 2.2l5.2 5.6H9.9V14H6.1V7.8H2.8z"/></svg>',
};
const NAVIMG = { shop: 'nav_shop', cards: 'nav_cards', lair: 'nav_fight', bestiary: 'nav_beast', friends: 'nav_friends' };
const NAV = [['shop', T`Лавка`, ICO.shop], ['cards', T`Карты`, ICO.cards], ['lair', T`Бой`, ICO.fight], ['bestiary', T`Бестиарий`, ICO.book], ['friends', T`Друзья`, ICO.friends]];
document.querySelectorAll('.gnav').forEach((n) => { n.innerHTML = NAV.map(([t, l, ic]) => `<button data-tab="${t}" class="t-${t}${t === n.dataset.on ? ' on' : ''}"><span class="ni"><img src="assets/${NAVIMG[t]}.png?v=190" alt=""></span><span class="nl">${l}</span></button>`).join(''); });
document.addEventListener('click', (e) => {
  const b = e.target.closest('.gnav button'); if (!b) return; const t = b.dataset.tab; buzz(5);
  if (t === b.parentElement.dataset.on) return;
  if (t === 'cards') openCards(); else if (t === 'shop') openShop(); else if (t === 'lair') openLair(); else if (t === 'bestiary') openBeast(); else if (t === 'friends') openFriends();
});
const fmtShort = (ms) => { const m = Math.max(1, Math.ceil(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60; return d ? T`${d} д ${h} ч` : h ? T`${h} ч ${mm} м` : T`${mm} м`; };
const mClose = T`<button class="gbtn secondary" data-a="resume"><span class="lbl sm">Закрыть</span></button>`;
let NEWS_VER = 2, SRV_NEWS = null;
function openLair() {
  selIdx = unlocked(); renderLair(); show('s-lair'); emb.start();
  if (newCircle) { const c = newCircle; newCircle = null; setTimeout(() => circleModal(c), 380); } else if (pendingLv) setTimeout(lvUpModal, 380);
}
// a new circle opened after its prince fell: the lair moves to it and says so
let newCircle = null;
function circleModal(c) {
  modal(T`<div class="evimg wide"><img src="assets/${c.promo}.webp?v=190" alt=""></div><h2>Круг ${c.roman} · ${c.name}</h2><p>Врата открыты. ${c.demons.map((d) => d.name).join(', ').replace(/, ([^,]*)$/, T` и $1`)} ждут тебя — у каждого своё правило.</p><p class="small">Награды круга щедрее: сундуки на ступень лучше, больше душ и серы, свой путь круга. Вернуться в прошлый круг — стрелками под именем демона.</p><div class="mrow"><button class="gbtn gold" data-a="resume"><span class="lbl">В круг</span></button></div>`);
  buzz([20, 40, 60]); if (pendingLv) $('#mbox').querySelector('[data-a]').addEventListener('click', () => setTimeout(lvUpModal, 200), { once: true });
}
function stepCircle(dir) {
  const oc = openCircles(); if (oc.length < 2) { const nx = CIRCLES[oc.length]; return toast(nx ? T`Победи ${CIRCLES[oc.length - 1].demons.at(-1).gen} — откроется Круг ${nx.roman}` : T`Других кругов пока нет`); }
  const i = oc.findIndex((c) => c.id === M.cur); M.cur = oc[(i + dir + oc.length) % oc.length].id; save(); buzz(6);
  selIdx = unlocked(); renderLair(dir);
}
function renderLair(dir) {
  resBar(); fixDeck();
  const h = hunterLv(); $('#hlv').textContent = h.L; $('#xpfill').style.width = (h.x / h.need * 100).toFixed(1) + '%';
  const c = CC(); $('#l-stars').textContent = sumStars(c); $('#l-circ').textContent = T`Круг ${c.roman} · ${c.name}`;
  const pr = pathReady(), pp = pathOf().pts % PATH_STEP;
  $('#pathlv').textContent = pathLv(); $('#pathn').textContent = `${pp}/${PATH_STEP}`; $('#pathfill').style.width = pp / PATH_STEP * 100 + '%'; $('#l-path').classList.toggle('ready', pr > 0);
  $('#l-newsdot').hidden = (M.news || 0) >= NEWS_VER;
  renderDemon(dir); renderTimers(); renderChests(true); renderBar(); renderPromo();
}
// promo card: advertises the next circle until it is open, then the circle after it (coming soon)
function renderPromo() {
  const nx = CIRCLES.find((c) => !circleOpen(c.id)), el = $('#promo'), img = el.querySelector('img');
  el.classList.toggle('soon', !nx); el.querySelector('.rib').textContent = nx ? T`Новый демон!` : T`Скоро`;
  const src = `assets/${nx ? nx.promo : NEXT_CIRCLE.promo}.webp?v=181`; if (img.getAttribute('src') !== src) img.setAttribute('src', src);
}
function renderDemon(dir) {
  const c = CC(), d = c.demons[selIdx], img = $('#lairdemon'), src = `assets/${artId(d.id)}2.webp?v=4`;
  if (img.dataset.id !== d.id) {
    img.dataset.id = d.id; img.src = src; img.classList.toggle('gild', gilded(d.id));
    if (dir) { img.classList.remove('in-l', 'in-r'); void img.offsetWidth; img.classList.add(dir > 0 ? 'in-r' : 'in-l'); }
  }
  $('#lname').textContent = d.name;
  $('#lstars').innerHTML = selIdx < prog() ? starsRow(M.stars[d.id] || 0) : '';
  $('#dbarfill').style.width = prog() / c.demons.length * 100 + '%';
  { const st = c.demons.reduce((a, d) => a + (M.stars[d.id] || 0), 0); $('#l-circ').innerHTML = T`Круг ${c.roman} · повержено <span class="num">${Math.min(prog(), c.demons.length)}</span> из <span class="num">${c.demons.length}</span> · <span class="lst">★ ${st}/${c.demons.length * 3}</span>`; }
  $('#l-prev').hidden = $('#l-next').hidden = unlocked() < 1;
  { const u = unlocked(); $('#ddots').innerHTML = c.demons.map((_, i) => `<i class="${i === selIdx ? 'on' : i > u ? 'lk' : ''}"></i>`).join(''); }
  const oc = openCircles().length > 1; $('#l-cpill').hidden = !oc; $('#l-cname').textContent = T`Круг ${c.roman} · ${c.name}`;
}
function stepDemon(dir) {
  const n = unlocked() + 1;
  if (n < 2) return toast(T`Победи ${CC().demons[0].gen} — откроется следующий демон`);
  selIdx = (selIdx + dir + n) % n; buzz(5); renderDemon(dir);
}
function renderTimers() {
  const nr = nightReady(); $('#ev-night').classList.toggle('ready', nr); $('#ev-nt').textContent = nr ? T`Забрать!` : fmtShort(M.night - Date.now());
  $('#ev-mt').textContent = fmtShort(moonNext() - Date.now());
}
function renderBar() {
  const d = curDeck(); $('#l-deckn').textContent = M.dAct + 1;
  const im = $('#l-deckimg'); if (d.length) { im.src = `assets/${CARDS[d[0]].art}.webp?v=190`; im.hidden = false; } else im.hidden = true;
  const q = daily();
  $('#l-gift').innerHTML = q.x2 ? T`Дар дня: получен ${UI.check}` : T`Дар дня: <img src="assets/ic_soul.webp?v=190" alt="">×2 души`;
  $('#l-gift').classList.toggle('got', q.x2);
  updDuelRail(); loadDuelBadge();
  const left = dailyLeft(); $('#l-dailyn').textContent = left; $('#l-dailyn').hidden = !left;
  $('#l-daily').classList.toggle('ready', dailyClaimable());
}
const PED = '<svg class="ped" viewBox="0 0 100 36" aria-hidden="true"><defs><linearGradient id="pdF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1d16"/><stop offset="1" stop-color="#0a0706"/></linearGradient><radialGradient id="pdT" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#5a1410"/><stop offset=".7" stop-color="#2a0807"/><stop offset="1" stop-color="#140404"/></radialGradient><linearGradient id="pdG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a5320"/><stop offset=".5" stop-color="#f3d48e"/><stop offset="1" stop-color="#7a5320"/></linearGradient></defs><ellipse cx="50" cy="31" rx="44" ry="4.5" fill="rgba(0,0,0,.55)"/><path d="M6 14 L9 25 Q50 34 91 25 L94 14 Z" fill="url(#pdF)"/><path d="M9 25 Q50 34 91 25" fill="none" stroke="url(#pdG)" stroke-width="1.1"/><path d="M7.5 19.5 Q50 28.5 92.5 19.5" fill="none" stroke="url(#pdG)" stroke-width=".6" opacity=".55"/><path d="M50 24.6l2 2-2 2-2-2z" fill="#e9c77d"/><path d="M28 23.2l1.3 1.3-1.3 1.3-1.3-1.3zM72 23.2l1.3 1.3-1.3 1.3-1.3-1.3z" fill="#b98a3e"/><ellipse cx="50" cy="14" rx="44" ry="9" fill="url(#pdT)" stroke="url(#pdG)" stroke-width="1.3"/><ellipse class="rune" cx="50" cy="14" rx="31" ry="5.6" fill="none" stroke="#e9b45f" stroke-width=".7" stroke-dasharray="3 2.2"/><ellipse class="rune" cx="50" cy="14" rx="22" ry="3.8" fill="none" stroke="#e9b45f" stroke-width=".45" opacity=".6"/></svg>';
let chestSig = '';
function renderChests(force) {
  const row = $('#chests'); if (!row) return;
  const sig = M.chests.map((c, i) => c ? `${c.t}:${c.u ? (c.u <= Date.now() ? 'R' : fmtShort(c.u - Date.now())) : 'N'}:${canMerge(i) >= 0}` : '-').join('|');
  if (!force && sig === chestSig && row.children.length) return; chestSig = sig;
  row.innerHTML = M.chests.map((c, i) => {
    if (!c) return `<button class="sc empty" data-i="${i}"><span class="cimg">${PED}</span></button>`;
    const C = CHESTS[c.t], ready = c.u && c.u <= Date.now(), going = c.u && !ready, mg = canMerge(i) >= 0;
    const fx = ready ? '<span class="rays2"></span><span class="spk"><i></i><i></i><i></i><i></i><i></i><i></i></span>' : going ? '<span class="tring"></span>' : '';
    return `<button class="sc ${ready ? 'ready' : going ? 'going' : 'idle'} c-${c.t}" data-i="${i}">${fx}<span class="cimg">${PED}<img src="assets/${ready ? C.img + '_o' : C.img}.webp?v=184" alt=""></span>${mg ? '<span class="mg">×2</span>' : ''}<span class="cpill">${ready ? T`Открыть!` : going ? ICO.clock + fmtShort(c.u - Date.now()) : C.name}</span></button>`;
  }).join('');
  row.querySelectorAll('.sc:not(.empty)').forEach((b) => b.addEventListener('click', () => { buzz(6); chestModal(+b.dataset.i); }));
  row.querySelectorAll('.sc.empty').forEach((b) => b.addEventListener('click', () => toast(T`Побеждай демонов — сундуки появятся здесь`)));
}
setInterval(() => { if ($('#s-lair').classList.contains('on')) { renderTimers(); renderChests(); } }, 1000);
// demon on the altar: arrows, swipe or a tap on him switch between the demons you can fight
(() => {
  const st = $('#l-stage'); let x0 = null, swiped = false;
  let xl = 0;
  const end = () => { if (x0 === null) return; const dx = xl - x0; x0 = null; if (Math.abs(dx) > 40 && unlocked() > 0) { swiped = true; stepDemon(dx < 0 ? 1 : -1); } };
  st.addEventListener('pointerdown', (e) => { x0 = xl = e.clientX; swiped = false; });
  st.addEventListener('pointermove', (e) => { if (x0 !== null) xl = e.clientX; });
  st.addEventListener('pointerup', (e) => { if (x0 !== null) xl = e.clientX; end(); });
  st.addEventListener('pointercancel', end);
  st.addEventListener('dragstart', (e) => e.preventDefault());
  $('#l-dbox').addEventListener('click', () => { if (!swiped) stepDemon(1); });
  $('#l-prev').addEventListener('click', (e) => { e.stopPropagation(); if (!swiped) stepDemon(-1); });
  $('#l-next').addEventListener('click', (e) => { e.stopPropagation(); if (!swiped) stepDemon(1); });
  $('#dpill').addEventListener('click', () => { if (!swiped) demonInfo(); });
  $('#l-cprev').addEventListener('click', (e) => { e.stopPropagation(); stepCircle(-1); });
  $('#l-cnext').addEventListener('click', (e) => { e.stopPropagation(); stepCircle(1); });
})();
function demonInfo() {
  const d = CC().demons[selIdx], s = M.stars[d.id] || 0, b = M.best && M.best[d.id];
  modal(T`<h2>${d.name}</h2><p class="small">Круг ${d.c.roman} · ${d.sub}</p><div class="stars big">${starsRow(s)}</div><p class="dsub">${selIdx < prog() ? T`Повержен${b ? T` · лучший бой: ${b} ${plural(b, T`ход`, T`хода`, T`ходов`)}` : ''}` : T`Ещё не повержен`}</p><p><b class="gold">${d.rule}.</b> ${d.text}</p><p class="tipline"><b>Совет:</b> ${d.tip}</p><div class="mrow"><button class="gbtn primary fight" id="m-go"><span class="lbl">В бой</span></button>${mClose}</div>`);
  $('#m-go').addEventListener('click', () => { closeModal(); goFight(); });
}
function goFight() { fixDeck(); if (!curDeck().length) { toast(T`Колода пуста — добавь в неё карты`); return openCards(); } buzz(10); openPrep(CC().demons[selIdx]); }
// «Путь круга»
function pathModal() {
  const c = CC(), P = pathOf(c), got = P.got, reach = Math.floor(P.pts / PATH_STEP), k0 = Math.max(1, got), pp = P.pts % PATH_STEP;
  let rows = '';
  for (let k = k0; k < k0 + 6; k++) {
    const r = pathRew(k), st = k <= got ? 'got' : k <= reach ? 'ready' : 'lock';
    rows += `<div class="pl ${st}"><span class="gdia"><b class="num">${k + 1}</b></span><span class="pl-r num">${rewHTML(r)}</span>${st === 'got' ? T`<span class="pl-s ok">${UI.check}получено</span>` : st === 'ready' ? (k === got + 1 ? T`<button class="mini gold" id="pl-claim">Забрать</button>` : T`<span class="pl-s">готово</span>`) : T`<span class="pl-s">ещё ${(k * PATH_STEP) - P.pts} ${plural(k * PATH_STEP - P.pts, T`победа`, T`победы`, T`побед`)}</span>`}</div>`;
  }
  modal(T`<h2>Путь круга ${c.roman}</h2><p>Каждая победа над демоном Круга ${c.gen} — шаг по пути. ${PATH_STEP} шагов — новый уровень пути и награда.</p><div class="pl-now"><span class="gdia"><b class="num">${pathLv()}</b></span><div class="pbar"><i style="width:${pp / PATH_STEP * 100}%"></i></div><em class="num">${pp}/${PATH_STEP}</em></div><div class="pls">${rows}</div><div class="mrow">${mClose}</div>`);
  const cb = $('#pl-claim'); if (cb) cb.addEventListener('click', claimPath);
}
function claimPath() {
  if (pathReady() <= 0) return;
  const k = ++pathOf().got, r = pathRew(k);
  if (r.chest) { const g = giveChest(r.chest); toast(g.lost ? T`Все ячейки заняты — сундук превращён в ${g.souls} душ` : T`${CHESTS[r.chest].name} сундук — на полке`); }
  else { giveRew(r); toast(T`Награда пути: +${rewText(r)}`); }
  save(); buzz([20, 40]); renderLair(); pathModal();
}
// «Дар ночи» / «Кровавая луна» / новый демон
function nightGift() {
  if (!nightReady()) return modal(T`<div class="evimg"><img src="assets/ev_night.webp?v=190" alt=""></div><h2>Дар ночи</h2><p>Каждые 18 часов — бесплатный сундук.</p><p>Следующий дар через <b>${fmtShort(M.night - Date.now())}</b></p><div class="mrow">${mClose}</div>`);
  const t = hunterLv().L >= 5 ? 'iron' : 'bone';
  M.night = Date.now() + NIGHT_MS; M.chests[4] = { t, u: null }; const loot = openChest(4, 'paid'); M.chests.length = 4; save(); resBar(); renderTimers(); buzz([20, 40]); chestFx(loot);
}
$('#ev-night').addEventListener('click', () => { buzz(6); nightGift(); });
$('#ev-moon').addEventListener('click', () => { buzz(6); modal(T`<div class="evimg sq"><img src="assets/ev_moon.webp?v=190" alt=""></div><h2>Кровавая луна</h2><p>Раз в неделю, в субботу вечером, над собором встаёт кровавая луна: демоны сильнее, а награды — щедрее.</p><p>Событие скоро откроется. До следующей луны: <b>${fmtShort(moonNext() - Date.now())}</b></p><div class="mrow">${mClose}</div>`); });
$('#promo').addEventListener('click', () => {
  buzz(6); const nx = CIRCLES.find((c) => !circleOpen(c.id));
  if (!nx) return modal(T`<div class="evimg wide"><img src="assets/${NEXT_CIRCLE.promo}.webp?v=190" alt=""></div><h2>Круг ${NEXT_CIRCLE.roman} · ${NEXT_CIRCLE.name}</h2><p>За Кругом ${CIRCLES.at(-1).gen} пылает Круг ${NEXT_CIRCLE.gen}. Его демоны уже точат когти.</p><p class="small">Скоро — в следующих обновлениях.</p><div class="mrow">${mClose}</div>`);
  const pv = CIRCLES[CIRCLES.indexOf(nx) - 1], left = pv.demons.length - prog(pv), prince = pv.demons.at(-1);
  modal(T`<div class="evimg wide"><img src="assets/${nx.promo}.webp?v=190" alt=""></div><h2>Круг ${nx.roman} · ${nx.name}</h2><p>За Кругом ${pv.gen} ждёт ${nx.demons.at(-1).name}, ${nx.demons.at(-1).sub}, и его свита: ${nx.demons.slice(0, -1).map((d) => d.name).join(', ').replace(/, ([^,]*)$/, T` и $1`)}. Новые правила, сундуки на ступень лучше, больше душ и серы.</p><p class="small">${left > 1 ? T`Осталось победить ${left} ${plural(left, T`демона`, T`демонов`, T`демонов`)} Круга ${pv.gen}.` : T`Победи ${prince.gen} — и врата откроются.`}</p><div class="mrow">${mClose}</div>`);
});
// profile, news, menu
function profileModal() {
  const h = hunterLv();
  const rows = openCircles().map((c) => T`<div class="pf-cap">Круг ${c.roman} · ${c.name} — лучшие бои</div>` + c.demons.map((d, i) => { const open = i <= unlocked(c), won = i < prog(c), b = M.best && M.best[d.id]; return `<div class="pf-r${open ? '' : ' off'}"><span class="md${gilded(d.id) ? ' gild' : ''}" style="background-image:url(assets/${artId(d.id)}.webp)"></span><b>${d.name}</b>${open ? starsRow(M.stars[d.id] || 0) : `<span class="pf-l">${UI.lock}</span>`}<em class="num">${won && b ? `${b} ${plural(b, T`ход`, T`хода`, T`ходов`)}` : won ? T`повержен` : open ? T`не повержен` : '—'}</em></div>`; }).join('')).join('');
  modal(T`<div class="pf-head"><span class="pava"></span><span class="pf-crown">${ICO.crown}<b class="num">${h.L}</b></span></div><h2>Послушник</h2><p class="small">Уровень ${h.L} · здоровье в бою ${HUNTER.hp} HP</p><div class="pf-xp"><div class="xpbar"><i style="width:${(h.x / h.need * 100).toFixed(1)}%"></i></div><em class="num">${h.x} / ${h.need} опыта</em></div><div class="pf-stats"><span><b class="num">${M.wins}</b>${plural(M.wins, T`победа`, T`победы`, T`побед`)}</span><span><b class="num">${sumStars()}</b>${plural(sumStars(), T`звезда`, T`звезды`, T`звёзд`)}</span><span><b class="num">${pathLv()}</b>путь круга ${CC().roman}</span></div><div class="pf-best">${rows}</div><p class="small">Опыт даётся за каждый бой, за победу — больше. Каждый новый уровень: +2 к здоровью.</p><div class="mrow">${mClose}</div>`);
}
function newsModal() {
  M.news = NEWS_VER; save(); $('#l-newsdot').hidden = true;
  modal(T`<h2>Новое в логове</h2><ul class="news">${SRV_NEWS ? `<li><b>${esc(SRV_NEWS.title || T`Новости`)}.</b> ${esc(SRV_NEWS.text)}</li>` : ''}<li><b>Круг II · Жадность.</b> Плутус, Гаап, Аим и князь Маммон — четыре новых правила. Открывается после победы над Бельфегором. Сундуки на ступень лучше, свой путь круга.</li><li><b>Путь круга.</b> Каждая победа — шаг, каждые 10 шагов — новый уровень пути и награда.</li><li><b>Дар ночи.</b> Бесплатный сундук раз в 18 часов.</li><li><b>Испытания дня.</b> Три задания с наградами, а первая победа дня даёт ×2 души.</li><li><b>Колоды.</b> Пять ячеек колод и улучшение всех карт одной кнопкой.</li><li><b>Уровень.</b> Опыт за бои, +2 к здоровью за каждый уровень.</li></ul><div class="mrow">${mClose}</div>`);
}
function menuModal() {
  const vib = !(M.opt && M.opt.vib === false);
  modal(T`<h2>Меню</h2><div class="opts"><button class="opt" id="o-news"><span>Новое в логове${(M.news || 0) < NEWS_VER ? ' <i class="ndot"></i>' : ''}</span><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button class="opt" id="o-prof"><span>Профиль</span><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button class="opt" id="o-vib"><span>Вибрация</span><i class="sw${vib ? ' on' : ''}"></i></button><button class="opt" id="o-how"><span>Как играть</span><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button class="opt" id="o-lang"><span>${LANG === 'ru' ? 'Language · English' : T`Язык · Русский`}</span><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button class="opt" id="o-reset"><span>Сбросить прогресс</span><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div><div class="mrow">${mClose}</div>`);
  $('#o-lang').addEventListener('click', () => { try { localStorage.setItem('grim_lang', LANG === 'ru' ? 'en' : 'ru'); } catch {} location.reload(); });
  $('#o-vib').addEventListener('click', () => { M.opt = M.opt || {}; M.opt.vib = !vib; save(); buzz(15); menuModal(); });
  $('#o-how').addEventListener('click', howTo);
  $('#o-news').addEventListener('click', newsModal); $('#o-prof').addEventListener('click', profileModal);
  $('#o-reset').addEventListener('click', () => { modal(T`<h2>Сбросить прогресс?</h2><p>Карты, сундуки, звёзды, уровень и ресурсы пропадут. Отменить будет нельзя.</p><div class="mrow"><button class="gbtn danger" id="o-reset2"><span class="lbl sm">Сбросить всё</span></button>${mClose}</div>`); $('#o-reset2').addEventListener('click', async () => { M = fresh(); migrate(); M._ts = Date.now(); saveLocal(); if (cloudTok) { try { await api('/save', 'PUT', { save: M }); } catch {} } location.reload(); }); });
}
function howTo() {
  modal(T`<h2>Как играть</h2><ul class="mrules"><li>Задержи палец на кубиках — они поднимутся в руку. Поводи пальцем и отпусти — бросок. Или нажми «Бросить».</li><li>Тап по кубику — отложить его, он не перебрасывается. До 3 бросков за ход.</li><li>Карта играется, когда выпали её символы: первый тап — выбрать, второй — сыграть.</li><li>Каждый потраченный кубик зажигает свечу душ. ${MILL_MAX} свечей — удар ${MILL_DMG} сквозь щит.</li><li>За победу — души, сера, сундук, опыт и шаг по пути круга.</li></ul><div class="mrow"><button class="gbtn" id="o-tut"><span class="lbl sm">Обучение заново</span></button><button class="gbtn primary" data-a="resume"><span class="lbl sm">Понятно</span></button></div>`); const ot = $('#o-tut'); if (ot) ot.addEventListener('click', () => { M.tut = 0; save(); $('#modal').classList.remove('on'); toast(T`Обучение покажется в следующем бою`); });
}

// first-battle tutorial: short coach marks over the real screen, shown once (replay from «Как играть»)
const COACH = [
  ['#bowl', T`Задержи палец на кубиках — они поднимутся. Поводи пальцем и отпусти — это бросок. Или нажми «Бросить».`],
  ['#bowl', T`Тапни кубик — он ляжет на печать и не будет перебрасываться. Тапни ещё раз — вернётся в бросок.`],
  ['#fan', T`Когда символы карты собраны, она светится. Тапни её — поднимется, тапни ещё раз — удар.`],
  ['#gHp', T`Твоё здоровье. Мигающий край — сколько ударит демон в конце хода. Знак «?» рядом всё объяснит.`],
  ['#chalice', T`Каждый кубик в сыгранной карте зажигает свечу. 8 свечей — удар чаши сквозь любой щит.`],
  ['#b-end', T`Сыграл всё, что мог, — заверши ход. Демон ответит, и начнётся новый ход.`],
];
function coach(i = 0) {
  let ov = $('#coach'); if (!ov) { ov = document.createElement('div'); ov.id = 'coach'; ov.innerHTML = T`<i class="hole"></i><div class="cbub"><p></p><div class="crow"><button class="cskip">Пропустить</button><span class="cstep num"></span><button class="cnext">Дальше</button></div></div>`; document.body.appendChild(ov);
    ov.querySelector('.cskip').addEventListener('click', () => coachEnd()); ov.querySelector('.cnext').addEventListener('click', () => coach(+ov.dataset.i + 1)); }
  if (i >= COACH.length) return coachEnd();
  const [sel, text] = COACH[i], t = $(sel); if (!t) return coach(i + 1);
  const r = t.getBoundingClientRect(), pad = 6, hole = ov.querySelector('.hole'), bub = ov.querySelector('.cbub');
  ov.dataset.i = i; ov.classList.add('on');
  Object.assign(hole.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
  bub.querySelector('p').textContent = text; bub.querySelector('.cstep').textContent = `${i + 1} / ${COACH.length}`;
  bub.querySelector('.cnext').textContent = i === COACH.length - 1 ? T`Понятно` : T`Дальше`;
  const below = r.top + r.height / 2 < innerHeight / 2;
  bub.style.top = below ? Math.min(innerHeight - 170, r.bottom + 14) + 'px' : ''; bub.style.bottom = below ? '' : Math.min(innerHeight - 170, innerHeight - r.top + 14) + 'px';
}
function coachEnd() { const ov = $('#coach'); if (ov) ov.classList.remove('on'); M.tut = 1; save(); }
function lvUpModal() {
  const L = pendingLv; pendingLv = 0; if (!L) return;
  modal(T`<div class="lvup"><span class="lv-rays"></span>${ICO.crown}<b class="num">${L}</b></div><h2>Новый уровень!</h2><p>Ты достиг ${L}-го уровня.<br>Здоровье в бою: <b class="gold">${HUNTER.hp} HP</b> (+2).</p><div class="mrow"><button class="gbtn gold" data-a="resume"><span class="lbl">Отлично</span></button></div>`);
  buzz([20, 40, 60]); renderLair();
}
// daily trials
function dailyModal() {
  const q = daily(), nm = new Date(); nm.setHours(24, 0, 0, 0);
  const rows = DAILY.map((t, i) => { const done = q.t[i] >= t.need, got = q.c[i];
    return `<div class="dq${done ? ' done' : ''}${got ? ' got' : ''}"><div class="dq-t"><b>${t.name}</b><div class="pbar"><i style="width:${q.t[i] / t.need * 100}%"></i></div><em class="num">${q.t[i]}/${t.need}</em></div><span class="dq-r num">${rewHTML(t.rew)}</span>${got ? `<span class="dq-ok">${UI.check}</span>` : T`<button class="mini gold" data-dq="${i}"${done ? '' : ' disabled'}>Забрать</button>`}</div>`; }).join('');
  modal(T`<h2>Испытания дня</h2><p class="small">Первая победа дня — ×2 души${q.x2 ? T` (получено)` : ''}. Новые испытания через ${fmtShort(nm - Date.now()).replace(/ /g, '\u00a0')}.</p><div class="dqs">${rows}</div><div class="mrow">${mClose}</div>`);
  $('#mbox').querySelectorAll('[data-dq]').forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.dq; if (q.c[i] || q.t[i] < DAILY[i].need) return; q.c[i] = true; giveRew(DAILY[i].rew); toast(T`Испытание выполнено: +${rewText(DAILY[i].rew)}`); buzz([20, 40]); resBar(); renderBar(); dailyModal(); }));
}
$('#l-path').addEventListener('click', () => { buzz(6); pathModal(); });
$('#l-daily').addEventListener('click', () => { buzz(6); dailyModal(); });
$('#l-deck').addEventListener('click', () => { buzz(6); dTab = 'deck'; openCards(); });
$('#l-prof').addEventListener('click', profileModal); $('#l-profile').addEventListener('click', profileModal); $('#l-lvl').addEventListener('click', profileModal);
$('#l-news').addEventListener('click', newsModal); $('#l-menu').addEventListener('click', menuModal);
$('#l-plus').addEventListener('click', () => { buzz(5); openShop(); });
document.querySelectorAll('[data-shop]').forEach((b) => b.addEventListener('click', () => { buzz(5); openShop(); }));
// floating embers over the lair
const emb = (() => {
  const cv = $('#lairEmb'), ctx = cv.getContext('2d'); let P = [], raf = 0, W = 0, H = 0, last = 0;
  const spr = document.createElement('canvas'); spr.width = spr.height = 32; { const g = spr.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,236,190,1)'); r.addColorStop(0.25, 'rgba(255,160,60,.85)'); r.addColorStop(1, 'rgba(255,60,10,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); }
  const size = () => { const r = cv.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * k); cv.height = Math.round(H * k); ctx.setTransform(k, 0, 0, k, 0, 0); };
  const spawn = (init) => P.push({ x: Math.random() * W, y: init ? H * (0.3 + Math.random() * 0.7) : H * (0.75 + Math.random() * 0.3), vy: -(10 + Math.random() * 22), vx: (Math.random() - 0.5) * 6, s: 3 + Math.random() * 6, t: 0, max: 4 + Math.random() * 5, ph: Math.random() * 6.3 });
  function tick(t) {
    if (!$('#s-lair').classList.contains('on')) { raf = 0; return; }
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016); last = t;
    ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.t += dt; p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.t * 1.6 + p.ph) * 9) * dt;
      if (p.t > p.max || p.y < -10) { P.splice(i, 1); continue; }
      const a = Math.min(1, p.t / 0.8) * Math.min(1, (p.max - p.t) / 1.2) * (0.55 + 0.45 * Math.sin(p.t * 7 + p.ph));
      ctx.globalAlpha = Math.max(0, a) * 0.8; ctx.drawImage(spr, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
    }
    while (P.length < 34) spawn(false);
    raf = requestAnimationFrame(tick);
  }
  addEventListener('resize', () => { if (raf) size(); });
  return { start() { size(); if (!P.length) for (let i = 0; i < 30; i++) spawn(true); if (!raf) { last = 0; raf = requestAnimationFrame(tick); } } };
})();
function chestModal(i) {
  const c = M.chests[i]; if (!c) return;
  const C = CHESTS[c.t], ready = c.u && c.u <= Date.now(), going = c.u && !ready, j = canMerge(i), busy = unlocking();
  const od = C.odds.map((o, k) => o ? `<span class="odd ${RARS[k]}"><i></i>${RAR[RARS[k]]} ${String(o).replace('.', ',')}%</span>` : '').filter(Boolean).join('');
  let btns = '';
  if (ready) btns = T`<button class="gbtn primary gold" id="chOpen"><span class="lbl">Открыть</span></button>`;
  else {
    if (!going && !busy) btns += T`<button class="gbtn secondary" id="chTime"><span class="lbl sm">${UI.hourglass}Таймер · ${fmtLeft(C.min * 6e4)}</span></button>`;
    btns += T`<button class="gbtn primary gold" id="chKey"${M.keys < 1 ? ' disabled' : ''}><span class="lbl sm"><img class="li" src="assets/ic_key.webp?v=190" alt="">Ключ · ${M.keys} шт.</span></button>`;
    btns += T`<button class="gbtn secondary gold" id="chBrim"${M.brim < speedCost(c) ? ' disabled' : ''}><span class="lbl sm"><img class="li" src="assets/ic_brim.webp?v=190" alt="">Сера · ${speedCost(c)}</span></button>`;
    if (j >= 0) btns += T`<button class="gbtn secondary" id="chMerge"><span class="lbl sm">Перековать два → ${CHESTS[C.next].name}</span></button>`;
  }
  modal(T`<div class="chestbox cm"><img src="assets/${C.img}.webp?v=190" alt=""></div><h2>${C.name} сундук</h2>
    <div class="chest-meta"><span>${UI.cards}<b class="num">${C.cards}</b> ${plural(C.cards, T`карта`, T`карты`, T`карт`)}</span><span><img src="assets/ic_soul.webp?v=190" alt=""><b class="num">${C.souls[0]}–${C.souls[1]}</b> душ</span></div>
    <div class="odds">${od}</div>${C.sure ? T`<p class="sure">Гарантированно: ${RAR[C.sure].toLowerCase()} карта</p>` : ''}
    ${going ? T`<p>Откроется через <b>${fmtLeft(c.u - Date.now())}</b></p>` : (!ready && busy ? T`<p>Сейчас открывается другой сундук — дождись его или открой этот ключом.</p>` : '')}
    ${!ready && !going && C.next && j < 0 ? T`<p class="small">Получи второй такой же — сможешь перековать их в ${CHESTS[C.next].name.toLowerCase()}.</p>` : ''}
    <div class="mrow">${btns}<button class="gbtn secondary" id="chClose"><span class="lbl sm">Закрыть</span></button></div>`);
  const bind = (id, f) => { const b = document.getElementById(id); if (b) b.addEventListener('click', f); };
  bind('chClose', () => { closeModal(); renderChests(true); });
  bind('chTime', () => { c.u = Date.now() + C.min * 6e4; save(); toast(T`Сундук откроется через ${fmtLeft(C.min * 6e4)}`); closeModal(); renderChests(true); });
  const go = (how) => { const loot = openChest(i, how); if (!loot) return toast(T`Не хватает`); closeModal(); resBar(); renderChests(true); chestFx(loot); };
  bind('chOpen', () => go('timer')); bind('chKey', () => go('key')); bind('chBrim', () => go('brim'));
  bind('chMerge', () => { const k = canMerge(i); if (k < 0) return; M.chests[i] = { t: C.next, u: null }; M.chests[k] = null; save(); buzz([20, 40]); closeModal(); renderChests(true); toast(T`Перековка! Теперь это ${CHESTS[C.next].name.toLowerCase()} сундук`); });
}
// Chest opening: the chest falls in, the player taps it open, the lid flies off in a burst of light,
// then every reward rises out of the chest one by one (cards flip, rare ones flare in their colour), then the summary.
// where the lid meets the body on each chest picture (share of the height): the lid is cut there and swings open on its hinge
const MOUTH = { bone: 0.5, iron: 0.53, gold: 0.52, hell: 0.55, prince: 0.52 };
// chests that have a real 3D model (Blender -> GLB); the others still open as painted pictures
const CH3D = {};   // 13 Dec 2026: all chests open as painted 2D pictures again (one art style for the whole game)
const chest3dMod = () => import('./chest3d.js?v=158');
// demons that already have a live 3D model (Blender GLB with Idle/Attack/Hit/Death); the rest keep their picture
const BOSS3D = {};   // 2D art for every demon
const boss3dMod = () => import('./boss3d.js?v=159');
let b3d = null;
// load the models of the chests on the shelf (and the grade each can grow into) in the background
const preload3d = () => chest3dMod().then((m) => { const ts = new Set(); (M.chests || []).forEach((c) => { if (c) { ts.add(c.t); if (CHESTS[c.t].next) ts.add(CHESTS[c.t].next); } }); ts.forEach((t) => CH3D[t] && m.preloadChest(CH3D[t])); }).catch(() => {});
setTimeout(preload3d, 3000);
const RCOL = { common: '#d9c8a6', rare: '#5fb0ff', epic: '#c46bff', legend: '#ffc548' };
function opSparks(o) {
  const cv = document.createElement('canvas'); cv.className = 'op-fx'; o.appendChild(cv);
  const g = cv.getContext('2d'), P = []; let live = true, last = performance.now();
  const fit = () => { const d = Math.min(2, devicePixelRatio || 1); cv.width = o.clientWidth * d; cv.height = o.clientHeight * d; g.setTransform(d, 0, 0, d, 0, 0); };
  fit();
  const loop = (t) => {
    if (!live) return; const dt = Math.min(0.05, (t - last) / 1000); last = t;
    g.clearRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.life -= dt; if (p.life <= 0) { P.splice(i, 1); continue; }
      p.vy += p.g * dt; p.vx *= 1 - 1.4 * dt; p.vy *= 1 - 1.4 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const a = Math.min(1, p.life / p.max * 1.6), r = p.r * (0.5 + 0.5 * p.life / p.max);
      const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3); gr.addColorStop(0, p.c); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, r * 3, 0, 6.283); g.fill();
      g.fillStyle = '#fff8e0'; g.globalAlpha = a * 0.9; g.beginPath(); g.arc(p.x, p.y, r * 0.6, 0, 6.283); g.fill();
    }
    g.globalAlpha = 1; requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return {
    burst(x, y, n, c, sp = 420, up = 0, gv = 520) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = sp * (0.25 + Math.random()); P.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - up, g: gv, r: 1.5 + Math.random() * 2.6, c, life: 0.6 + Math.random() * 0.9, max: 1.5 }); } },
    rise(x, y, w, n, c) { for (let i = 0; i < n; i++) P.push({ x: x + (Math.random() - 0.5) * w, y, vx: (Math.random() - 0.5) * 40, vy: -120 - Math.random() * 260, g: -40, r: 1.2 + Math.random() * 2, c, life: 0.8 + Math.random() * 1.2, max: 2 }); },
    stop() { live = false; cv.remove(); },
  };
}
async function chestFx(loot) {
  const o = $('#opener');
  const steps = [{ kind: 'souls', n: loot.souls + loot.conv }];
  for (const [k, n] of Object.entries(loot.cards).sort((a, b) => RARS.indexOf(CARDS[a[0]].rar) - RARS.indexOf(CARDS[b[0]].rar))) steps.push({ kind: 'card', k, n });
  o.innerHTML = T`<div class="rays"></div><div class="op-flash"></div><button class="op-skip">Пропустить</button>
    <div class="ct" id="opT">${CHESTS[loot.from].name} сундук</div>
    <div class="op-stage"><div class="op-glow"></div><div class="op-beam"></div><div class="op-chest drop" id="opCh" style="--mouth:${MOUTH[loot.from]}"><img class="cl" src="assets/op_${loot.from}_c.webp?v=190" alt=""><img class="opn" src="assets/op_${loot.from}_o.webp?v=190" alt=""></div><div class="op-item" id="opIt"></div></div>
    <div class="op-left" id="opLeft"></div><div class="tap" id="opTap">Тап — открыть</div>`;
  o.className = 'opener on op2'; o.dataset.stage = 'drop';
  const fx = opSparks(o), ch = $('#opCh'), st = o.querySelector('.op-stage'), flash = o.querySelector('.op-flash');
  // a 3D chest when this chest has a model and stays the same chest through the taps (a chest that grows keeps the pictures)
  let c3 = null;
  if (CH3D[loot.from]) {
    try { c3 = await Promise.race([chest3dMod().then((m) => m.Chest3D.create(st, CH3D[loot.from])), wait(2500).then(() => null)]); } catch (e) { c3 = null; }
    if (c3) { ch.style.visibility = 'hidden'; c3.drop(); }
  }
  let skip = false, tapR = null;
  const tap = () => new Promise((r) => { tapR = r; });
  const onTap = (e) => { if (e.target.closest('.op-skip')) { skip = true; } if (tapR) { const r = tapR; tapR = null; r(); } };
  o.addEventListener('pointerup', onTap);
  const centre = () => { const a = st.getBoundingClientRect(), b = o.getBoundingClientRect(); return [a.left - b.left + a.width / 2, a.top - b.top + a.height * 0.55]; };
  const doFlash = (c, k = 1) => { flash.style.background = c; flash.style.setProperty('--k', k); flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); };
  const nap = (ms) => (skip ? Promise.resolve() : wait(ms));
  // 1 — the chest falls and lands with a thud
  await nap(520); if (!skip) { const [x, y] = centre(); fx.burst(x, y + 70, 26, 'rgba(200,160,110,.5)', 260, 60, 300); o.classList.add('thud'); buzz(25); }
  await nap(380); o.classList.remove('thud'); o.dataset.stage = 'wait';
  if (!skip) await tap();
  // 2 — taps shake it, a chest that grows in the shaking swaps with a flash
  o.dataset.stage = 'charge'; $('#opTap').textContent = '';
  for (let q = 1; q <= 3 && !skip; q++) {
    ch.classList.remove('drop', 'shk', 'up'); void ch.offsetWidth;
    if (loot.path[q] !== loot.path[q - 1]) {
      const t = loot.path[q]; doFlash('#fff3d0', 0.9);
      if (c3) { const old = c3; c3 = null; try { c3 = await Promise.race([chest3dMod().then((m) => m.Chest3D.create(st, CH3D[t])), wait(2500).then(() => null)]); } catch (e) { c3 = null; } old.dispose(); if (c3) c3.pop(); else ch.style.visibility = ''; }
      ch.querySelector('.cl').src = `assets/op_${t}_c.webp?v=190`; ch.querySelector('.opn').src = `assets/op_${t}_o.webp?v=190`; ch.style.setProperty('--mouth', MOUTH[t]);
      ch.classList.add('up'); $('#opT').textContent = T`${CHESTS[t].name} сундук!`; $('#opT').classList.remove('pop'); void $('#opT').offsetWidth; $('#opT').classList.add('pop');
      const [x, y] = centre(); fx.burst(x, y, 40, '#ffd47a', 480, 80); buzz([30, 30, 60]); await nap(700);
    } else { ch.classList.add('shk'); if (c3) c3.shake(); buzz(15); await nap(430); }
  }
  // 3 — the chest squats, bursts open, light pours out
  ch.classList.remove('shk', 'up', 'drop'); void ch.offsetWidth; ch.classList.add('pre'); buzz(12);
  if (c3) await c3.open(); else await nap(210);
  o.dataset.stage = 'open'; ch.classList.remove('pre'); ch.classList.add('open'); doFlash('#fff6dc', 1);
  { const [x, y] = centre(); fx.burst(x, y - 20, 90, '#ffcf6a', 620, 200); fx.rise(x, y, 120, 30, '#ffe3a0'); }
  buzz([30, 20, 80]); await nap(650);
  // 4 — rewards one by one
  const it = $('#opIt'), left = $('#opLeft');
  for (let s = 0; s < steps.length && !skip; s++) {
    const S = steps[s], rar = S.kind === 'card' ? CARDS[S.k].rar : 'soul', col = S.kind === 'card' ? RCOL[rar] : '#7ff0dc';
    left.textContent = steps.length - s - 1 ? T`Ещё ${steps.length - s - 1}` : T`Последняя награда`;
    o.style.setProperty('--rc', col); o.dataset.rar = rar;
    const big = rar === 'epic' || rar === 'legend';
    if (big) { o.dataset.stage = 'tense'; ch.classList.add('tense'); buzz([15, 40, 15, 40, 15]); await nap(rar === 'legend' ? 1100 : 750); ch.classList.remove('tense'); }
    it.className = 'op-item'; void it.offsetWidth;
    it.innerHTML = S.kind === 'souls'
      ? `<div class="op-res"><img src="assets/ic_soul.webp?v=190" alt=""></div><div class="op-cap"><b class="op-n" style="visibility:hidden">+0</b><span style="visibility:hidden">${plural(S.n, T`душа`, T`души`, T`душ`)}</span></div>`
      : `<div class="op-flip"><div class="op-back"></div><div class="op-front card r-${rar}">${cardHTML(S.k)}</div></div><div class="op-cap"><b class="op-n">×${S.n}</b><span class="op-rar r-${rar}">${RAR[rar]} · ${effTxt(S.k)}</span>${loot.fresh.includes(S.k) ? T`<em class="new">Новая</em>` : ''}</div>`;
    // keep the reward (and its count) clear of the thrown-back lid of the 3D chest: lift it, and if there is no room, shrink it
    it.style.top = ''; it.style.scale = '';
    if (c3) { const top = c3.openTopPx(); if (top != null) { const h = it.offsetHeight, room = top - 14, k = Math.max(0.6, Math.min(1, room / h)); it.style.transformOrigin = '50% 0'; it.style.scale = k < 1 ? String(k) : ''; it.style.top = Math.max(0, Math.min(room - h * k, st.clientHeight * 0.06)) + 'px'; } }
    o.dataset.stage = 'item'; it.classList.add('rise');
    const [x, y] = centre(); fx.rise(x, y, 70, 14, col);
    await nap(380);
    if (S.kind === 'card') { it.classList.add('flip'); await nap(260); doFlash(col, big ? 0.85 : 0.35); fx.burst(x, y - 90, big ? 80 : 28, col, big ? 560 : 360, 120); buzz(big ? [40, 30, 90] : 18); }
    else { fx.burst(x, y - 90, 30, col, 380, 120); buzz(18); }
    const nEl = it.querySelector('.op-n'), tot = S.n, pre = S.kind === 'souls' ? '+' : '×', t0 = performance.now(), dur = Math.min(900, 250 + tot * 25);
    // a card shows its final count from the first frame; souls count up only once the jar has risen clear of the lid
    if (S.kind === 'souls') it.querySelectorAll('.op-cap > *').forEach((e) => { e.style.visibility = ''; });
    if (S.kind === 'souls') await new Promise((r) => { const f = (t) => { const p = Math.max(0, Math.min(1, (t - t0) / dur)); nEl.textContent = pre + Math.round(tot * (1 - Math.pow(1 - p, 3))); if (p < 1 && !skip) requestAnimationFrame(f); else { nEl.textContent = pre + tot; r(); } }; requestAnimationFrame(f); });
    it.classList.add('done');
    if (!skip) { $('#opTap').textContent = T`Тап — дальше`; await tap(); $('#opTap').textContent = ''; it.classList.add('away'); await nap(220); }
  }
  // 5 — summary
  o.removeEventListener('pointerup', onTap); fx.stop(); if (c3) c3.dispose();
  const items = [T`<div class="it"><div class="res1"><img src="assets/ic_soul.webp?v=190" alt=""><span>душ</span></div><b class="num">+${loot.souls + loot.conv}</b>${loot.conv ? T`<span class="conv">из них ${loot.conv} — за лишние копии</span>` : ''}</div>`];
  for (const [k, n] of Object.entries(loot.cards).sort((a, b) => RARS.indexOf(CARDS[b[0]].rar) - RARS.indexOf(CARDS[a[0]].rar))) {
    items.push(`<div class="it" style="animation-delay:${items.length * 0.07}s"><div class="card r-${CARDS[k].rar}">${cardHTML(k)}${loot.fresh.includes(k) ? T`<span class="new">Новая</span>` : ''}</div><b class="num">×${n}</b><span class="lsub r-${CARDS[k].rar}"><i>${RAR[CARDS[k].rar]}</i>${effTxt(k)}</span>${loot.over && loot.over[k] ? T`<span class="conv">${loot.over[k] === n ? T`уже максимум` : T`${loot.over[k]} лишних`} → в души</span>` : ''}</div>`);
  }
  o.className = 'opener on'; delete o.dataset.stage; delete o.dataset.rar;
  o.innerHTML = T`<div class="rays"></div><div class="ct">${CHESTS[loot.t].name} сундук</div><div class="loot">${items.join('')}</div><div class="row"><button class="gbtn primary gold" id="opOk"><span class="lbl">Забрать</span></button>${CARD_ORDER.some(canUp) ? T`<button class="gbtn secondary" id="opCards"><span class="lbl sm">Улучшить карты</span></button>` : ''}</div>`;
  buzz([20, 40, 60]);
  $('#opOk').addEventListener('click', () => { o.classList.remove('on'); renderLair(); });
  const oc = $('#opCards'); if (oc) oc.addEventListener('click', () => { o.classList.remove('on'); openCards(); });
}
if (location.search.includes('qa')) window.__qa = { chestFx, openChest, get M() { return M; } };
$('#b-play').addEventListener('click', goFight);
document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', openLair));

/* ================= CARDS / DECKS ================= */
let dTab = 'deck';
function openCards() { renderCards(); show('s-cards'); $('#d-body').scrollTop = 0; }
const UPLBL = { dmg: T`урон`, block: T`щит`, next: T`к удару`, weaken: T`ослабление`, heal: T`лечение` };
const mainSym = (id) => Object.entries(CARDS[id].req).sort((a, b) => b[1] - a[1])[0][0];
function doUp(id) { M.souls -= COST[lv(id) - 1]; M.cards[id].n -= needN(id); M.cards[id].lv++; }
// one card of the deck / collection grid: value badge, type ribbon, art, name, level, copies bar
function dCard(id, mark) {
  const c = CARDS[id], m = cardMain(id), L = lv(id), have = owned(id), max = L >= MAX_LV, up = canUp(id);
  const need = max ? 0 : needN(id), n = have ? M.cards[id].n : 0, ind = mark && have && inDeck(id);
  const bar = !have ? T`<span class="dc-bar lock"><span class="tr"><em>${UI.lock}из сундука</em></span></span>`
    : max ? T`<span class="dc-bar max"><span class="ua">${ICO.up}</span><span class="tr"><em>МАКС.</em></span></span>`
    : `<span class="dc-bar${up ? ' up' : n >= need ? ' full' : ''}"><span class="ua">${ICO.up}</span><span class="tr"><i style="width:${Math.min(100, n / need * 100)}%"></i><em class="num">${n}/${need}</em></span></span>`;
  return `<button class="dc r-${c.rar}${up ? ' can' : ''}${have ? '' : ' locked'}${ind ? ' indeck' : ''}" data-card="${id}"><span class="card r-${c.rar}${up ? ' can' : ''}${ind ? ' indeck' : ''}">${cardFrame(id, m.v, m.cls, '', null)}</span>${bar}</button>`;
}
function renderCards() {
  resBar(); fixDeck();
  const nUp = CARD_ORDER.filter(canUp).length; $('#d-upn').textContent = nUp; $('#d-upn').hidden = !nUp;
  document.querySelectorAll('#s-cards .dtab').forEach((t) => t.classList.toggle('on', t.dataset.t === dTab));
  const body = $('#d-body'), d = curDeck();
  if (dTab === 'deck') {
    const need = Object.fromEntries(SYM.map((s) => [s, 0])); d.forEach((id) => Object.entries(CARDS[id].req).forEach(([s, n]) => (need[s] += n)));
    const orn = (r) => `<svg class="orn${r ? ' r' : ''}" viewBox="0 0 40 24"><path d="M2 12h20M24 12l7-6v12z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M33 12l4-4v8z"/><circle cx="6" cy="12" r="1.6"/></svg>`;
    body.innerHTML = T`<div class="d-slots"><button class="d-orn" data-slot="-1" aria-label="Предыдущая колода">${orn(false)}</button>${M.decks.map((x, i) => `<button class="dslot${i === M.dAct ? ' on' : ''}${x.length ? '' : ' empty'}" data-slot="${i}"><b class="num">${i + 1}</b></button>`).join('')}<button class="d-orn" data-slot="+1" aria-label="Следующая колода">${orn(true)}</button></div>
      <div class="d-grid">${Array.from({ length: DECK_MAX }, (_, i) => d[i] ? dCard(d[i]) : T`<button class="dc add" data-add><span class="dc-f"><span class="plus">${UI.plus}</span><span class="dc-nm">Добавь карту</span></span></button>`).join('')}</div>
      <div class="d-chips glass">${SYM.filter((s) => need[s]).map((s) => `<span class="dchip"><img src="assets/face_${s}.webp?v=190" alt=""><b class="num">×${need[s]}</b></span>`).join('') || T`<span class="dchip none">Колода пуста</span>`}<button class="upall" id="d-upall"${nUp ? '' : ' disabled'}>Улучшить</button></div>`;
  } else {
    const ownN = CARD_ORDER.filter(owned).length;
    body.innerHTML = T`<div class="d-cap">Карт в коллекции: <b class="num">${ownN}/${CARD_ORDER.length}</b> · колода ${M.dAct + 1}: <b class="num">${d.length}/${DECK_MAX}</b></div><div class="d-grid coll">${CARD_ORDER.map((id) => dCard(id, true)).join('')}</div><p class="d-note">Копии карт выпадают из сундуков. Набери копии и души — улучши карту.</p>`;
  }
  body.querySelectorAll('[data-slot]').forEach((b) => b.addEventListener('click', () => { const v = b.dataset.slot; M.dAct = v === '-1' ? (M.dAct + DECKS - 1) % DECKS : v === '+1' ? (M.dAct + 1) % DECKS : +v; save(); buzz(6); renderCards(); }));
  body.querySelectorAll('[data-card]').forEach((b) => b.addEventListener('click', () => { buzz(5); cardModal(b.dataset.card); }));
  body.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => { dTab = 'coll'; renderCards(); toast(T`Выбери карту и нажми «В колоду»`); }));
  const ua = $('#d-upall'); if (ua) ua.addEventListener('click', upAll);
  const h = hunterLv();
  $('#d-hunter').innerHTML = T`<span class="hav"><span class="pava"></span><span class="hcr">${ICO.crown}<b class="num">${h.L}</b></span></span><span class="ht"><b>Послушник</b><span class="xpbar big"><i style="width:${(h.x / h.need * 100).toFixed(1)}%"></i></span><em class="num">${h.x}/${h.need}</em></span>`;
}
document.querySelectorAll('#s-cards .dtab').forEach((t) => t.addEventListener('click', () => { if (dTab === t.dataset.t) return; dTab = t.dataset.t; buzz(5); renderCards(); $('#d-body').scrollTop = 0; }));
$('#d-hunter').addEventListener('click', profileModal);
function upAll() {
  const done = {}; let any = true;
  while (any) { any = false; for (const id of CARD_ORDER.filter(canUp).sort((a, b) => COST[lv(a) - 1] - COST[lv(b) - 1])) { if (!canUp(id)) continue; doUp(id); done[id] = lv(id); any = true; } }
  if (!Object.keys(done).length) return toast(T`Пока нечего улучшать: нужны копии карт и души`);
  save(); buzz([20, 40, 60]);
  toast(T`Улучшено: ` + Object.entries(done).map(([id, L]) => T`${CARDS[id].name} — ${L}-й ур.`).join(', '));
  renderCards();
}
function cardModal(id) {
  const c = CARDS[id], have = owned(id), L = lv(id), max = L >= MAX_LV, up = canUp(id);
  const fx = []; if (c.dmg) fx.push(T`урон <b>${st(id, 'dmg')}</b>`); const sub = cardSub(id); if (sub) fx.push(sub);
  let info = `<p class="cm-kind"><b class="rar ${c.rar}">${RAR[c.rar]}</b> · ${c.kind === 'strike' ? T`удар` : T`уловка`} · ${have ? T`${L}-й уровень` : T`ещё нет в коллекции`}</p><p>${fx.join(' · ')}</p>`;
  if (have && !max) info += T`<p class="small">Следующий уровень: ${Object.entries(c.up).map(([k, v]) => `${UPLBL[k]} +${v}`).join(', ')}. Нужно копий: <b class="num${M.cards[id].n < needN(id) ? ' lack' : ''}">${M.cards[id].n}/${needN(id)}</b>, души: <b class="num${M.souls < COST[L - 1] ? ' lack' : ''}">${COST[L - 1]}</b>.</p>${M.cards[id].n >= needN(id) && M.souls < COST[L - 1] ? T`<p class="small lack">Не хватает ${COST[L - 1] - M.souls} ${plural(COST[L - 1] - M.souls, T`души`, T`душ`, T`душ`)} — они даются за победы и из сундуков.</p>` : ''}`;
  else if (have) info += T`<p class="small">Карта улучшена до максимума.</p>`;
  else info += T`<p class="small">Выпадает из сундуков.</p>`;
  let btns = '';
  if (have && !max) btns += T`<button class="gbtn gold" id="cmUp"${up ? '' : ' disabled'}><span class="lbl sm">Улучшить · <img class="li" src="assets/ic_soul.webp?v=190" alt="">${COST[L - 1]}</span></button>`;
  if (have) btns += `<button class="gbtn secondary" id="cmDk"><span class="lbl sm">${inDeck(id) ? T`Убрать из колоды` : T`В колоду ${M.dAct + 1}`}</span></button>`;
  modal(`<div class="cm-card"><div class="card r-${c.rar}${have ? '' : ' locked'}">${cardHTML(id)}</div></div><h2>${c.name}</h2>${info}<div class="mrow">${btns}${mClose}</div>`);
  const u = $('#cmUp'); if (u) u.addEventListener('click', () => { if (!canUp(id)) return; doUp(id); save(); buzz([20, 40]); toast(T`${c.name}: ${lv(id)}-й уровень`); renderCards(); cardModal(id); });
  const k = $('#cmDk'); if (k) k.addEventListener('click', () => { if (toggleDeck(id)) { closeModal(); renderCards(); } });
}

/* ================= SHOP ================= */
function openShop() { renderShop(); show('s-shop'); }
function renderShop() {
  resBar();
  $('#sgrid').innerHTML = SHOP.map((o) => { const C = CHESTS[o.t]; return T`<button class="sitem plaque" data-t="${o.t}"><img class="big" src="assets/${C.img}.webp?v=190" alt=""><b>${C.name}</b><small>${C.cards} ${plural(C.cards, T`карта`, T`карты`, T`карт`)} · ${C.souls[0]}–${C.souls[1]} душ</small><span class="price num${M.brim < o.brim ? ' poor' : ''}"><img src="assets/ic_brim.webp?v=190" alt="">${o.brim}</span></button>`; }).join('');
  $('#sgrid').querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => {
    const o = SHOP.find((x) => x.t === b.dataset.t); if (M.brim < o.brim) return toast(T`Не хватает серы — она даётся за победы`);
    M.brim -= o.brim; M.chests[4] = { t: o.t, u: null }; const loot = openChest(4, 'paid'); M.chests.length = 4; save(); resBar(); renderShop(); chestFx(loot);
  }));
}

/* ================= DUELS ================= */
// Hunter against hunter. Both roll and pick cards at the same time; «Готово» sends the cards, the server resolves the round
// (shields, weakening, strikes, heals, the soul cup) when both are ready or the 35 s are up. The battle screen is reused:
// the opponent stands where a demon stands (D is a stand-in), cards are only marked as played until the round is resolved.
const LG = ['bronze', 'silver', 'gold', 'flame', 'prince'];
let DUEL = null, DU = null, duSearchT = 0, duSearchAt = 0;
const lgImg = (i) => `assets/lg_${LG[i] || 'bronze'}.webp?v=186`;
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, '0')}`;
async function openDuel() {
  show('s-duel'); resBar(); renderDuel();
  if (!cloudTok) return;
  try { const r = await api('/duel'); if (r.s === 200) { DU = r.j.me; renderDuel(); updDuelRail(); if (r.j.state && r.j.state.s === 'fight') resumeDuel(r.j.state); else if (r.j.state && r.j.state.s === 'search') duelSearchUI(true); } } catch {}
}
function updDuelRail() { if (!DU) return; const im = $('#l-lgimg'); if (im) im.src = lgImg(DU.league.i); const t = $('#l-trophy'); if (t) t.textContent = `${DU.rating} 🏆`; }
let duLoad = false;
async function loadDuelBadge() { if (DU || duLoad || !cloudTok) return; duLoad = true; try { const r = await api('/duel'); if (r.s === 200) { DU = r.j.me; updDuelRail(); } } catch {} duLoad = false; }
function renderDuel() {
  const el = $('#du-body');
  if (!TGI) { el.innerHTML = T`<div class="du-hero"><img class="du-lg" src="${lgImg(0)}" alt=""><b class="du-lgn">Дуэли</b></div><div class="fr-empty plaque"><p>Дуэли с другими охотниками работают в Telegram. Открой игру через бота.</p></div>`; return; }
  if (!DU) { el.innerHTML = T`<div class="du-hero"><img class="du-lg" src="${lgImg(0)}" alt=""><b class="du-lgn">Арена</b><small>Собираем охотников…</small></div>`; return; }
  const L = DU.league, nx = L.next, pct = nx ? (DU.rating - L.lo) / (nx - L.lo) * 100 : 100, games = DU.wins + DU.losses;
  el.innerHTML = T`<div class="du-hero"><div class="du-glow l${L.i}"></div><img class="du-lg" src="${lgImg(L.i)}" alt=""><b class="du-lgn">${trS(L.name)}</b>
      <div class="du-rt"><span class="cup">${ICO.crown || ''}</span><b class="num">${DU.rating}</b><span>кубков</span></div>
      <div class="du-bar"><i style="width:${Math.max(3, Math.min(100, pct)).toFixed(1)}%"></i></div><small>${nx ? T`до лиги «${trS(DU.leagues[L.i + 1].name)}» — <b class="num">${nx - DU.rating}</b>` : T`Высшая лига ада`}</small></div>
    <div class="du-stats"><span><b class="num">${DU.wins}</b><i>побед</i></span><span><b class="num">${DU.losses}</b><i>поражений</i></span><span><b class="num">${games ? Math.round(DU.wins / games * 100) : 0}%</b><i>винрейт</i></span></div>
    <div class="du-day plaque"><img src="assets/ch_gold.webp?v=190" alt=""><span><b>Сундук дуэлянта</b><small>${DU.dwins >= DU.chest ? T`Получен сегодня — завтра новый` : T`Победы сегодня: ${DU.dwins} из ${DU.chest}`}</small><span class="du-pips">${Array.from({ length: DU.chest }, (_, i) => `<i class="${i < DU.dwins ? 'on' : ''}"></i>`).join('')}</span></span></div>
    <button class="fbtn red du-find" id="du-find">Найти соперника</button>
    <button class="du-link" id="du-top">Лучшие охотники</button>
    <div class="du-how"><b>Как идёт дуэль</b><p>Оба охотника бросают кости и выбирают карты одновременно — 35 секунд на раунд. Потом карты вскрываются: сначала щиты, потом удары. «Клеймо» и Чаша душ бьют сквозь щит, уловки ослабляют удары соперника. У обоих здоровья в 2,5 раза больше обычного.</p></div>`;
}
function duelSearchUI(on, found) {
  const el = $('#du-search'); clearInterval(duSearchT);
  if (!on) { el.classList.remove('on'); el.innerHTML = ''; return; }
  el.classList.add('on');
  if (found) {
    const op = found.op, me = hunterLv();
    el.innerHTML = T`<div class="du-vs"><div class="vs-me"><span class="vs-pic"><img src="assets/hunter_novice.webp?v=190" alt=""></span><b>Ты</b><small>ур. ${me.L} · <span class="num">${DU ? DU.rating : 0}</span> 🏆</small></div><div class="vs-x">VS</div><div class="vs-op"><span class="vs-pic"><img src="assets/${op.foe}.webp?v=190" alt=""></span><b>${esc(op.name)}</b><small>ур. ${op.lvl} · <span class="num">${op.rating}</span> 🏆</small></div></div>`;
    buzz([20, 40, 20]); return;
  }
  duSearchAt = duSearchAt || Date.now();
  el.innerHTML = T`<div class="du-ring"><i></i><i></i><img src="${lgImg(DU ? DU.league.i : 0)}" alt=""></div><b class="du-st">Поиск соперника</b><small class="du-sub">Ищем охотника твоей лиги…</small><span class="du-time num" id="du-time">0:00</span><button class="fbtn du-cancel" id="du-cancel">Отмена</button>`;
  const tick = () => { const t = $('#du-time'); if (t) t.textContent = mmss(Math.floor((Date.now() - duSearchAt) / 1000)); };
  tick(); duSearchT = setInterval(tick, 500);
}
async function duelFind() {
  if (!cloudTok) return toast(T`Дуэли работают в Telegram`);
  const deck = deckIds().map((id) => ({ id, lv: M.cards[id] ? M.cards[id].lv : 1 }));
  if (!deck.length) return toast(T`Собери колоду`);
  buzz(10); duSearchAt = Date.now(); duelSearchUI(true);
  const r = await api('/duel/queue', 'POST', { deck, hp: HUNTER.hp, lvl: hunterLv().L }).catch(() => null);
  if (!r || r.s !== 200) { duelSearchUI(false); return toast(T`Не получилось — попробуй ещё раз`); }
  duelWait();
}
async function duelWait() {
  while ($('#du-search').classList.contains('on')) {
    await wait(1000);
    const r = await api('/duel/state').catch(() => null); if (!r || r.s !== 200) continue;
    if (r.j.s === 'fight') { duelSearchUI(true, r.j); await wait(2300); duelSearchUI(false); return startDuel(r.j); }
    if (r.j.s === 'idle') { duelSearchUI(false); return; }
  }
}
function startDuel(st) {
  duSearchAt = 0;
  DUEL = { round: st.round, left: st.left, op: st.op, me: st.me, sent: false, resolving: false, shown: 0 };
  D = { id: st.op.foe, name: st.op.name, gen: st.op.name, sub: T`Охотник`, hp: st.op.max, moves: [[{ t: 'atk', v: 0 }]], rule: T`Дуэль`, c: CIRCLES[0], duel: true,
    text: T`Оба охотника бросают кости и выбирают карты одновременно — 35 секунд на раунд. Нажми «Готово» (стрелка), когда выбрал карты. Потом карты вскрываются: сначала щиты, потом удары; «сквозь щит» и Чаша душ бьют мимо щита, уловки ослабляют удары соперника.`,
    tip: T`Смотри, сколько здоровья у соперника: иногда лучше щит, чем ещё один слабый удар.` };
  startBattle(); F.dhp = st.op.hp; F.php = st.me.hp; F.mill = st.me.mill || 0; renderAll();
  duelLoop();
}
function resumeDuel(st) { if (DUEL) return; startDuel(st); }
// in a duel a card is only put on the table: it acts when the round is resolved
function duelPlay(id) {
  F.hist.push(snap());
  const used = pickDice(id), m0 = F.mill, el = [...$('#fan').children].find((e) => e.dataset.id === id);
  F.mill += used.length; diceFx(used, m0, Math.max(0, Math.min(MILL_MAX, F.mill) - m0));
  used.forEach((d) => { d.used = true; bowl.spend(d.id); });
  if (el && fx) { const t = fx.hitPoint(); fx.flyCard(el, t.x, t.y + 60, 'gold', 260); }
  F.played.push(id); buzz([12, 20]); hoverCard = null; renderAll();
}
async function duelSend() {
  if (!DUEL || DUEL.sent) return;
  DUEL.sent = true; F.busy = true; renderButtons(); renderTop();
  const dice = F.dice.filter((d) => d.used && d.v).map((d) => d.v);
  await api('/duel/play', 'POST', { round: DUEL.round, cards: F.played.slice(), dice }).catch(() => null);
}
async function duelEnd() { if (F.over || !DUEL) return; buzz(10); duelSend(); }
async function duelLoop() {
  const d0 = DUEL;
  while (DUEL === d0 && !F.over) {
    await wait(900); if (DUEL !== d0) return;
    const r = await api('/duel/state').catch(() => null); if (!r || r.s !== 200 || DUEL !== d0) continue;
    const st = r.j; if (st.s === 'idle') { DUEL = null; return openDuel(); }
    DUEL.left = st.left; DUEL.op = { ...DUEL.op, ...st.op }; if (!DUEL.resolving) renderTop();
    if (!DUEL.sent && st.round === DUEL.round && st.left <= 1 && !DUEL.resolving) duelSend();
    const L = st.log.find((x) => x.round === DUEL.round);
    if (L && !DUEL.resolving) { DUEL.resolving = true; await duelResolve(L); if (DUEL !== d0) return; DUEL.resolving = false;
      if (st.s === 'over') return duelFinish(st);
      DUEL.round = st.round; DUEL.sent = false; DUEL.left = st.left; F.busy = false; newTurn(); }
    else if (st.s === 'over' && !DUEL.resolving && !L) return duelFinish(st);
  }
}
async function duelResolve(L) {
  const f = F; F.busy = true; renderButtons(); await fxIdle(); if (gone(f)) return;
  // what the opponent played
  const rev = $('#duRev') || Object.assign(document.createElement('div'), { id: 'duRev', className: 'du-rev' }); $('#s-battle').appendChild(rev);
  rev.innerHTML = `<b>${esc(D.name)}</b>${L.op.cards.length ? L.op.cards.map((c) => `<span class="rc r-${CARDS[c].rar}">${CARDS[c].name}</span>`).join('') : T`<span class="rc none">не сыграл ни одной карты</span>`}`;
  rev.classList.add('on'); buzz(15); await sleep(1500); rev.classList.remove('on'); if (gone(f)) return;
  if (L.me.block) { F.block = L.me.block; renderMe(); }
  if (L.me.heal) { healFx(L.me.heal); F.php += L.me.heal; renderMe(); await sleep(400); }
  if (L.op.heal) { const p = fx.hitPoint(); fx.num(p.x, p.y - 8, `+${L.op.heal}`, T`лечится`, 'n-block'); F.dhp += L.op.heal; renderTop(); await sleep(400); }
  if (L.op.block) { demonShieldFx(L.op.block, T`Щит соперника`); await sleep(500); }
  // my blows on him
  for (const h of L.op.taken) {
    const real = h.d - h.abs, hit = { real, abs: h.abs, dmg: h.d, skin: false };
    V.pend.push(hit); F.dhp -= real; demonImpact(h.card === 'soul' ? 'brand' : h.card, hit, h.card === 'soul' ? T`Чаша душ` : CARDS[h.card].name + (h.abs ? T` · щит −${h.abs}` : ''));
    await sleep(520); if (gone(f)) return;
  }
  await fxIdle(); if (gone(f)) return;
  // his blows on me
  F.atk = true;
  for (const h of L.me.taken) { const real = h.d - h.abs, before = Math.max(0, F.php); const s = demonStrike(real, h.abs, before); await sleep(240); F.php -= real; renderMe(); await s; await sleep(380); if (gone(f)) return; }
  if (L.me.cards.some((c) => CARDS[c].dmg)) F.fb = true;   // «Первая кровь» is spent with the first strike
  F.atk = false; F.php = L.me.hp; F.dhp = L.op.hp; F.mill = L.me.mill; F.block = 0; renderAll(); await sleep(300);
}
async function duelFinish(st) {
  const res = st.res || { won: st.winner === 0 ? false : false, draw: !st.winner, dr: 0, rating: DU ? DU.rating : 0, souls: 0, chest: null };
  F.over = true; F.busy = false; renderButtons(); DUEL = null;
  if (res.won && fx) { const p = fx.hitPoint(); fx.glow(p.x, p.y, 160, 'gold', 700); fx.shake(6, 420); $('#demonArt').classList.add('dead'); await sleep(900); }
  const cl = await api('/duel/claim', 'POST', {}).catch(() => null), got = cl && cl.s === 200 ? cl.j : { souls: 0, chest: null };
  M.souls += got.souls || 0; let chestTxt = '';
  if (got.chest) { const i = M.chests.findIndex((c) => !c); if (i >= 0 && i < 4) { M.chests[i] = { t: got.chest, u: null }; chestTxt = T`<p class="small">Сундук дуэлянта (${CHESTS[got.chest].name.toLowerCase()}) ждёт на алтаре.</p>`; } else { M.pendChest = got.chest; chestTxt = T`<p class="small">Сундук дуэлянта откроется сразу — алтарь занят.</p>`; } }
  save(); resBar();
  const lg = (() => { let i = 0; (DU ? DU.leagues : []).forEach((l, k) => { if (res.rating >= l.lo) i = k; }); return i; })();
  const title = res.draw ? T`Ничья` : res.won ? T`Победа!` : T`Поражение`;
  modal(T`<div class="du-res"><img class="du-lg sm" src="${lgImg(lg)}" alt=""><h2 class="${res.won ? '' : 'lose'}">${title}</h2><p>${res.won ? T`${esc(D.name)} повержен.` : res.draw ? T`Оба охотника устояли.` : T`${esc(D.name)} оказался сильнее.`}</p>
    <div class="du-dr ${res.dr >= 0 ? 'up' : 'down'}"><b class="num">${res.dr >= 0 ? '+' : ''}${res.dr}</b> кубков · всего <b class="num">${res.rating}</b></div>
    <div class="rew num">${got.souls ? `<img src="assets/ic_soul.webp?v=190" alt="">+${got.souls}` : ''}</div>${chestTxt}
    <div class="mrow"><button class="gbtn primary fight" data-a="duelagain"><span class="lbl">Ещё дуэль</span></button><button class="gbtn secondary" data-a="duelarena"><span class="lbl sm">В арену</span></button></div></div>`);
}
function duelTop() {
  const left = DUEL.sent ? T`ждём соперника` : mmss(DUEL.left || 0);
  $('#tline').innerHTML = T`<b>Раунд ${DUEL.round}</b><i>· ${left} · ${DUEL.op.ready ? T`соперник готов` : T`соперник думает…`}</i>`;
  $('#intent').innerHTML = ''; $('#nextint').textContent = '';
  const low = !DUEL.sent && DUEL.left <= 10; $('#tline').classList.toggle('hurry', low);
}
$('#du-body').addEventListener('click', async (e) => {
  if (e.target.closest('#du-find')) return duelFind();
  if (e.target.closest('#du-top')) {
    buzz(6); const r = await api('/duel/top').catch(() => null); if (!r || r.s !== 200) return toast(T`Не получилось загрузить`);
    const t = r.j.top;
    modal(T`<h2>Лучшие охотники</h2><div class="du-toplist">${t.length ? t.map((p, i) => `<div class="du-tr${i < 3 ? ' t' + (i + 1) : ''}"><span class="num pos">${i + 1}</span><img src="${lgImg(p.league)}" alt=""><b>${esc(p.name)}</b><span class="num">${p.rating}</span></div>`).join('') : T`<p class="small">Пока никто не дрался. Будь первым!</p>`}</div><div class="mrow">${mClose}</div>`);
  }
});
$('#du-search').addEventListener('click', async (e) => { if (e.target.closest('#du-cancel')) { buzz(6); duelSearchUI(false); duSearchAt = 0; await api('/duel/cancel', 'POST', {}).catch(() => {}); } });
$('#b-duel').addEventListener('click', () => { buzz(8); openDuel(); });

/* ================= BESTIARY ================= */
// every demon of every circle: met (open) ones show portrait, rule and your record; the rest stay dark until you reach them
let bxCircle = 0;
const moveLine = (m) => m.map((x) => x.t === 'atk' ? T`удар ${x.v}${x.n ? '×' + x.n : ''}` : x.t === 'shield' ? T`щит ${x.v}` : T`сон, щит ${x.v}`).join(' + ');
function beastState(c, i) { if (!circleOpen(c.id)) return 'far'; if (i < prog(c)) return 'won'; return i <= unlocked(c) ? 'met' : 'far'; }
function openBeast() { if (!bxCircle) bxCircle = M.cur; renderBeast(); show('s-beast'); }
function renderBeast() {
  const all = CIRCLES.flatMap((c) => c.demons.map((d, i) => beastState(c, i))), won = all.filter((s) => s === 'won').length;
  $('#bx-sum').innerHTML = T`Изгнано <b>${won}</b> из ${all.length}`;
  $('#bx-tabs').innerHTML = CIRCLES.map((c) => `<button class="bx-tab${c.id === bxCircle ? ' on' : ''}${circleOpen(c.id) ? '' : ' off'}" data-c="${c.id}"><span class="rn">${c.roman}</span><small>${c.name}</small>${circleOpen(c.id) ? '' : `<i class="bx-lock">${UI.lock}</i>`}</button>`).join('');
  const c = CIRCLES.find((x) => x.id === bxCircle) || CIRCLES[0];
  $('#bx-grid').innerHTML = T`<div class="bx-cap">Круг ${c.roman} · ${c.name}${circleOpen(c.id) ? '' : T` · закрыт`}</div>` + c.demons.map((d, i) => {
    const s = beastState(c, i), known = s !== 'far';
    return `<button class="bx-it ${s}${d.prince ? ' prince' : ''}" data-d="${d.id}"><span class="bx-win"><img src="assets/${artId(d.id)}.webp?v=182" alt="" loading="lazy"></span><img class="bx-fr" src="assets/frame_beast.webp?v=190" alt=""><b class="bx-nm">${known ? d.name : '???'}</b>${d.prince ? T`<span class="bx-crown">Князь</span>` : ''}<span class="bx-st">${s === 'won' ? starsRow(M.stars[d.id] || 0) : s === 'met' ? T`<em>не изгнан</em>` : `<em class="far">${UI.lock}<span>${circleOpen(c.id) ? T`Демон ${i + 1} из ${c.demons.length}` : T`Круг закрыт`}</span></em>`}</span></button>`;
  }).join('');
}
$('#bx-tabs').addEventListener('click', (e) => { const b = e.target.closest('.bx-tab'); if (!b) return; buzz(5); bxCircle = +b.dataset.c; renderBeast(); });
$('#bx-grid').addEventListener('click', (e) => {
  const b = e.target.closest('.bx-it'); if (!b) return; buzz(6);
  const d = DEMONS.find((x) => x.id === b.dataset.d), c = d.c, i = c.demons.indexOf(d), s = beastState(c, i);
  if (s === 'far') return modal(T`<div class="bx-page far"><div class="bx-pic"><img src="assets/${artId(d.id)}.webp?v=182" alt=""></div><h2>???</h2><p>Эта страница гримуара ещё пуста. ${circleOpen(c.id) ? T`Изгони демонов перед ним, чтобы узнать, кто ждёт дальше.` : T`Откроется, когда падёт князь Круга ${CIRCLES[CIRCLES.indexOf(c) - 1].roman}.`}</p><div class="mrow">${mClose}</div></div>`);
  const best = M.best && M.best[d.id];
  modal(T`<div class="bx-page"><div class="bx-pic"><img src="assets/${artId(d.id)}.webp?v=182" alt=""></div><div class="bx-ttl"><h2>${d.name}</h2><small>${d.sub} · Круг ${c.roman}</small></div>
    <div class="bx-rule"><b>${d.rule}</b><p>${d.text}</p></div>
    <div class="bx-stats"><span><i>Здоровье</i><b class="num">${d.hp}</b></span><span><i>Ходы по кругу</i><b>${d.moves.map((m, k) => `${k + 1}. ${moveLine(m)}`).join('<br>')}</b></span></div>
    <div class="bx-tip"><i>Совет охотника</i>${d.tip}</div>
    <div class="bx-rec">${s === 'won' ? T`${starsRow(M.stars[d.id] || 0)}<span>Лучший бой: <b class="num">${best || '—'}</b> ${best ? plural(best, T`ход`, T`хода`, T`ходов`) : ''} · на 3★ — за ${d.best} ${plural(d.best, T`ход`, T`хода`, T`ходов`)}</span>` : T`<span>Ещё не изгнан</span>`}</div>
    <div class="mrow">${s === 'met' || s === 'won' ? T`<button class="gbtn primary fight" id="bx-go"><span class="lbl">В бой</span></button>` : ''}${mClose}</div></div>`);
  const go = $('#bx-go'); if (go) go.addEventListener('click', () => { closeModal(); M.cur = c.id; selIdx = i; save(); openLair(); });
});

/* ================= FRIENDS ================= */
let FR = null, frTab = 'list';
async function openFriends() { show('s-friends'); resBar(); renderFriends(); if (!cloudTok) return; try { const r = await api('/friends'); if (r.s === 200) { FR = r.j; renderFriends(); } } catch {} }
function frLink() { const me = FR && FR.me; return FR && FR.bot && me ? `https://t.me/${FR.bot}?start=r${me.id}` : ''; }
function renderFriends() {
  const el = $('#fr-body');
  if (!TGI) {
    el.innerHTML = T`<div class="fr-hero"><h2>Братство охотников</h2><p>Друзья, подарки и рейтинг работают в Telegram. Открой игру через бота — и зови друзей в охоту на демонов.</p>${BOT_NAME ? T`<a class="fbtn red fr-inv" href="https://t.me/${BOT_NAME}" target="_blank" rel="noopener">Открыть в Telegram</a>` : ''}</div>`;
    return;
  }
  if (!FR) { el.innerHTML = T`<div class="fr-empty plaque"><p>Собираем братство…</p></div>`; return; }
  const pend = FR.gifts.length * FR.giftSouls + FR.rewards.reduce((a, r) => a + r.souls, 0), pb = FR.rewards.reduce((a, r) => a + r.brim, 0);
  const lv = (p) => hunterLv(p.xp).L;
  const row = (p, me) => T`<div class="fr-row${me ? ' me' : ''}"><span class="fr-ava">${esc((p.name || '?').trim()[0] || '?')}<i class="num">${lv(p)}</i></span><span class="fr-who"><b>${esc(p.name)}${me ? T` · ты` : ''}</b><small>${starsRow(1, 1)}<span class="num">${p.stars}</span> · изгнано ${p.beaten} · побед ${p.wins}</small></span>${me ? '' : p.sent ? T`<span class="fr-sent">Подарок отправлен</span>` : `<button class="fr-gift" data-to="${p.id}"><img src="assets/ic_soul.webp?v=190" alt="">+${FR.giftSouls}</button>`}</div>`;
  const list = FR.friends.slice().sort((a, b) => b.stars - a.stars || b.wins - a.wins);
  const rank = [FR.me, ...FR.friends].sort((a, b) => b.stars - a.stars || b.wins - a.wins);
  el.innerHTML = T`<div class="fr-hero"><h2>Братство охотников</h2><p>Зови друзей в охоту на демонов: за каждого, кто придёт по твоей ссылке, — <b class="num">${FR.ref.inviter[0]}</b> душ и <b class="num">${FR.ref.inviter[1]}</b> серы, а другу — <b class="num">${FR.ref.invitee[0]}</b> душ на старт.</p><button class="fbtn red fr-inv" id="fr-inv">Пригласить друга</button></div>`
    + (pend || pb ? T`<div class="fr-claim plaque"><span><b>Подарки братства</b><small>${[FR.gifts.length ? T`${FR.gifts.length} ${plural(FR.gifts.length, T`подарок`, T`подарка`, T`подарков`)} от друзей` : '', ...FR.rewards.map((r) => trS(r.note))].filter(Boolean).map(esc).join(' · ')}</small></span><button class="fbtn gold fr-cl" id="fr-claim"><img src="assets/ic_soul.webp?v=190" alt="">+${pend}${pb ? ` · <img src="assets/ic_brim.webp?v=190" alt="">+${pb}` : ''}</button></div>` : '')
    + T`<div class="fr-tabs"><button class="${frTab === 'list' ? 'on' : ''}" data-ft="list">Друзья <i class="num">${FR.friends.length}</i></button><button class="${frTab === 'rank' ? 'on' : ''}" data-ft="rank">Рейтинг</button></div>`
    + `<div class="fr-list">${frTab === 'list' ? (list.length ? list.map((p) => row(p)).join('') + T`<p class="fr-note">Каждый день можно подарить каждому другу ${FR.giftSouls} душ.</p>` : T`<div class="fr-none"><p>Пока никого. Пригласи друга — вместе демонов изгонять веселее.</p></div>`)
      : rankHTML()}</div>`;
}
// «Рейтинг»: the top 100 hunters by stars — a podium for places 1–3, full-width rows below, your own place pinned at the end
let TOPL = null, topBusy = false;
function rankHTML() {
  if (!TOPL) { if (!topBusy) { topBusy = true; api('/friends/top').then((r) => { topBusy = false; if (r.s === 200) { TOPL = r.j; renderFriends(); } }).catch(() => (topBusy = false)); } return T`<div class="fr-none"><p>Собираем рейтинг…</p></div>`; }
  const t = TOPL.top, meId = TOPL.me.id, ava = (p) => esc((p.name || '?').trim()[0] || '?');
  const pod = (p, place) => p ? `<div class="pd pd${place}${p.id === meId ? ' me' : ''}">${place === 1 ? `<span class="pd-crown">${ICO.crown || ''}</span>` : ''}<span class="pd-ava">${ava(p)}<i class="num">${hunterLv(p.xp).L}</i></span><b class="pd-nm">${esc(p.name)}</b><span class="pd-st">${starsRow(1, 1)}<b class="num">${p.stars}</b></span><span class="pd-base"><b class="num">${place}</b></span></div>` : `<div class="pd pd${place} empty"><span class="pd-base"><b class="num">${place}</b></span></div>`;
  const line = (p, pos) => `<div class="tr-row${p.id === meId ? ' me' : ''}"><span class="num tr-pos">${pos}</span><span class="fr-ava sm">${ava(p)}<i class="num">${hunterLv(p.xp).L}</i></span><span class="fr-who"><b>${esc(p.name)}${p.id === meId ? T` · ты` : ''}</b><small>${T`изгнано ${p.beaten} · побед ${p.wins}`}</small></span><span class="tr-st">${starsRow(1, 1)}<b class="num">${p.stars}</b></span></div>`;
  const rest = t.slice(3).map((p, i) => line(p, i + 4)).join('');
  const mine = TOPL.pos && TOPL.pos <= 100 ? '' : `<div class="tr-mine"><span class="tr-cap">${T`Твоё место`}</span>${line(TOPL.me, TOPL.pos || '—')}</div>`;
  return `${mine}<div class="podium">${pod(t[1], 2)}${pod(t[0], 1)}${pod(t[2], 3)}</div><div class="tr-cap">${T`Топ-100 охотников по звёздам`}</div>${rest}`;
}
$('#fr-body').addEventListener('click', async (e) => {
  const t = e.target.closest('[data-ft]'); if (t) { buzz(5); frTab = t.dataset.ft; if (frTab === 'rank') TOPL = null; return renderFriends(); }
  if (e.target.closest('#fr-inv')) {
    buzz(8); const link = frLink(); if (!link) return toast(T`Ссылка ещё готовится — попробуй через минуту`);
    const text = T`Сыграем в кости с демонами ада? Заходи в Grimroll по моей ссылке — получишь души на старт 🎲🔥`;
    const url = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
    try { Telegram.WebApp.openTelegramLink(url); } catch { window.open(url, '_blank'); }
    return;
  }
  const gb = e.target.closest('.fr-gift');
  if (gb) { buzz(8); gb.disabled = true; const r = await api('/friends/gift', 'POST', { to: +gb.dataset.to }).catch(() => null); if (r && r.s === 200) { const f = FR.friends.find((x) => x.id === +gb.dataset.to); if (f) f.sent = true; toast(T`Подарок отправлен`); renderFriends(); } else { gb.disabled = false; toast(T`Не получилось — попробуй ещё раз`); } return; }
  if (e.target.closest('#fr-claim')) {
    buzz([15, 30]); const r = await api('/friends/claim', 'POST', {}).catch(() => null); if (!r || r.s !== 200) return toast(T`Не получилось — попробуй ещё раз`);
    M.souls += r.j.souls || 0; M.brim += r.j.brim || 0; save(); resBar(); FR.gifts = []; FR.rewards = []; toast(T`Получено: +${r.j.souls} душ${r.j.brim ? T` и +${r.j.brim} серы` : ''}`); renderFriends();
  }
});

/* ================= PREP ================= */
// the deck row scrolls sideways: arrows and stronger edge fades show there is more
function deckEdges() {
  const el = $('#p-set'); if (!el) return; const l = el.scrollLeft > 4, r = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
  el.parentElement.classList.toggle('can-l', l); el.parentElement.classList.toggle('can-r', r);
}
$('#p-set').addEventListener('scroll', deckEdges, { passive: true }); addEventListener('resize', deckEdges);
$('#p-morer').addEventListener('click', () => { const el = $('#p-set'); el.scrollBy({ left: el.clientWidth * 0.6, behavior: 'smooth' }); });
$('#p-morel').addEventListener('click', () => { const el = $('#p-set'); el.scrollBy({ left: -el.clientWidth * 0.6, behavior: 'smooth' }); });
function openPrep(d) {
  D = d;
  $('#p-stage').textContent = T`Круг ${d.c.roman} · ${d.prince ? T`Князь` : T`Демон ` + (d.c.demons.indexOf(d) + 1) + '/' + d.c.demons.length}`;
  $("#p-art").src = `assets/${artId(d.id)}2.webp?v=4`; $('#p-art').classList.toggle('gild', gilded(d.id)); $('#p-name').textContent = d.name; $('#p-sub').textContent = d.sub;
  $('#p-rname').textContent = d.rule; $('#p-rtext').textContent = d.text; $('#p-tip').textContent = T`Совет: ` + d.tip;
  $('#p-hp').innerHTML = `${UI.heart}<b>${d.hp}</b> HP`;
  const mx = Math.max(...d.moves.flat().filter((x) => x.t === 'atk').map((x) => x.v * (x.n || 1)));
  $('#p-atk').innerHTML = T`${UI.claw}Удар до <b>${mx}</b>`;
  const s = M.stars[d.id] || 0; $('#p-stars').innerHTML = starsRow(s);
  $('#p-hhp').textContent = T`${HUNTER.hp} HP · «Первая кровь»: +${FIRST_BLOOD} к первому удару боя`;
  renderPrepDeck();
  show('s-prep');
}
function renderPrepDeck() {
  fixDeck();
  $('#p-dlbl').innerHTML = T`Колода ${M.dAct + 1} · <b class="num">${curDeck().length}/${DECK_MAX}</b> <span>тап по карте — взять или убрать</span>`;
  const sl = $('#p-set').scrollLeft, ord = [...CARD_ORDER.filter(inDeck), ...CARD_ORDER.filter((id) => owned(id) && !inDeck(id))];
  $('#p-set').innerHTML = ord.map((id) => `<div class="card r-${CARDS[id].rar}${inDeck(id) ? ' indeck' : ' out'}" data-d="${id}">${cardHTML(id, { sub: '' })}</div>`).join(''); requestAnimationFrame(deckEdges);
  $('#p-set').querySelectorAll('[data-d]').forEach((el) => el.addEventListener('click', () => { if (toggleDeck(el.dataset.d, true)) renderPrepDeck(); }));
  $('#p-set').scrollLeft = sl;
}
$('#p-back').addEventListener('click', openLair);
$('#p-start').addEventListener('click', () => { fixDeck(); if (!curDeck().length) return toast(T`Колода пуста — добавь в неё карты`); buzz(10); startBattle(); });

/* ================= BATTLE ================= */
let F = null, hoverCard = null, bowl = null;
const maxRolls = () => (D.id === 'belphegor' || (D.id === 'agares' && F.turn % 3 === 0)) ? 2 : 3;
const invisible = () => D.id === 'baal' && F.turn % 2 === 0;
// circle II rules (numbers on the demon): Plutus' toll per extra roll, Gaap's chained die, Aim's fire per unused die, Mammon's gold skin and theft
const chainTurn = () => !!D.chainEvery && F.turn % D.chainEvery === 0;
const tollDue = () => !!D.toll && F.rolled;   // the next roll is not the first of the turn
const unusedN = () => F.dice.filter((d) => !d.used).length;
const stealNow = () => !!D.steal && F.turn % D.stealEvery === 0 && F.dhp >= D.hp * D.stealStop;
const moveOf = (k) => D.moves[k % D.moves.length];
const deckIds = () => { fixDeck(); return CARD_ORDER.filter(inDeck); };
function counts() { const c = Object.fromEntries(SYM.map((s) => [s, 0])); F.dice.forEach((d) => { if (!d.used && !d.ch && d.v) c[d.v]++; }); return c; }
function canPlay(id) { if (!F.rolled || F.over || F.busy || F.played.includes(id)) return false; const c = counts(); return Object.entries(CARDS[id].req).every(([s, n]) => c[s] >= n); }
function strikeDmg(id) { let d = st(id, 'dmg') + F.next + (F.fb ? 0 : FIRST_BLOOD); if (invisible()) d = Math.round(d * 0.5); return d; }
function pickDice(id) { const req = { ...CARDS[id].req }, out = []; const order = [...F.dice].filter((d) => !d.used && !d.ch && d.v).sort((a, b) => b.kept - a.kept); for (const d of order) if (req[d.v] > 0) { req[d.v]--; out.push(d); } return out; }
function chance(id) {
  if (F.played.includes(id)) return 0;
  if (canPlay(id)) return 100;
  if (F.played.length || F.rollsLeft <= 0) return 0;
  const need = Object.entries(CARDS[id].req), dv = F.dice.filter((d) => !d.ch), n = dv.length, T = 300; let ok = 0;
  for (let t = 0; t < T; t++) {
    const v = dv.map((d) => (F.rolled ? d.v : FACES[rnd(6)]));
    let r = F.rolled ? F.rollsLeft : F.rollsLeft - 1;
    for (;;) {
      const keep = new Array(n).fill(false); let done = true;
      for (const [s, cnt] of need) { let c = 0; for (let i = 0; i < n && c < cnt; i++) if (!keep[i] && v[i] === s) { keep[i] = true; c++; } if (c < cnt) done = false; }
      if (done) { ok++; break; }
      if (r-- <= 0) break;
      for (let i = 0; i < n; i++) if (!keep[i]) v[i] = FACES[rnd(6)];
    }
  }
  return Math.round(ok / T * 100);
}
const ICON = {
  atk: '<svg viewBox="0 0 24 24" fill="#ff7a66"><path d="M5 3l3 9-3 9 4-3 3-6-3-6zM11 3l3 9-3 9 4-3 3-6-3-6z" opacity=".9"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="#8FD3FF"><path d="M12 2l8 3v6c0 5.5-3.8 9.6-8 11-4.2-1.4-8-5.5-8-11V5z"/></svg>',
  fire: '<svg viewBox="0 0 24 24" fill="#ff9b4a"><path d="M12 2c1 4 5 6 5 11a5 5 0 01-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z"/></svg>',
  unknown: '<svg viewBox="0 0 24 24" fill="none" stroke="#BFAE8C" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .4c0 1.8-2.5 2.1-2.5 3.8M12 17h.01"/></svg>',
};
// Circle III: Berith's rage grows every turn; Satan below half health strikes ×(1+wrath)
const rageNow = () => (D.rage ? D.rage * (F.turn - 1) : 0);
const enraged = () => !!D.wrath && F.dhp < D.hp * D.wrathAt;
const atkVal = (x) => Math.max(0, Math.round((x.v + rageNow() + (D.jealous ? D.jealous * F.played.length : 0)) * (enraged() ? 1 + D.wrath : 1)) - F.dweak);
const moveText = (m) => m.map((x) => x.t === 'atk' ? T`Удар ${atkVal(x)}${x.n ? '×' + x.n : ''}` : x.t === 'shield' ? T`Щит ${x.v}` : T`Сон, щит ${x.v}`).join(' + ');
function incoming() { if (DUEL) return 0; let t = 0; moveOf(F.mi).forEach((x) => { if (x.t === 'atk') t += atkVal(x) * (x.n || 1); }); return t; }
function renderTop() {
  const dhp = shownDhp(); $('#d-name').textContent = D.name; $('#d-hpn').textContent = `${dhp} / ${D.hp}`;
  const seg = $('#dseg'), N = Math.ceil(D.hp / 10);
  if (seg.children.length !== N) seg.innerHTML = '<i></i>'.repeat(N);
  [...seg.children].forEach((el, i) => { const lo = i * 10, hi = Math.min(D.hp, lo + 10), v = Math.max(0, Math.min(hi, dhp) - lo), p = v / (hi - lo) * 100; el.className = v <= 0 ? 'off' : p < 100 ? 'part' : ''; el.style.setProperty('--p', p + '%'); });
  const m = moveOf(F.mi);
  $('#intent').innerHTML = invisible() ? T`<div class="it">${ICON.unknown}<small>невидим</small></div>` : m.map((x) => x.t === 'atk' ? T`<div class="it atk">${ICON.atk}<b>${atkVal(x)}${x.n ? '×' + x.n : ''}</b><small>удар</small></div>` : `<div class="it def">${ICON.shield}<b>${x.v}</b><small>${x.t === 'sleep' ? T`сон` : T`щит`}</small></div>`).join('');
  $('#tline').innerHTML = invisible() ? T`${ICON.unknown}<b>Невидим</b><i>· удары по нему ×0,5</i>` : T`${m.some((x) => x.t === 'atk') ? ICON.atk : ICON.shield}<b>${moveText(m)}</b><i>· далее ${moveText(moveOf(F.mi + 1)).toLowerCase()}</i>`;
  $('#nextint').textContent = T`далее: ` + moveText(moveOf(F.mi + 1)).toLowerCase();
  $('#dstat').innerHTML = (F.dsh ? `<span>${ICON.shield}${F.dsh}</span>` : '') + (F.dweak ? T`<span class="w">−${F.dweak} к удару</span>` : '');
  if (DUEL) duelTop();
  const rt = ruleChip(); $('#ruletxt').textContent = rt; $('#rule').classList.toggle('on', !!rt);
  $('#demonArt').classList.toggle('ghost', invisible());
}
// the short rule reminder next to the demon's intent (empty — hidden)
function ruleChip() {
  if (DUEL) return '';
  if (invisible()) return T`урон ×0,5`;
  if ((D.id === 'agares' && F.turn % 3 === 0) || D.id === 'belphegor') return T`2 броска`;
  if (D.id === 'amon') return F.burn ? T`горишь ${F.burn}` : '';
  if (D.toll) return T`бросок −${D.toll} HP`;
  if (D.chainEvery) return chainTurn() ? T`кубик в оковах` : '';
  if (D.unusedDmg) return T`−${D.unusedDmg} за кубик`;
  if (D.skin) return stealNow() ? T`кража душ` : T`кожа ${D.skin}`;
  if (D.rage) return F.turn > 1 ? T`ярость +${rageNow()}` : T`ярость растёт`;
  if (D.fort) return T`крепость ${D.fort}`;
  if (D.thorns) return T`удар −${D.thorns} HP`;
  if (D.wrath) return enraged() ? T`в гневе ×1,5` : T`гнев ниже ½`;
  if (D.regen) return F.turn % D.regenEvery === 0 ? T`прилив +${D.regen}` : '';
  if (D.blockMul) return T`щит ×0,5`;
  if (D.jealous) return T`карта = удар +${D.jealous}`;
  if (D.hide) return T`чешуя −${D.hide}`;
  return '';
}
function renderMe() {
  $('#php').textContent = Math.max(0, F.php);
  $('#hpLiq').style.setProperty('--p', Math.max(0, F.php) / F.hpMax * 100 + '%'); $('#gHp').classList.toggle('low', F.php <= F.hpMax * 0.3);
  const after = Math.max(0, F.php - Math.max(0, incoming() - F.block) - (D.unusedDmg && F.rolled ? unusedN() * D.unusedDmg : 0));
  $('#pphp').textContent = ''; $('#hpLiq').style.setProperty('--a', (after < F.php && !F.over && !F.atk ? after : Math.max(0, F.php)) / F.hpMax * 100 + '%');
  $('#pblock').innerHTML = F.block ? `${ICON.shield}${F.block}` : '';
  $('#pns').innerHTML = F.next ? `${ICON.atk}+${F.next}` : '';
  $('#pburn').innerHTML = F.burn ? `${ICON.fire}${F.burn}` : '';
  renderCandles();
  $('#phpmax').textContent = ' / ' + F.hpMax;
  $('#vign').classList.toggle('low', F.php > 0 && F.php < F.hpMax * 0.25);
}
function renderDice() {
  // the selected card lights up the dice it would use, even before it is complete — so you can see what to keep
  const need = hoverCard && F.rolled && !F.played.includes(hoverCard) ? pickDice(hoverCard).map((d) => d.id) : [];
  bowl && bowl.setGlow(need);
  const first = (M.wins || 0) === 0 && F.turn <= 2;
  $('#thint').textContent = !first || F.busy ? '' : !F.rolled ? T`Задержи палец на кубиках и отпусти` : F.played.length ? '' : F.rollsLeft > 0 ? T`Тап по кубику — отложить` : '';
}
function cardFace(id, have) {
  const c = CARDS[id], m = cardMain(id), played = F.played.includes(id), can = canPlay(id);
  const req = []; const used = { ...have }; Object.entries(c.req).forEach(([s, n]) => { for (let i = 0; i < n; i++) req.push(glyph(s, (have[s] || 0) > i)); });
  // what the card really does against this demon: Leviathan's scales, Focalor's storm
  const val = c.dmg ? Math.max(0, strikeDmg(id) - (D.hide && !c.pierce ? D.hide : 0)) : c.block && D.blockMul ? Math.round(st(id, 'block') * D.blockMul) : m.v;
  const ch = played ? 0 : chance(id);
  const sub = played ? T`сыграна` : can ? (cardSub(id) || (c.dmg ? T`урон ${val}` : '')) : F.rolled || F.rollsLeft ? (ch ? T`шанс ${ch}%` : T`не собрать`) : (cardSub(id) || '');
  return cardFrame(id, val, c.dmg ? '' : m.cls, sub, have);
}
// long one-word names may break inside the narrow uncovered strip of a fanned card (a hyphen shows only when it breaks)
const SHY = { 'Кровопуск': T`Крово­пуск`, 'Затмение': T`Затме­ние`, 'Святыня': T`Свя­тыня`, 'Вихрь клинков': T`Вихрь клин­ков`, 'Стена печатей': T`Стена печа­тей` };
let handFocus = -1, handTimer = 0;
// Hall layout: the hall picture is scaled to the screen width; the shared altar is placed so that its foot ends just above the cards.
// Everything on the altar (dice canvas, buttons, kept-dice sockets) is positioned in hall-picture coordinates.
const HALL = { w: 864, h: 1536, altarTop: 806, altarFoot: 1385, uiTop: 1098, rim: [1026, 1084], band: [760, 1050] };
function layoutHall() {
  const scr = $('#s-battle'), W = scr.clientWidth, H = scr.clientHeight; if (!W || !H) return;
  const s = W / HALL.w, cwMax = H <= 700 ? Math.min(W * 0.27, 106) : Math.min(W * 0.32, 132);
  // the altar stands just high enough that a picked-up card (×1.1, see layoutHand) ends under the roll buttons, not over them
  const cardsH = Math.max(128, cwMax / 0.75 * 1.1 + cwMax * 0.04 + 18 - 101 * s), t = H - cardsH - HALL.altarFoot * s;
  const cov = scr.querySelector('.cover');
  cov.style.backgroundImage = `url(assets/hall_${artId(D.id)}.webp?v=3)`; cov.style.setProperty('--ht', Math.max(0, t) + 'px'); cov.style.backgroundSize = `${W}px ${HALL.h * s}px`; cov.style.backgroundPosition = `0 ${t}px`;
  const fl = $('#floor'); fl.style.top = (t + (HALL.altarFoot - 60) * s) + 'px';
  const af = $('#altarFront'); af.style.top = (t + HALL.altarTop * s) + 'px'; af.style.width = W + 'px';
  const bw = scr.querySelector('.bowlwrap'); Object.assign(bw.style, { top: (t + HALL.band[0] * s) + 'px', height: ((HALL.band[1] - HALL.band[0]) * s) + 'px' });
  const rimY = t + HALL.altarTop * s;
  const ov = $('#altarOv'); Object.assign(ov.style, { top: (t + HALL.altarTop * s) + 'px', height: (634 * s) + 'px' });
  $('#fan').style.height = cardsH + 'px';
  // the demon stands behind the altar: his lower part is hidden by it
  const art = $('#demonArt'), top = 92, dh = (rimY - top) / 0.8; Object.assign(art.style, { top: top + 'px', height: dh + 'px' });
  if (b3d) b3d.place(top, dh, W);
  window.__amb && window.__amb.setHall(artId(D.id), s, t);
  fx && fx.syncArt();
  bowl && bowl.resize();
}
addEventListener('resize', () => { if (F && $('#s-battle').classList.contains('on')) { layoutHall(); layoutHand(); } });
function fitTable() {}
// a card name never breaks inside a word: if a word does not fit the visible strip of the card, the name gets smaller
let fitT = 0;
function fitNames() {
  // a name in the narrow seen strip of a covered card: up to two lines, shrunk until every word fits the strip
  document.querySelectorAll('#fan .card .nm').forEach((el) => {
    el.style.removeProperty('font-size'); if (!el.closest('.card').classList.contains('strip')) return;
    const w = el.clientWidth - 2, words = el.textContent.trim().split(/\s+/);
    const pr = document.createElement('span'); pr.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;left:0;top:0;font:inherit;letter-spacing:inherit'; el.appendChild(pr);
    const wid = (t) => { pr.textContent = t; return pr.offsetWidth; };
    let f = 10;
    const lines = () => { let n = 1, cur = ''; for (const wd of words) { if (wid(wd) > w) return 9; const nx = cur ? cur + ' ' + wd : wd; if (cur && wid(nx) > w) { n++; cur = wd; } else cur = nx; } return n; };
    do { el.style.setProperty('font-size', f + 'px', 'important'); if (lines() <= 2) break; f -= 0.5; } while (f >= 7);
    pr.remove();
  });
}
function layoutHand() {
  requestAnimationFrame(fitNames); clearTimeout(fitT); fitT = setTimeout(fitNames, 350);   // again once the fan has settled and the fonts are in
  fitTable();
  const fan = $('#fan'), els = [...fan.children], n = els.length; if (!n) return;
  fan.classList.toggle('n6', n >= 6);   // a full hand of 6 uses slimmer cards so each one shows more
  const W = (fan.clientWidth || 360) - 16, cw = els[0].offsetWidth || Math.min(W * 0.26, 106);
  const step = Math.min(cw * 0.72, (W - cw) / Math.max(1, n - 1)), gap = 0;   // the lifted card grows in place: its neighbours do not move apart, so no empty hole is left under it
  // While rolls remain the fan keeps its order and playable cards only light up.
  // Out of rolls (or after the first card): playable cards move to the middle, keeping their side
  // (a single card on the left half goes to the left-middle slot, on the right half to the right-middle), the rest shrink aside.
  const can = els.map((el) => canPlay(el.dataset.id)), c0 = (n - 1) / 2, k = can.filter(Boolean).length;
  const final = F && F.rolled && k > 0;   // collected cards always come to the middle and show whole
  const slot = [];
  if (!final) els.forEach((el, i) => (slot[i] = i));
  else {
    const mean = els.reduce((s, el, i) => s + (can[i] ? i : 0), 0) / k, right = mean > c0;
    const centre = [...Array(n).keys()].sort((a, b) => Math.abs(a - c0) - Math.abs(b - c0) || (right ? b - a : a - b));
    const mid = centre.slice(0, k).sort((a, b) => a - b), side = centre.slice(k).sort((a, b) => a - b);
    let mi = 0, si = 0; els.forEach((el, i) => { slot[i] = can[i] ? mid[mi++] : side[si++]; });
  }
  const fs = handFocus >= 0 ? slot[handFocus] : -1, geo = [];
  // a smooth, slower glide when the order changes (after a throw), quick response while browsing
  if (els.some((el, i) => el.dataset.slot !== undefined && +el.dataset.slot !== slot[i])) { fan.classList.add('reorder'); clearTimeout(fan._ro); fan._ro = setTimeout(() => fan.classList.remove('reorder'), 650); }
  els.forEach((el, i) => (el.dataset.slot = slot[i]));
  // final layout: collected cards side by side in the middle without covering each other, the rest packed under them at the edges
  // 4-5 collected cards may not fit side by side at full size: shrink them just enough that none covers another
  const fx = [], scm = final && k > 1 ? Math.min(1, (W + 8 - 6 * (k - 1)) / (k * cw)) : 1;
  if (final) {
    const cs = cw * 0.84, sm = k > 1 ? cw * scm + Math.min(6, (W - k * cw * scm) / (k - 1)) : 0, half = (k - 1) * sm / 2;
    const left = [], right = [], mids = [];
    els.forEach((el, i) => { if (can[i]) mids.push(i); else (slot[i] < c0 ? left : right).push(i); });
    mids.sort((a, b) => slot[a] - slot[b]).forEach((i, m) => (fx[i] = -half + m * sm));
    const edge = W / 2 - cs / 2, inL = -half - cw * 0.3, inR = half + cw * 0.3;
    const pack = (g, from, to) => { g.sort((a, b) => slot[a] - slot[b]); g.forEach((i, m) => (fx[i] = g.length > 1 ? from + (to - from) * m / (g.length - 1) : (from + to) / 2)); };
    pack(left, -edge, Math.max(-edge, Math.min(inL, -edge + cs * 0.55 * Math.max(0, left.length - 1))));
    pack(right, Math.min(edge, Math.max(inR, edge - cs * 0.55 * Math.max(0, right.length - 1))), edge);
  }
  // a picked-up side card in the final layout does not lie over the collected cards: it and the collected ones
  // stand side by side, centred; when the screen is too narrow the collected ones shrink to make room
  let fxF = null, midX = null, midK = 1;
  if (final && handFocus >= 0 && !can[handFocus]) {
    const fw = cw * 1.1, mids = els.map((e, i) => i).filter((i) => can[i]), mw = cw * scm;
    const mL = Math.min(...mids.map((i) => fx[i])) - mw / 2, mR = Math.max(...mids.map((i) => fx[i])) + mw / 2, left = fx[handFocus] < 0;
    const room = W + 10; midK = Math.min(1, (room - fw - 6) / (mR - mL)); const mwid = (mR - mL) * midK, start = -(fw + 6 + mwid) / 2;
    const m0 = left ? start + fw + 6 : start; fxF = left ? start + fw / 2 : start + mwid + 6 + fw / 2;
    midX = (i) => m0 + (fx[i] - mL) * midK;
  }
  els.forEach((el, i) => {
    const s = slot[i], kk = s - c0;
    let x = final ? (midX && can[i] ? midX(i) : fx[i]) : kk * step, y = Math.abs(kk) * Math.abs(kk) * 1.6, rot = kk * 2.2, sc = 1, z = 10 + s;  // plain fan order: each card lies over the one to its left
    if (fs >= 0) { if (s < fs) x -= gap * 0.55; if (s > fs) x += gap * 0.55; }
    if (i === handFocus) { y -= cw * 0.04; rot = 0; sc = 1.1; z = 60; const lim = W / 2 - cw * 0.58 - 2; x = fxF !== null ? fxF : Math.max(-lim, Math.min(lim, x)); }
    else if (can[i] && final) { sc = scm * (midX ? midK : 1); y = -10 + cw * 1.4 * (1 - sc) / 2; rot = 0; z = 40 + s; }
    else if (final) { sc = 0.84; y += 16; z = 10 + (x < 0 ? s : n - s); }
    el.classList.toggle('dimmed', final && !can[i] && i !== handFocus);
    el.classList.toggle('blink', can[i] && !final);
    el.style.transform = `translateX(calc(-50% + ${x.toFixed(1)}px)) translateY(${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc})`;
    el.style.zIndex = String(Math.round(z)); el.classList.toggle('focus', i === handFocus);
    geo[i] = { l: x - cw * sc / 2, r: x + cw * sc / 2, sc, z };
  });
  // the part of each card that is not hidden under a neighbour: its ribbon, symbols and name are centred there
  geo.forEach((g, i) => {
    let a = g.l, b = g.r;
    geo.forEach((o, j) => { if (j === i || o.z <= g.z) return; if (o.l > g.l && o.l < b) b = o.l; if (o.r < g.r && o.r > a && o.l <= g.l) a = o.r; });
    const L = (a - g.l) / g.sc, Wv = (b - a) / g.sc, el = els[i], full = Wv >= cw - 2 || Wv < 30;
    el.style.setProperty('--l', '0px'); el.style.setProperty('--w', cw.toFixed(1) + 'px'); el.classList.toggle('open', full);
    // a card half hidden under its neighbour shows its name and chance at the left, in the part that is seen (13 Dec 2026)
    const nl = Math.max(cw * 0.07, L + cw * 0.02), nr = Math.min(cw * 0.9, L + Wv - cw * 0.015);
    el.classList.toggle('strip', !full && Wv < cw * 0.8 && nr - nl > 20); el.style.setProperty('--nl', nl.toFixed(1) + 'px'); el.style.setProperty('--nw', Math.max(0, nr - nl).toFixed(1) + 'px');
  });
}
function renderHand() {
  const fan = $('#fan'), ids = deckIds().filter((id) => !F.played.includes(id)), have = counts();
  if (fan.dataset.sig !== ids.join()) {
    fan.innerHTML = ''; fan.dataset.sig = ids.join(); handFocus = -1; hoverCard = null;
    ids.forEach((id) => { const el = document.createElement('div'); el.dataset.id = id; fan.appendChild(el); });
    if (!fan.dataset.bound) { fan.dataset.bound = 1; bindHand(fan); }
  }
  [...fan.children].forEach((el) => {
    const id = el.dataset.id, can = canPlay(id), played = F.played.includes(id);
    el.className = `card r-${CARDS[id].rar}` + (can ? ' can' : '') + (played ? ' played' : '') + (!can && !played ? ' no' : '') + (el.classList.contains('focus') ? ' focus' : '');
    el.innerHTML = cardFace(id, have);
  });
  layoutHand();
}
function bindHand(fan) {
  let down = null, moved = false, pinned = -1, armed = -1;
  const idxAt = (x) => { const els = [...fan.children]; let best = -1, bd = 1e9; els.forEach((el, i) => { const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, d = Math.abs(cx - x); if (d < bd) { bd = d; best = i; } }); return best; };
  // a playable card is played only on purpose: first tap picks it up and shows the hint, second tap (or a swipe up) plays it
  const arm = (i) => {
    fan.querySelectorAll('.card.armed').forEach((el) => { el.classList.remove('armed'); el.querySelector('.go')?.remove(); });
    armed = i; if (i < 0 || !fan.children[i]) return;
    const el = fan.children[i]; el.classList.add('armed'); el.insertAdjacentHTML('beforeend', T`<span class="go">Тап — сыграть</span>`); buzz(6);
  };
  const setFocus = (i) => { if (i === handFocus) return; handFocus = i; if (armed >= 0 && armed !== i) arm(-1); buzz(3); layoutHand(); hoverCard = i >= 0 ? fan.children[i].dataset.id : null; renderDice(); };
  fan.addEventListener('pointerdown', (e) => { if (!F) return; fan.setPointerCapture(e.pointerId); down = { x: e.clientX, y: e.clientY, i: idxAt(e.clientX) }; down.sel = pinned >= 0 && pinned === down.i && handFocus === down.i; down.armed = armed >= 0 && armed === down.i && handFocus === down.i; moved = false; clearTimeout(handTimer); setFocus(down.i); });
  fan.addEventListener('pointermove', (e) => {
    if (!down) { if (e.pointerType === 'mouse' && !(pinned >= 0 && handFocus === pinned) && armed < 0) { clearTimeout(handTimer); setFocus(idxAt(e.clientX)); } return; }
    if (Math.abs(e.clientX - down.x) > 12) moved = true;
    // a deliberate swipe straight up from the card plays it (not while browsing sideways)
    if (!moved && down.y - e.clientY > 70 && handFocus >= 0) { const id = fan.children[handFocus].dataset.id; if (canPlay(id)) { down = null; arm(-1); play(id); setTimeout(() => setFocus(-1), 120); return; } }
    if (moved) setFocus(idxAt(e.clientX));
  });
  const up = (e) => {
    if (!down) return; const was = down; down = null;
    if (!moved && Math.abs(e.clientX - was.x) < 12 && was.y - e.clientY < 40 && was.i >= 0) {
      const id = fan.children[was.i].dataset.id;
      if (canPlay(id)) {
        if (was.armed) { arm(-1); pinned = -1; play(id); handTimer = setTimeout(() => setFocus(-1), 250); }
        else { pinned = -1; arm(was.i); }
        return;
      }
      arm(-1);
      // not complete yet: the card stays selected and its dice stay lit, so you can keep them; tap it again to put it back
      if (was.sel) { pinned = -1; setFocus(-1); } else { pinned = was.i; if (!F.rolled) toast(T`Сначала брось кубики`); }
      return;
    }
    // browsing: the card under the finger stays selected, nothing is played
    if (handFocus >= 0 && !F.rolled) handTimer = setTimeout(() => setFocus(-1), 1400);
  };
  fan.addEventListener('pointerup', up); fan.addEventListener('pointercancel', up);
  fan.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !down) { handTimer = setTimeout(() => setFocus(-1), 200); } });
}
function renderButtons() {
  const canR = canShake();
  $('#b-roll').disabled = !canR;
  $('#rolllbl').textContent = !F.rolled ? T`Бросить` : F.rollsLeft ? (D.toll ? T`Ещё · −${D.toll}` : T`Ещё раз`) : T`Всё`;
  [...$('#rolls').children].forEach((d, i) => { d.style.display = i < F.maxRolls ? '' : 'none'; d.classList.toggle('off', i >= F.rollsLeft); });
  $('#b-end').disabled = F.over || F.busy || !F.rolled;
  $('#endlbl').textContent = F.played.length ? T`Конец хода` : T`Пропустить`;
  $('#b-roll').classList.toggle('glow', canR && !F.rolled);
  $('#b-undo').disabled = F.over || F.busy || !F.hist.length;
  autoEnd(canR);
}
// nothing left to do this turn (no rolls and no card that can be played): the turn ends by itself after a short pause
let autoT = 0, autoF = null;
function autoEnd(canR) {
  const paused = $('#modal').classList.contains('on') || $('#coach')?.classList.contains('on');
  const stuck = F && !F.over && !F.busy && !paused && F.rolled && !canR && !deckIds().some((id) => !F.played.includes(id) && canPlay(id));
  if (!stuck) { if (autoT) { clearTimeout(autoT); autoT = 0; $('#b-end').classList.remove('auto'); } return; }
  if (autoT) return;
  autoF = F; $('#b-end').classList.add('auto');
  autoT = setTimeout(() => { autoT = 0; $('#b-end').classList.remove('auto'); if (F === autoF && !F.over && !F.busy && !$('#modal').classList.contains('on') && !$('#coach')?.classList.contains('on')) endTurn(); else renderButtons(); }, F.hist.length ? 5500 : 3500);
  $('#b-end').style.setProperty('--at', (F.hist.length ? 5.5 : 3.5) + 's');
}
function renderAll() { renderTop(); renderMe(); renderDice(); renderHand(); renderButtons(); }
function canShake() { return F && !F.over && !F.busy && F.rollsLeft > 0 && !F.played.length && F.dice.some((d) => !d.kept && !d.used && !d.ch) && !(tollDue() && F.php <= D.toll); }
function hasWebGL() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
function ensureBowl() {
  if (bowl) return;
  bowl = new Bowl($('#bowl'), { faceUrl: 'assets/', onClack: (k) => buzz(Math.round(4 + k * 10)) });
  bowl.setCount(5);
  bowl.canShake = canShake;
  bowl.onPower = () => { buzz([10, 20, 10]); const el = document.createElement('div'); el.className = 'powerpop'; el.textContent = T`Полная сила`; $('#bowl').appendChild(el); setTimeout(() => el.remove(), 900); };
  bowl.onHoldStart = () => { F.busy = true; renderButtons(); };
  bowl.onHoldCancel = () => { F.busy = false; renderAll(); };
  bowl.onShakeStart = () => {
    const toll = tollDue() ? D.toll : 0;
    F.busy = true; F.rollsLeft--; F.rolled = true; F.dice.forEach((d) => { if (!d.kept && !d.used) d.v = null; });
    if (toll) { const before = F.php; F.php -= toll; F.lostHp += toll; F.tolls = (F.tolls || 0) + toll; tollFx(toll, before); }
    renderAll();
  };
  bowl.onSettle = (res) => { for (const [id, v] of Object.entries(res)) F.dice[+id].v = v; F.busy = false; buzz(6); renderAll(); };
  window.__g = { get F() { return F; }, get D() { return D; }, get M() { return M; }, bowl, play, endTurn, renderAll, keep, unkeep, roll, canPlay, canShake, counts, pickDice, hitDemon, save, CIRCLES, DEMONS, openLair, startBattle, chestFx, openChest, get speed() { return speed; }, set speed(v) { speed = v; },
    get b3d() { return b3d; }, pick: (i) => { D = typeof i === 'string' ? DEMONS.find((d) => d.id === i) : DEMONS[i]; M.cur = D.c.id; }, get fx() { return fx; }, V };
  bowl.onTapDie = (id, state) => (state === 'kept' ? unkeep(id) : keep(id));
}
function startBattle() {
  const hpMax = DUEL ? DUEL.me.max : HUNTER.hp;
  F = { hpMax, dhp: D.hp, dsh: 0, dweak: 0, php: hpMax, block: 0, next: 0, burn: 0, mill: 0, turn: 0, mi: 0, dice: [], rollsLeft: 0, rolled: false, played: [], busy: false, over: false, hist: [], dmgDone: 0, lostHp: 0, strikes: 0, maxRolls: 3, stolen: 0, tolls: 0, fire: 0 };
  hoverCard = null; handFocus = -1; $('#fan').innerHTML = ''; $('#fan').dataset.sig = '';
  const art = $('#demonArt'); art.className = 'demon-art' + (gilded(D.id) ? ' gild' : ''); art.src = `assets/${artId(D.id)}2.webp?v=4`;
  if (b3d) { b3d.dispose(); b3d = null; } art.style.opacity = '';
  if (BOSS3D[D.id] && hasWebGL()) { const f0 = F, scr = $('#s-battle'); Promise.race([boss3dMod().then((m) => m.Boss3D.create(scr, art, BOSS3D[D.id])), wait(6000).then(() => null)]).then((b) => { if (!b) return; if (F !== f0) { b.dispose(); return; } b3d = b; art.style.opacity = '0'; layoutHall(); }).catch(() => {}); }
  $('#s-battle').classList.toggle('gild', gilded(D.id));
  show('s-battle'); layoutHall();
  try { if (!hasWebGL()) throw new Error('no webgl'); ensureBowl(); } catch (err) {
    F.over = true; modal(T`<h2>Стол не запустился</h2><p>Браузеру не хватает 3D-графики (WebGL), без неё кубики не бросить.</p><p class="small">Обнови Telegram или открой игру в Chrome/Safari. Если не поможет — включи аппаратное ускорение в настройках браузера.</p><div class="mrow"><button class="gbtn primary" data-a="lair"><span class="lbl">В логово</span></button></div>`); return;
  }
  if (!window.__amb) window.__amb = new Ambient($('#s-battle'), $('#ambB'), $('#ambF'), $('#demonArt')); if (!fx) fx = new Fx($('#s-battle'), art); resetFx(); layoutHall(); newTurn(); if (!M.tut && !DUEL) setTimeout(() => { if (F && !F.over && $('#s-battle').classList.contains('on')) coach(0); }, 1200);
}
// a battle that was left (surrender) or replaced by a new one must not go on in the background
const gone = (f) => F !== f || f.over;
async function newTurn() {
  const f = F;
  F.turn++; F.order = []; F.played = []; F.rolled = false; F.next = 0; F.block = 0; F.hist = []; F.strikes = 0;
  F.maxRolls = maxRolls(); F.rollsLeft = F.maxRolls;
  F.dice = Array.from({ length: 5 }, (_, i) => ({ id: i, v: null, kept: false, used: false, ch: false }));
  bowl.hideAll(); bowl.fill([0, 1, 2, 3, 4]);
  const ci = chainTurn() ? rnd(5) : -1; if (ci >= 0) F.dice[ci].ch = true; bowl.setChained(ci >= 0 ? ci : null);
  if (ci >= 0 && F.turn <= 30) setTimeout(() => { if (F && F.dice[ci] && F.dice[ci].ch && !F.over) chainFx(ci); }, 250);
  if (F.turn > 30) return finish(false, T`Рассвет. Демон ушёл с первыми лучами.`);
  // Sabnock raises his stone shield at the start of every turn
  if (D.fort) { F.dsh += D.fort; setTimeout(() => { if (F === f && !F.over) demonShieldFx(D.fort, T`Крепость`); }, 350); }
  renderAll();
  if (F.burn > 0) {
    F.busy = true; renderButtons(); const b = F.burn, before = Math.max(0, F.php); F.php -= b; F.lostHp += b; F.burn--; burnFx(`−${b}`, T`Горение`); fx.trail($('#hpLiq'), before / F.hpMax, Math.max(0, F.php) / F.hpMax); renderAll(); await sleep(700); if (gone(f)) return; F.busy = false;
    if (F.php <= 0) return finish(false, T`Огонь Амона догорел вместе с тобой.`);
    renderAll();
  }
}
function keep(id) {
  const d = F.dice[id]; if (d && d.ch && !F.busy && !F.over) { toast(T`Кубик в оковах ${D.gen}: его нельзя отложить и потратить`); buzz(20); return; }
  if (!d || F.busy || F.over || !F.rolled || F.played.length || F.rollsLeft === 0 || !d.v || d.used || d.kept) return;
    F.order = (F.order || []).filter((x) => F.dice[x].kept); d.kept = true; F.order.push(id); bowl.take(id, F.order.length - 1); buzz(8); renderAll();
}
function unkeep(id) {
  const d = F.dice[id]; if (!d || F.busy || F.over || !d.kept || d.used || F.played.length || F.rollsLeft === 0) return;
  d.kept = false; F.order = (F.order || []).filter((x) => x !== id); bowl.give(id); bowl.reslot(F.order); buzz(8); renderAll();
}
function roll() { if (!canShake()) return; bowl.autoRoll(); }
const snap = () => JSON.stringify({ order: F.order, dhp: F.dhp, dsh: F.dsh, dweak: F.dweak, php: F.php, block: F.block, next: F.next, mill: F.mill, dice: F.dice, played: F.played, dmgDone: F.dmgDone, strikes: F.strikes, burn: F.burn, fb: !!F.fb });
/* ================= HIT EFFECTS =================
   Game state changes at once (as before); what the player sees lags behind it by the flight of the card:
   the demon's health bar and the soul candles show V's values until the blow lands. */
let fx = null;
const V = { pend: [], gen: 0, mill: null, after: 0, wisps: 0, flare: false, soul: null, lit8: false };
const FLAV = { slash: 'blade', whirl: 'blade', judgment: 'blade', bleed: 'blade', cut: 'buff', fireball: 'fire', inferno: 'fire', brand: 'fire', censer: 'fire', relic: 'holy', ward: 'shield', wall: 'shield', chains: 'eye', eclipse: 'eye' };
const FSPR = { blade: 'gold', fire: 'fire', holy: 'gold', eye: 'violet', shield: 'blue', buff: 'gold' };
const DSPR = { blade: 'gold', fire: 'fire', seal: 'blue', eye: 'violet' };
const shownDhp = () => Math.max(0, Math.min(D.hp, F.dhp + V.pend.reduce((a, h) => a + h.real, 0)));
const unpend = (h) => { const i = V.pend.indexOf(h); if (i >= 0) V.pend.splice(i, 1); };
function resetFx() { fx && fx.cancelFlights(); V.gen++; V.pend = []; V.mill = null; V.after = 0; V.wisps = 0; V.flare = false; V.soul = null; V.lit8 = false; }
function renderCandles() {
  const n = V.mill ?? F.mill;
  [...$('#chalice').children].forEach((c, i) => { const on = i < n; if (on && !c.classList.contains('on')) { c.classList.remove('lit'); void c.offsetWidth; c.classList.add('lit'); } if (!on) c.classList.remove('lit'); c.classList.toggle('on', on); });
  $('#chalice').classList.toggle('full', n >= MILL_MAX);
}
function settleCandles() { if (!V.wisps && !V.flare) { V.mill = null; renderCandles(); } }
const barPt = () => { const r = fx.rel($('#hpLiq')); return { x: r.cx, y: r.cy, r }; };
const numAbove = () => { const r = fx.rel($('#gHp')); return r.y - 34; };
// the used dice flare up, and a soul wisp flies from each to its candle on the altar rim
function diceFx(used, from, lightN) {
  const gen = V.gen, cs = [...$('#chalice').children];
  if (V.mill === null) V.mill = from;
  used.forEach((d, i) => {
    const sp = bowl.screenPos(d.id); if (!sp) return; const p = fx.relPt(sp.x, sp.y), spr = DSPR[d.v] || 'gold';
    fx.glow(p.x, p.y, 34, spr, 340, i * 30); fx.ring(p.x, p.y, 8, 34, 2, COL[spr], 340, i * 30, 0.6);
    fx.sparks(p.x, p.y, 7, spr, { speed: 260, grav: -260, life: 0.35, len: 16, w: 2 });
    const idx = from + i, lights = i < lightN, c = cs[Math.min(MILL_MAX - 1, idx)], cr = fx.rel(c), delay = 90 + i * 60, dur = 380;
    V.wisps++;
    fx.wisp(p.x, p.y - 6, cr.cx, cr.y + cr.h * 0.18, dur, delay, 'teal');
    setTimeout(() => {
      if (gen !== V.gen) return; V.wisps--;
      if (lights) { if (V.flare) V.after = Math.max(V.after, (idx % MILL_MAX) + 1); else { V.mill = Math.max(V.mill ?? 0, idx + 1); renderCandles(); if (V.mill >= MILL_MAX) { V.lit8 = true; soulStrike(); } } }
      settleCandles();
    }, delay + dur);
  });
}
// all eight candles flare, a spirit strike hits the demon, the candles go out
async function soulStrike() {
  if (!V.lit8 || !V.soul || V.flare) return;
  const hit = V.soul; V.soul = null; V.lit8 = false; V.flare = true;
  const cs = [...$('#chalice').children];
  cs.forEach((c, i) => { const r = fx.rel(c); fx.glow(r.cx, r.y + r.h * 0.2, 26, 'teal', 520, i * 22); c.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: 'scale(1.3)', filter: 'brightness(2.4)', offset: 0.45 }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 480, delay: i * 22, easing: 'ease-out' }); });
  buzz([10, 30, 10]);
  await wait(190);
  const p = fx.hitPoint();
  cs.forEach((c, i) => { const r = fx.rel(c); fx.beam(r.cx, r.y + r.h * 0.15, p.x + (i - 3.5) * 3, p.y + 6, 1.6, COL.teal, 380, i * 14, 16); });
  const ch = fx.rel($('#chalice')); fx.beam(ch.cx, ch.y, p.x, p.y, 5, COL.teal, 420, 60, 8);
  await wait(150);
  const before = shownDhp(); unpend(hit); const after = shownDhp();
  fx.tintFlash('rgb(150,255,230)', 0.9, 360); fx.recoil(1.2); fx.shake(4, 300);
  fx.glow(p.x, p.y, 120, 'teal', 420); fx.ring(p.x, p.y, 10, 150, 4, COL.teal, 520, 0, 0.55); fx.rays(p.x, p.y, 12, 150, COL.teal, 420);
  fx.sparks(p.x, p.y, 26, 'teal', { speed: 640, core: 'ice' }); fx.dots(p.x, p.y, 14, 'teal', { speed: 220, size: 18, life: 0.8 });
  fx.num(p.x, p.y - 8, hit.real, T`Чаша душ`, 'n-soul', true);
  barHit(before, after);
  V.mill = 0; renderCandles();
  cs.forEach((c) => { const r = fx.rel(c); fx.dots(r.cx, r.y + r.h * 0.1, 3, 'teal', { speed: 30, vy: -50, life: 0.7, size: 10, a: 0.6 }); });
  await wait(380);
  V.flare = false; V.mill = V.after; V.after = 0; renderCandles(); settleCandles();
}
function barHit(before, after) {
  renderTop(); const bar = $('.dhp'); fx.jiggle(bar, 4, 320); fx.trail(bar, before / D.hp, after / D.hp, 2);
}
// a card lands on the demon
function demonImpact(id, hit, sub) {
  const fl = FLAV[id] || 'blade', p = fx.hitPoint(), k = Math.max(0.75, Math.min(1.7, hit.dmg / 16)), big = hit.real >= 20;
  const before = shownDhp(); unpend(hit); const after = shownDhp();
  const W = fx.s.clientWidth;
  if (fl === 'blade') {
    const n = id === 'whirl' ? 3 : id === 'judgment' ? 2 : id === 'bleed' ? 2 : 1, L = W * (id === 'judgment' ? 0.78 : 0.55);
    const ANG = { whirl: [-0.7, 0.75, -0.05], judgment: [-0.8, 0.8], bleed: [-0.6, 0.55] }[id] || [-0.62];
    for (let i = 0; i < n; i++) fx.slash(p.x + (id === 'whirl' ? (i - 1) * 18 : 0), p.y + (id === 'whirl' ? (i - 1) * 10 : 0), ANG[i], L * (id === 'whirl' ? 0.9 - i * 0.08 : 1), id === 'judgment' ? 9 : 6, id === 'bleed' ? COL.blood : COL.gold, i * (id === 'whirl' ? 85 : 60), 280);
    fx.tintFlash('#fff', 0.85, 200); fx.glow(p.x, p.y, 70 * k, 'white', 260);
    fx.sparks(p.x, p.y, Math.round(16 * k), id === 'bleed' ? 'blood' : 'gold', { speed: 560 });
    if (id === 'bleed') fx.dots(p.x, p.y, 10, 'blood', { speed: 200, grav: 500, size: 9, life: 0.6 });
    if (id === 'judgment') { fx.ring(p.x, p.y, 20, 180, 4, COL.gold, 520, 60, 0.6); fx.rays(p.x, p.y, 10, 170, COL.gold, 460, 40); }
  } else if (fl === 'fire') {
    const big2 = id === 'inferno';
    fx.tintFlash('radial-gradient(circle at 50% 36%,#fff3c0,#ff8a20 35%,#c02800 75%)', 0.95, 340); fx.glow(p.x, p.y, (big2 ? 170 : 120) * k, 'fire', 460); fx.glow(p.x, p.y, 60, 'white', 220);
    fx.ring(p.x, p.y, 10, big2 ? 170 : 120, 5, COL.fire, 440, 0, 0.6, false);
    fx.sparks(p.x, p.y, Math.round(18 * k), 'fire', { speed: 560, core: 'gold' }); fx.embers(p.x, p.y, Math.round(34 * k), { speed: 340, size: 18 });
    // the demon keeps burning for a moment
    const hp = fx.hitPoint(), rx = hp.w * 0.22, end = performance.now() + (big2 ? 1100 : 800);
    const burn = () => { if (performance.now() > end) return; fx.embers(hp.x + (Math.random() - 0.5) * rx * 2, hp.y + (Math.random() - 0.2) * hp.h * 0.25, 2, { speed: 40, size: 16, life: 0.9 }); setTimeout(burn, 45); }; burn();
    if (id === 'censer') fx.ring(p.x, p.y, 8, 90, 3, COL.gold, 460, 80, 0.6);
    if (id === 'brand') fx.slash(p.x, p.y, -1.57, W * 0.3, 5, COL.fire, 0, 260, 0);
  } else if (fl === 'holy') {
    fx.tintFlash('rgb(255,236,170)', 0.95, 360); fx.glow(p.x, p.y, 130, 'gold', 460);
    fx.ring(p.x, p.y, 12, 190, 5, COL.gold, 560, 0, 0.6); fx.ring(p.x, p.y, 6, 120, 3, COL.white, 460, 90, 0.6);
    fx.rays(p.x, p.y, 14, 190, COL.gold, 500); fx.sparks(p.x, p.y, 22, 'gold', { speed: 600 });
  }
  if (hit.abs) { fx.shieldCrack(p.x + (Math.random() < 0.5 ? -1 : 1) * 46, p.y + 26, 2); fx.sparks(p.x, p.y, 10, 'blue', { speed: 380, core: 'ice' }); }
  fx.recoil(Math.min(1.6, 0.8 + hit.dmg / 30)); if (b3d) b3d.hit();
  if (hit.dmg >= 15) fx.shake(Math.min(9, 2 + hit.dmg / 6), 300 + hit.dmg * 4);
  fx.num(p.x, p.y - 8, hit.real, sub, 'n-' + fl, big);
  barHit(before, after);
}
// tricks on yourself land on your health bar; eye tricks land on the demon
function selfImpact(id, c) {
  const b = barPt(), fl = FLAV[id], y = numAbove();
  if (c.block) { fx.shimmer($('#hpLiq'), $('#gHp')); fx.dots(b.x, b.y, 14, 'blue', { rx: b.r.w * 0.45, ry: 3, vy: -70, speed: 40, size: 12, life: 0.8 }); fx.glow(b.x, b.y, 60, 'blue', 380, 0, 0.7); const t = $('#pblock'); t.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)', offset: 0.3 }, { transform: 'scale(1)' }], { duration: 380 }); }
  if (fl === 'shield') fx.num(b.x, y, `${ICON.shield}${st(id, 'block')}`, c.name, 'n-block');
  if (fl === 'buff') { fx.slash(b.x, b.y - 4, -0.25, b.r.w * 0.9, 5, COL.gold, 0, 300, 0.06); fx.sparks(b.x, b.y, 12, 'gold', { speed: 380, grav: 200 }); fx.num(b.x, y, `${ICON.atk}+${st(id, 'next')}`, T`к следующему удару`, 'n-buff'); $('#pns').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)', offset: 0.3 }, { transform: 'scale(1)' }], { duration: 380 }); }
}
function eyeImpact(id, c) {
  const p = fx.hitPoint(), big = id === 'eclipse';
  fx.tintFlash('radial-gradient(circle at 50% 36%,#e2c4ff,#9a50ff 40%,#3a1a80 80%)', 0.7, 440);
  for (let i = 0; i < (big ? 4 : 3); i++) fx.ring(p.x, p.y, 170 - i * 16, 6, 3, i % 2 ? COL.teal : COL.violet, 420, i * 80, 0.62, false);
  for (let i = 0; i < 22; i++) { const a = Math.random() * 6.283, r = 110 + Math.random() * 60; fx.emit({ x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r * 0.62, vx: -Math.sin(a) * 160, vy: Math.cos(a) * 100, pull: { x: p.x, y: p.y, k: 22 }, drag: 0.9, life: 0.5, size: 12, spr: i % 3 ? 'violet' : 'teal' }); }
  setTimeout(() => { fx.glow(p.x, p.y, big ? 110 : 80, 'violet', 380); fx.sparks(p.x, p.y, 12, 'violet', { speed: 360, grav: 0, core: 'white' }); fx.recoil(0.7); }, 300);
  fx.num(p.x, p.y - 8, `−${st(id, 'weaken')}`, T`к удару демона`, 'n-eye', big);
}
function healFx(n) { const b = barPt(); fx.dots(b.x, b.y, 12, 'green', { rx: b.r.w * 0.4, ry: 3, vy: -60, speed: 30, size: 11, life: 0.8 }); fx.overlay($('#hpLiq'), 'fxheal', 520); fx.num(b.x + 40, numAbove(), `+${n}`, T`здоровье`, 'n-heal', false, 1); }
function playFx(id, used, from, lightN, hit, sub) {
  const c = CARDS[id], fl = FLAV[id], gen = V.gen, el = [...$('#fan').children].find((e) => e.dataset.id === id);
  diceFx(used, from, lightN);
  const toDemon = !!(c.dmg || c.weaken), t = toDemon ? fx.hitPoint() : barPt();
  fx.flyCard(el, t.x, t.y, FSPR[fl] || 'gold', toDemon ? 300 : 280).then(() => {
    if (gen !== V.gen) return;
    if (c.dmg) demonImpact(id, hit, sub); else if (c.weaken) eyeImpact(id, c); else selfImpact(id, c);
    if (c.dmg && c.block) setTimeout(() => selfImpact(id, c), 160);
    if (c.heal) setTimeout(() => healFx(st(id, 'heal')), 180);
  });
}
// the demon strikes: wind-up, a claw slash across the screen, the hit on your health bar
async function demonStrike(real, abs, before) {
  if (b3d) { b3d.attack(); await sleep(560); }   // the 3D demon winds up; the slash lands with his blow
  fx.demonMove([[0, 0, 1, 0, 0], [0, -6, 0.985, 0, 0.3], [0, 14, 1.06, 0, 0.5], [0, 3, 1.01, 0, 0.75], [0, 0, 1, 0, 1]], 560, 'ease-in-out');
  fx.tintFlash('radial-gradient(circle at 50% 30%,#ff7050,#e01808 50%,#700000)', 0.42, 420, false, 0.45);
  await sleep(150);
  const W = fx.s.clientWidth, H = fx.s.clientHeight, b = barPt();
  const cx = W * 0.52, cy = (fx.hitPoint().y + b.y) / 2;
  for (let i = 0; i < 3; i++) fx.slash(cx + (i - 1) * 26, cy + (i - 1) * 16, 2.1, Math.min(H * 0.6, W * 1.15), 7, COL.red, i * 28, 340, 0.12);
  await sleep(90);
  fx.shake(real ? 7 : 3, 340); fx.vignette('', 480, real ? 1 : 0.5); buzz(30);
  const y = numAbove(), host = $('#gHp');
  if (real) {
    fx.jiggle(host, 5, 320); fx.overlay($('#hpLiq'), 'fxhflash', 300);
    fx.trail($('#hpLiq'), before / F.hpMax, Math.max(0, before - real) / F.hpMax);
    fx.sparks(b.x, b.y, 14, 'red', { speed: 420, dir: -1.57, spread: 2.4, core: 'gold' });
    $('#php').animate([{ transform: 'scale(1)', color: '#fff' }, { transform: 'scale(1.4)', color: '#ff6a55', offset: 0.25 }, { transform: 'scale(1)' }], { duration: 420 });
  }
  if (abs) { const sx = real ? b.r.x + b.r.w * 0.22 : b.x; fx.shieldCrack(sx, b.y - 22, 2); fx.num(sx, y - 6, `−${abs}`, real ? T`щит` : T`щит выдержал`, 'n-block small', false, -1); }
  if (real) fx.num(abs ? b.x + 30 : b.x, y, `−${real}`, T`Удар`, 'n-hurt', real >= 10, 1);
}
function burnFx(text, sub) {
  const b = barPt();
  for (let i = 0; i < 6; i++) setTimeout(() => { const x = b.r.x + Math.random() * b.r.w; fx.embers(x, b.y, 4, { speed: 60, size: 14, life: 0.8 }); fx.glow(x, b.y, 18, 'fire', 300); }, i * 50);
  fx.overlay($('#hpLiq'), 'fxhburn', 520); fx.jiggle($('#gHp'), 3, 260);
  fx.num(b.x, numAbove(), `${ICON.fire}${text}`, sub, 'n-fire small');
}
function demonShieldFx(v, sub) {
  const p = fx.hitPoint();
  fx.tintFlash('rgb(110,190,255)', 0.6, 760, true);
  fx.ring(p.x, p.y + 20, 30, 150, 4, COL.blue, 620, 0, 0.5, false); fx.ring(p.x, p.y + 20, 20, 110, 2, COL.ice, 520, 120, 0.5, false);
  fx.dots(p.x, p.y + 30, 18, 'blue', { rx: p.w * 0.25, ry: p.h * 0.15, vy: -60, speed: 30, size: 12, life: 0.9 });
  fx.num(p.x, p.y - 8, `${ICON.shield}${v}`, sub, 'n-block');
}
function hitDemon(dmg, pierce, soul) {
  if (D.hide && !pierce && !soul) dmg = Math.max(0, dmg - D.hide);   // Leviathan's scales
  let abs = 0; if (!pierce && F.dsh) { abs = Math.min(F.dsh, dmg); F.dsh -= abs; }
  // Mammon's gold skin: a card blow that reaches him weaker than D.skin does nothing (the Soul chalice is not a blow)
  const skin = !!D.skin && !soul && dmg - abs > 0 && dmg - abs < D.skin;
  const real = skin ? 0 : Math.min(F.dhp, dmg - abs); F.dhp -= real; F.dmgDone += real;
  return { real, abs, dmg, skin };
}
// Plutus takes his toll: the coins fly off the health bar
function tollFx(n, before) {
  if (!fx) return; const b = barPt();
  fx.sparks(b.x, b.y, 12, 'gold', { speed: 300, dir: -1.57, spread: 1.6 }); fx.overlay($('#hpLiq'), 'fxhflash', 300); fx.jiggle($('#gHp'), 3, 240);
  fx.trail($('#hpLiq'), Math.max(0, before) / F.hpMax, Math.max(0, F.php) / F.hpMax);
  fx.num(b.x, numAbove(), `−${n}`, T`пошлина`, 'n-hurt small', false, 1); buzz(15);
}
// Gaap chains a die: a dark flash over it on the table
function chainFx(id) {
  if (!fx || !bowl) return; const sp = bowl.screenPos(id); if (!sp) return; const p = fx.relPt(sp.x, sp.y);
  fx.glow(p.x, p.y, 46, 'violet', 520); fx.ring(p.x, p.y, 34, 8, 3, COL.violet, 420, 0, 0.6, false); fx.num(p.x, p.y - 30, T`оковы`, T`кубик не в счёт`, 'n-eye small'); buzz([10, 30]);
}
async function play(id) {
  if (!F || F.busy) return;
  if (DUEL && canPlay(id) && !DUEL.sent) return duelPlay(id);
  if (!canPlay(id)) { if (F.played.includes(id)) return; toast(!F.rolled ? T`Сначала брось кубики — задержи палец на кубиках и отпусти или нажми «Бросить»` : T`Не хватает символов для этой карты`); return; }
  F.hist.push(snap());
  const c = CARDS[id], used = pickDice(id), m0 = F.mill;
  let hit = null, sub = '';
  if (c.dmg) dailyAdd(1, 1);
  dailyAdd(2, used.length);
  if (c.dmg) { const dmg = strikeDmg(id); F.next = 0; F.strikes++; F.fb = true; hit = hitDemon(dmg, c.pierce); V.pend.push(hit); sub = c.name + (hit.abs ? T` · щит −${hit.abs}` : '') + (invisible() ? ' · ×0,5' : '') + (hit.skin ? T` · золотая кожа` : ''); }
  F.mill += used.length;   // every spent die lights a candle; souls above 8 stay for the next volley
  playFx(id, used, m0, Math.max(0, Math.min(MILL_MAX, F.mill) - m0), hit, sub);
  used.forEach((d) => { d.used = true; bowl.spend(d.id); });
  F.played.push(id); buzz([15, 20, 30]);
  if (c.block) F.block += D.blockMul ? Math.round(st(id, 'block') * D.blockMul) : st(id, 'block');
  if (c.heal) F.php = Math.min(F.hpMax, F.php + st(id, 'heal'));
  if (c.next) F.next += st(id, 'next');
  if (c.weaken) F.dweak += st(id, 'weaken');
  if (c.cleanse) F.burn = 0;
  hoverCard = null; renderAll();
  if (F.dhp <= 0) return win();
  // Andras: every strike card wounds the hunter too (a block does not help)
  if (c.dmg && D.thorns) {
    const before = Math.max(0, F.php); F.php -= D.thorns; F.lostHp += D.thorns;
    setTimeout(() => { if (!fx) return; const b = barPt(); fx.overlay($('#hpLiq'), 'fxhflash', 300); fx.jiggle($('#gHp'), 3, 240); fx.trail($('#hpLiq'), before / F.hpMax, Math.max(0, F.php) / F.hpMax); fx.num(b.x, numAbove(), `−${D.thorns}`, T`шипы раздора`, 'n-hurt small', false, 1); }, 380);
    renderMe();
    if (F.php <= 0) { F.hist = []; return finish(false, T`Шипы ${D.gen} оказались острее твоих ударов.`); }
  }
  // Satan falls into wrath once he is below half health
  if (D.wrath && enraged() && !F.wrathShown) { F.wrathShown = true; setTimeout(() => { if (!fx || F.over) return; const p = fx.hitPoint(); fx.tintFlash('rgb(255,60,30)', 0.7, 800, true); fx.glow(p.x, p.y, 150, 'fire', 700); fx.num(p.x, p.y - 8, T`Гнев!`, T`удары ×1,5`, 'n-fire'); buzz([20, 40, 20]); renderTop(); renderMe(); }, 500); }
  if (F.mill >= MILL_MAX) {
    const f = F; F.busy = true; renderButtons(); await sleep(450); if (gone(f)) return; F.mill -= MILL_MAX; const r = hitDemon(MILL_DMG, true, true); V.pend.push(r); V.soul = r; soulStrike(); F.busy = false; F.hist = []; renderAll();
    if (F.dhp <= 0) return win();
  }
}
function undo() {
  if (!F.hist.length || F.busy || F.over) return;
  const before = F.dice.map((d) => d.used);
  Object.assign(F, JSON.parse(F.hist.pop()));
  F.dice.forEach((d, i) => { if (before[i] && !d.used) { if (d.kept) bowl.take(d.id, Math.max(0, (F.order || []).indexOf(d.id))); else bowl.give(d.id); } });
  resetFx(); buzz(8); renderAll();
}
const fxIdle = async (max = 1600) => { const t = performance.now(); while ((V.pend.length || V.flare) && performance.now() - t < max) await wait(40); };
async function endTurn() {
  if (DUEL) return duelEnd();
  if (F.busy || F.over || !F.rolled) return;
  const f = F; F.busy = true; F.hist = []; renderButtons();
  await fxIdle(); if (gone(f)) return;
  F.atk = true; renderMe();
  // a new fire replaces the old one: it always burns −4, −3, −2, −1 as the rule text says
  if (D.id === 'amon' && F.strikes === 0) { F.burn = Math.max(F.burn, 4); burnFx('4', T`поджог · ход без удара`); renderMe(); await sleep(650); if (gone(f)) return; }
  // Aim burns every die that was not spent on a card (a block does not help)
  if (D.unusedDmg) {
    const left = F.dice.filter((d) => !d.used), v = left.length * D.unusedDmg;
    if (v) {
      left.forEach((d, i) => { const sp = bowl.screenPos(d.id); if (!sp) return; const p = fx.relPt(sp.x, sp.y); fx.glow(p.x, p.y, 40, 'fire', 420, i * 50); fx.embers(p.x, p.y, 8, { speed: 120, size: 14, life: 0.7 }); });
      await sleep(260); if (gone(f)) return;
      const before = Math.max(0, F.php); F.php -= v; F.lostHp += v; F.fire += v;
      burnFx(`−${v}`, T`поджог казны · ${left.length} ${plural(left.length, T`кубик`, T`кубика`, T`кубиков`)}`); fx.trail($('#hpLiq'), before / F.hpMax, Math.max(0, F.php) / F.hpMax); renderMe(); await sleep(700); if (gone(f)) return;
      if (F.php <= 0) { F.atk = false; return finish(false, T`${D.name} сжёг твою казну — и тебя вместе с ней.`); }
    }
  }
  const steal = stealNow();   // decided before his blow: below 30% health he no longer steals
  F.dsh = 0;
  const m = moveOf(F.mi); F.mi++;
  for (const x of m) {
    if (x.t === 'atk') {
      for (let k = 0; k < (x.n || 1); k++) {
        const v = atkVal(x), abs = Math.min(F.block, v), before = Math.max(0, F.php);
        const strike = demonStrike(v - abs, abs, before); await sleep(240); if (gone(f)) return;
        F.block -= abs; const real = v - abs; F.php -= real; F.lostHp += real;
        renderMe(); await strike; await sleep(410); if (gone(f)) return;
        if (F.php <= 0) { F.atk = false; return finish(false, T`${D.name} забирает твою душу. Попробуй ещё раз — кости переменчивы.`); }
      }
    } else { F.dsh += x.v; demonShieldFx(x.v, x.t === 'sleep' ? T`Бельфегор засыпает` : T`Щит демона`); renderTop(); await sleep(650); if (gone(f)) return; }
  }
  if (steal) {
    const n = Math.floor(M.souls * D.steal);
    if (n > 0) { M.souls -= n; F.stolen += n; save(); resBar(); const p = fx.hitPoint(); fx.glow(p.x, p.y, 90, 'gold', 520); fx.sparks(p.x, p.y, 16, 'gold', { speed: 320 }); fx.num(p.x, p.y - 8, `−${n}`, T`${D.name} крадёт души`, 'n-buff'); buzz([20, 30]); await sleep(750); if (gone(f)) return; }
  }
  // Vepar: the tide heals him every regenEvery turns
  if (D.regen && F.turn % D.regenEvery === 0 && F.dhp < D.hp) {
    const h = Math.min(D.regen, D.hp - F.dhp); F.dhp += h; const p = fx.hitPoint(); fx.glow(p.x, p.y, 110, 'blue', 600); fx.dots(p.x, p.y + 30, 16, 'blue', { rx: p.w * 0.25, ry: p.h * 0.15, vy: -70, speed: 30, size: 12, life: 0.9 }); fx.num(p.x, p.y - 8, `+${h}`, T`прилив`, 'n-block'); renderTop(); await sleep(700); if (gone(f)) return;
  }
  F.dweak = 0; F.busy = false; F.atk = false; newTurn();
}
async function win() {
  const f = F; F.over = true; F.busy = true; renderButtons();
  await fxIdle(2000); await wait(280);
  const p = fx.hitPoint(); fx.glow(p.x, p.y, 160, 'gold', 700); fx.embers(p.x, p.y + 40, 40, { speed: 260, size: 16, life: 1.3, rx: p.w * 0.2, ry: p.h * 0.2 }); fx.shake(6, 420);
  if (F !== f) return; if (b3d) await b3d.die(); else { $('#demonArt').classList.add('dead'); await sleep(950); } if (F !== f) return; finish(true);
}
function finish(won, text) {
  F.over = true; F.busy = false; renderButtons(); track(won ? 'win' : 'lose', D.id, F.turn);
  const C = D.c, RW = C.rew, idx = C.demons.indexOf(D);
  const q = daily(), x2 = won && !q.x2;   // «Дар дня»: the first win of the day doubles the souls
  const souls = (won ? (D.prince ? RW.prince : RW.souls) + Math.max(0, D.best - F.turn) * RW.turn : Math.round(F.dmgDone / 4)) * (x2 ? 2 : 1);
  const brim = won ? (D.prince ? RW.pbrim : RW.brim) : 0;
  const back = won ? F.stolen : 0;   // Mammon drops what he stole when he falls
  M.souls += souls + back; M.brim += brim;
  const stars = won ? 1 + (F.lostHp <= F.hpMax * 0.5 ? 1 : 0) + (F.turn <= D.best ? 1 : 0) : 0;
  // hunter XP: a win gives more, a loss a little
  const xp = won ? 20 + stars * 5 + (D.prince ? 10 : 0) : 5 + Math.min(10, Math.floor(F.dmgDone / 15)), L0 = hunterLv().L;
  M.xp = (M.xp || 0) + xp; const L1 = hunterLv().L; if (L1 > L0) pendingLv = L1;
  if (x2) q.x2 = true;
  if (won) { dailyAdd(0, 1); circOf(C.id).path.pts++; M.best = M.best || {}; M.best[D.id] = Math.min(M.best[D.id] || 99, F.turn); }
  let chest = null, cres = null;
  if (won) {
    const wasOpen = CIRCLES.map((c) => circleOpen(c.id));
    M.wins++; M.stars[D.id] = Math.max(M.stars[D.id] || 0, stars); if (circOf(C.id).prog <= idx) circOf(C.id).prog = idx + 1;
    const nc = CIRCLES.find((c, i) => !wasOpen[i] && circleOpen(c.id)); if (nc) { newCircle = nc; M.cur = nc.id; }
    // a higher circle gives chests RW.chestUp grades better; a prince never gives less than RW.pmin
    chest = M.wins === 1 ? 'iron' : CH_ORDER[Math.min(CH_ORDER.length - 1, pickW(DROP[stars]) + RW.chestUp)];
    if (!D.prince && chest === 'prince') chest = 'hell';
    if (D.prince && CH_ORDER.indexOf(chest) < CH_ORDER.indexOf(RW.pmin)) chest = RW.pmin;
    cres = giveChest(chest);
  }
  save();
  if (won) {
    modal(T`<div class="stars big">${starsRow(stars)}</div><h2>Победа</h2><p>${D.name} повержен за ${F.turn} ${plural(F.turn, T`ход`, T`хода`, T`ходов`)}.${idx === C.demons.length - 1 ? T` Круг ${C.gen} пройден!` : ''}</p>
      <div class="rew num"><img src="assets/ic_soul.webp?v=190" alt="">+${souls}<img src="assets/ic_brim.webp?v=190" alt="" style="margin-left:10px">+${brim}<span class="xpg">+${xp} опыта</span></div>${x2 ? T`<p class="x2">Дар дня: души ×2</p>` : ''}${back ? T`<p class="x2">${D.name} вернул украденное: +${back} ${plural(back, T`душа`, T`души`, T`душ`)}</p>` : ''}
      <div class="chestbox wn"><img src="assets/${CHESTS[chest].img}.webp?v=190" alt=""></div>
      <p>${cres.lost ? T`Все ячейки заняты — сундук превращён в ${cres.souls} ${plural(cres.souls, T`душу`, T`души`, T`душ`)}` : T`${CHESTS[chest].name} сундук — ждёт тебя в логове`}</p>
      <ul class="goals"><li class="on">${UI.star}Победа</li><li${F.lostHp <= F.hpMax * 0.5 ? ' class="on"' : ''}>${UI.star}Потерял не больше половины здоровья</li><li${F.turn <= D.best ? ' class="on"' : ''}>${UI.star}Не дольше ${D.best} ${plural(D.best, T`хода`, T`ходов`, T`ходов`)}</li></ul>
      <div class="mrow"><button class="gbtn primary" data-a="lair"><span class="lbl">В логово</span></button></div>`);
  } else {
    modal(T`<h2 class="lose">Поражение</h2><p>${text}</p>${F.stolen ? T`<p class="small">${D.name} унёс ${F.stolen} ${plural(F.stolen, T`душу`, T`души`, T`душ`)}.</p>` : ''}<div class="rew num">${souls ? `<img src="assets/ic_soul.webp?v=190" alt="">+${souls}` : ''}<span class="xpg">+${xp} опыта</span></div><div class="mrow"><button class="gbtn primary fight" data-a="again"><span class="lbl">Ещё раз</span></button><button class="gbtn secondary" data-a="lair"><span class="lbl">В логово</span></button></div>`);
  }
}
$('#mbox').addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]'); if (!b) return; closeModal();
  if (b.dataset.a === 'lair' && DUEL) { F.over = true; F.busy = false; DUEL = null; api('/duel/leave', 'POST', {}).catch(() => {}); return openDuel(); }   // a duel given up is lost
  if (b.dataset.a === 'duelagain') { openDuel(); return duelFind(); }
  if (b.dataset.a === 'duelarena') { openDuel(); if (M.pendChest) { const t = M.pendChest; delete M.pendChest; M.chests[4] = { t, u: null }; const loot = openChest(4, 'paid'); M.chests.length = 4; save(); resBar(); chestFx(loot); } return; }
  if (b.dataset.a === 'lair' && F && !F.over) { F.over = true; F.busy = false; }   // surrender: the battle stops here
  if (b.dataset.a === 'giveup') { modal(T`<h2>Сдаться?</h2><p>Бой будет проигран, награды не будет.</p><div class="mrow"><button class="gbtn primary" data-a="resume"><span class="lbl">Продолжить бой</span></button><button class="gbtn danger" data-a="lair"><span class="lbl">Сдаться</span></button></div>`); return; }
  if (b.dataset.a === 'again') startBattle(); else if (b.dataset.a === 'resume') { if (F && !F.over && $('#s-battle').classList.contains('on')) setTimeout(renderButtons, 0); } else openLair();
});
$('#b-roll').addEventListener('click', roll);
$('#b-end').addEventListener('click', endTurn);
$('#b-undo').addEventListener('click', undo);
const ruleInfo = () => modal(T`<h2>${D.rule}</h2><p>${D.text}</p><p class="tipline"><b>Как играть:</b> ${D.tip}</p><ul class="mrules"><li>Задержи палец на кубиках — они поднимутся в руку. Поводи пальцем и отпусти — бросок. Или нажми «Бросить».</li><li>Тап по кубику — отложить его в ячейку, он не перебрасывается.</li><li>До ${maxRolls()} бросков за ход. После первой сыгранной карты бросать уже нельзя.</li><li>Грани кубика: клинок, череп, пламя, луна, печать, око — по одной.</li><li>Красная лента с числом — карта «Удар». Синяя (щит) и бронзовая — уловки.</li><li>Каждый потраченный кубик зажигает свечу душ. ${MILL_MAX} свечей — бесплатный удар ${MILL_DMG} сквозь щит.</li></ul><div class="mrow"><button class="gbtn primary" data-a="resume"><span class="lbl">Понятно</span></button></div>`);
const globeInfo = (hp) => modal(hp ? T`<h2>Здоровье</h2><p>Сколько ударов ты ещё выдержишь. Мигающая часть полосы — сколько здоровья отнимет удар демона в конце хода.</p><ul class="mrules"><li>Синий щит над полосой здоровья — блок: он поглощает урон этого хода.</li><li>Здоровье на 0 — бой проигран.</li></ul><div class="mrow"><button class="gbtn primary" data-a="resume"><span class="lbl">Понятно</span></button></div>` : T`<h2>Свечи душ</h2><p>Каждый кубик, потраченный на сыгранную карту, зажигает одну свечу.</p><ul class="mrules"><li>Горят все ${MILL_MAX} свечей — души сами бьют демона на ${MILL_DMG} урона, сквозь любой щит, и свечи гаснут. Лишние души зажигают свечи заново.</li><li>Свечи горят и между ходами, ничего тратить не нужно.</li></ul><div class="mrow"><button class="gbtn primary" data-a="resume"><span class="lbl">Понятно</span></button></div>`);
$('#q-hp').addEventListener('click', (e) => { e.stopPropagation(); globeInfo(true); }); $('#q-soul').addEventListener('click', (e) => { e.stopPropagation(); globeInfo(false); });
$('#b-info').addEventListener('click', ruleInfo); $('#rule').addEventListener('click', ruleInfo);
$('#b-pause').addEventListener('click', () => { if (F.over) return; modal(T`<h2>Пауза</h2><p>Бой подождёт.</p><div class="mrow"><button class="gbtn primary" data-a="resume"><span class="lbl">Продолжить</span></button><button class="gbtn danger" data-a="giveup"><span class="lbl">Сдаться</span></button></div>`); });
addEventListener('resize', () => { if (F && $('#s-battle').classList.contains('on')) layoutHand(); });
document.addEventListener('keydown', (e) => {
  if (!$('#s-battle').classList.contains('on') || !F || $('#modal').classList.contains('on')) return;
  if (e.code === 'Space') { e.preventDefault(); roll(); } else if (e.key === 'Enter') endTurn(); else if (e.key === 'z') undo();
});
boot();
}
