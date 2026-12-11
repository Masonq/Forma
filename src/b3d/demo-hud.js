// HUD test page (/hud.html): picture backdrop instead of 3D, stub stage with fixed anchors, mock vm.
// URL: ?foes=1|2|3&ally=1&pvp=1&phase=roll|slots|act|enemy&cards=0..8&sel=k&peek=k&tip=at&banner=1&float=1&timer=N&sur=1&ui=0
import '@fontsource/cinzel/600.css'
import '@fontsource/cinzel/700.css'
import '@fontsource/pt-serif/400.css'
import '@fontsource/pt-serif/700.css'
import '@fontsource/pt-serif/cyrillic-400.css'
import '@fontsource/pt-serif/cyrillic-700.css'
import '@fontsource/pt-serif/400-italic.css'
import '@fontsource/pt-serif/cyrillic-400-italic.css'
import { t, setLang } from '../i18n.js'
import { createHud } from './hud.js'

setLang(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ru')
const Q = new URLSearchParams(location.search)
const st = {
  foes: +(Q.get('foes') || 1), ally: Q.get('ally') === '1', pvp: Q.get('pvp') === '1', phase: Q.get('phase') || 'slots',
  cards: Q.has('cards') ? +Q.get('cards') : 5, sel: Q.has('sel') ? +Q.get('sel') : -1, slotSel: Q.has('ss') ? +Q.get('ss') : -1,
  timer: Q.has('timer') ? +Q.get('timer') : 32, tgt: 0,
}

// ---- card data (subset of server/content.py) ----
const CARDS = {
  k1: ['Искра', 'C', 1, [['dmg', 4]]], k2: ['Щит', 'C', 1, [['arm', 5]]], k3: ['Монеты', 'C', 0, [['mana', 1], ['draw', 1]]],
  k4: ['Удар', 'C', 2, [['dmg', 7]]], b6: ['Ярость', 'R', 2, [['boost', 2]]], b3: ['Кровавая валькирия', 'E', 4, [['dmg', 10], ['life', 1]]],
  s5: ['Отравленный кинжал', 'C', 2, [['dmg', 3], ['poison', 4]]], r8: ['Рунический круг', 'E', 4, [['arm', 10], ['heal', 6], ['cleanse', 1]]],
  b11: ['Владыка крови', 'L', 6, [['pierce', 18], ['life', 1]]], r7: ['Руна силы', 'R', 2, [['atkplus', 5]]],
}
const ORDER = ['k4', 'b6', 's5', 'k2', 'b3', 'r8', 'b11', 'k3']
const effText = eff => eff.map(([op, n]) => t('e_' + op, { n })).join('. ')

// ---- backdrop + stub stage ----
const host = document.getElementById('stage')
const FOES = [
  { mob: 'm1', name: 'Скелет-воин', mx: 48 }, { mob: 'm3', name: 'Культист теней', mx: 28 }, { mob: 'm4', name: 'Кровавый голем', mx: 52 },
]
const deco = document.createElement('div'); deco.className = 'deco'; host.appendChild(deco)
function foeLayout(n, i) {
  const W = host.clientWidth, H = host.clientHeight
  if (n === 1) return { x: W * .5, top: H * .06, bottom: H * .6, size: H * .58 }
  const xs = n === 2 ? [.38, .62] : [.28, .5, .72]
  const big = i === 1 && n === 3
  return { x: W * xs[i], top: H * (big ? .16 : .2), bottom: H * .58, size: H * (big ? .44 : .4) }
}
const stage = {
  foeAnchor(i) { const k = vm.foes.findIndex(f => f.i === i); const a = foeLayout(vm.foes.length, Math.max(0, k)); return { x: a.x, y: (a.top + a.bottom) / 2, top: a.top, bottom: a.bottom } },
  slotAnchor(s) { const W = host.clientWidth, H = host.clientHeight; return { x: W * (.5 + (s - 1) * .085), y: H * .7 } },
  trayAnchor() { const W = host.clientWidth, H = host.clientHeight; return { x: W * .5, y: H * .56, w: W * .24, h: H * .16 } },
}
function drawDeco() {
  const W = host.clientWidth, H = host.clientHeight
  const foes = vm.foes.map((f, k) => { const a = foeLayout(vm.foes.length, k); return `<img class="dfoe${f.dead ? ' dead' : ''}" src="${f.art}" style="left:${a.x - a.size / 2}px;top:${a.top}px;width:${a.size}px;height:${a.size}px">` }).join('')
  const ta = stage.trayAnchor()
  const slots = [0, 1, 2].map(s => { const a = stage.slotAnchor(s); const v = vm.slots[s].v; return `<div class="dslot${vm.sel === s ? ' sel' : ''}" style="left:${a.x}px;top:${a.y}px">${v ? `<b>${v}</b>` : ''}</div>` }).join('')
  deco.innerHTML = `${foes}<div class="daltar" style="left:${W * .5}px;top:${H * .62}px;width:${W * .38}px;height:${H * .3}px"></div>
    <div class="dtray" style="left:${ta.x}px;top:${ta.y}px;width:${ta.w}px;height:${ta.h}px"></div>${slots}`
}

// ---- mock vm ----
let vm
function build() {
  const ph = st.phase, myTurn = ph !== 'enemy', thrown = ph === 'slots' || ph === 'act'
  const mana = ph === 'act' ? 5 : ph === 'enemy' ? 0 : 1
  const dice = [6, 2, 4]
  const foes = []
  const nf = st.pvp ? 1 : st.foes
  for (let k = 0; k < nf; k++) {
    if (st.pvp) foes.push({ i: 2, name: 'Морфей', art: `/art/cards/s3.webp`, hp: 31, mx: 40, arm: 4, st: { weak: 1 }, plr: true, ghost: true, dice: [5, 3, 3], mana: 3, nh: 4, intent: null, tgt: false, act: ph === 'enemy', dead: false, forecast: thrown ? 25 : null })
    else {
      const F = FOES[k]
      foes.push({ i: 1 + k, name: F.name, art: `/art/enemies/${F.mob}.webp`, hp: k === 1 ? 17 : F.mx - 6, mx: F.mx, arm: k === 0 ? 3 : 0, st: k === 0 ? { poison: 3 } : k === 2 ? { weak: 2, buff: 3 } : {},
        plr: false, boss: false, intent: k === 2 ? { kind: 'def', value: 10 } : k === 1 ? { kind: 'poison', value: 2 } : { kind: 'atk', value: 9 },
        tgt: nf > 1 && st.tgt === k, act: ph === 'enemy' && k === 0, dead: false, forecast: thrown && (nf === 1 || st.tgt === k) ? F.mx - 6 - 3 : null })
    }
  }
  const hand = ORDER.slice(0, st.cards).map((id, k) => {
    const [name, r, cost, eff] = CARDS[id]
    const before = id === 'b6' || id === 'r7'
    const late = before && ph === 'act'
    const playable = myTurn && !late && cost <= mana
    return { id, k, name, cost, text: effText(eff), rarity: r, suit: id[0], lv: id === 'k4' ? 2 : 1, playable, before, beforeLate: late,
      why: !myTurn ? '' : late ? 'Только до удара' : cost > mana ? 'Мало маны' : '' }
  })
  const action = ph === 'roll' ? { label: t('tap_throw'), enabled: true, style: 'main' }
    : ph === 'slots' ? { label: 'Бей 6', enabled: true, style: 'main' }
    : ph === 'act' ? { label: t('end_turn'), enabled: true, style: 'end' }
    : { label: t('enemy_turn'), enabled: false, style: 'wait' }
  const L = ['attack', 'defense', 'resource'], PV = ['Урон 6', 'Броня +2', 'Мана +4']
  vm = {
    round: 3, timer: st.timer > 0 ? st.timer : null, timerMax: 45, phase: ph === 'act' ? 'act' : 'roll', myTurn, waiting: !myTurn, sound: true,
    me: { i: 0, name: 'Maks', hp: 31, mx: 40, arm: ph === 'act' ? 2 : 0, mana, st: ph === 'enemy' ? { poison: 2 } : { boost: 1, atkplus: 2 }, rr: 1, forecast: thrown || ph === 'enemy' ? 24 : null },
    allies: st.ally ? [{ i: 3, name: 'Ворон', ava: '/art/cards/s2.webp', hp: 22, mx: 36, arm: 0, act: false, dead: false }, { i: 4, name: 'Северянка', ava: '/art/cards/r3.webp', hp: 0, mx: 30, arm: 0, act: false, dead: true }].slice(0, st.ally ? 1 : 0) : [],
    foes,
    slots: L.map((key, s) => ({ v: thrown ? dice[s] : 0, label: t(key), preview: thrown ? PV[s] : '' })),
    sel: ph === 'slots' ? st.slotSel : -1,
    hand, cardSel: st.sel,
    rerolls: ph === 'slots' ? 1 : 0, rerollOne: st.slotSel >= 0,
    throwHint: ph === 'roll',
    action,
  }
  if (Q.get('ally') === '2') vm.allies = [{ i: 3, name: 'Ворон', ava: '/art/cards/s2.webp', hp: 22, mx: 36, arm: 0, act: true, dead: false }]
  return vm
}

const hud = createHud(host, stage, { t })
function update() { build(); hud.render(vm); drawDeco() }
update()
addEventListener('resize', drawDeco)
// timer ticks like the controller does
setInterval(() => { if (st.timer > 0 && !Q.has('freeze')) { st.timer--; update() } }, 1000)

hud.on('act', () => { log('act'); st.phase = { roll: 'slots', slots: 'act', act: 'enemy', enemy: 'roll' }[st.phase]; if (st.phase === 'roll') hud.turnBanner(t('your_turn')); if (st.phase === 'enemy') hud.turnBanner(t('enemy_turn'), 'enemy'); update() })
hud.on('reroll', () => log('reroll'))
hud.on('surrender', () => log('surrender'))
hud.on('card', k => { log('card ' + k); st.sel = st.sel === k ? -1 : k; update() })
hud.on('play', k => { log('play ' + k); st.sel = -1; update(); hud.floatNum(vm.foes[0].i, 7, 'dmg') })
hud.on('target', i => { log('target ' + i); st.tgt = vm.foes.findIndex(f => f.i === i); update() })
hud.on('slot', s => { log('slot ' + s); st.slotSel = st.slotSel === s ? -1 : s; update() })
hud.on('sound', () => { vm.sound = !vm.sound; hud.render({ ...vm }) })
function log(s) { const l = document.getElementById('log'); if (l) l.textContent = s; console.log('[hud]', s) }

// one-shot states for screenshots
if (Q.has('peek')) setTimeout(() => hud.peekCard(vm.hand[+Q.get('peek')]), 50)
if (Q.has('tip')) setTimeout(() => hud.tip(Q.get('tipt') || 'Тап по гнезду — поменять', { at: Q.get('tip'), sticky: true, ok: Q.has('tipok') }), 50)
if (Q.has('banner')) setTimeout(() => hud.turnBanner(Q.get('banner') === 'e' ? t('enemy_turn') : t('your_turn'), Q.get('banner') === 'e' ? 'enemy' : ''), 50)
if (Q.has('float')) setTimeout(() => { hud.floatNum(vm.foes[0].i, 6, 'dmg'); hud.floatNum(vm.foes[0].i, 3, 'block'); hud.floatNum('me', 9, 'dmg'); hud.floatNum('me', 4, 'arm'); if (vm.foes[1]) hud.floatNum(vm.foes[1].i, 14, 'crit') }, 50)
if (Q.has('sur')) setTimeout(() => document.querySelector('.h3-flag').click(), 50)

// ---- control panel ----
const P = document.getElementById('ctl')
if (Q.get('ui') === '0') P.remove()
else {
  const b = (label, fn) => { const e = document.createElement('button'); e.textContent = label; e.onclick = () => { fn(); update() }; P.appendChild(e) }
  b('1 враг', () => { st.foes = 1; st.pvp = false }); b('3 врага', () => { st.foes = 3; st.pvp = false }); b('PvP', () => { st.pvp = !st.pvp }); b('союзник', () => { st.ally = !st.ally })
  b('бросок', () => { st.phase = 'roll' }); b('гнёзда', () => { st.phase = 'slots' }); b('карты', () => { st.phase = 'act' }); b('ход врага', () => { st.phase = 'enemy' })
  b('3 карты', () => { st.cards = 3 }); b('7 карт', () => { st.cards = 7 }); b('таймер 8', () => { st.timer = 8 })
  b('баннер', () => hud.turnBanner(t('your_turn'))); b('числа', () => { hud.floatNum(vm.foes[0].i, 6, 'dmg'); hud.floatNum('me', 5, 'heal'); hud.floatNum(vm.foes[0].i, 12, 'crit') })
  b('подсказка', () => hud.tip('Тап по гнезду — поменять', { at: 'slots' })); b('подсмотр', () => hud.peekCard(vm.hand[0]))
  const l = document.createElement('span'); l.id = 'log'; P.appendChild(l)
}
window.__hud = hud; window.__vm = () => vm
