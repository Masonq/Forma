// Test page for the battle scene (/b3d.html): mock enemies, throw by button or by dragging in the bowl.
// ?q=high|medium|low forces the quality level; ?foes=3 starts with three enemies; ?marks=1 shows anchor markers.
import { createStage } from './stage.js'

const Q = new URLSearchParams(location.search)
const host = document.getElementById('stage'), ctl = document.getElementById('ctl'), info = document.getElementById('info')
const st = createStage(host, { quality: Q.get('q') || 'auto', onClack: v => { clacks++ }, onLand: () => { info.textContent = 'Легли: ' + vals.join(' · ') } })
window.__st = st
let clacks = 0, vals = [1, 2, 3], order = [0, 1, 2], sel = -1, foesN = +(Q.get('foes') || 1)

const ONE = [{ i: 0, art: '/art/enemies/m5.webp', name: 'Каменный страж', boss: false }]
const THREE = [{ i: 0, art: '/art/enemies/m3.webp', name: 'Ведьма' }, { i: 1, art: '/art/enemies/m5.webp', name: 'Каменный страж' }, { i: 2, art: '/art/enemies/m7.webp', name: 'Тень' }]
function setFoes(n) {
  foesN = n; st.setFoes(n === 1 ? ONE : THREE); st.setTarget(n === 1 ? 0 : 1)
  ;(n === 1 ? ONE : THREE).forEach((f, k) => st.setIntent(f.i, { kind: ['atk', 'def', 'aoe'][k], value: [6, 4, 3][k] }))
}
setFoes(foesN)
const rnd = () => 1 + Math.floor(Math.random() * 6)

async function roll() {
  if (st.dice.mode === 'fly') return
  vals = [rnd(), rnd(), rnd()]
  const tops = st.dice.throwAuto(); if (!tops) return
  setTimeout(() => st.dice.setResult(vals), 120)   // the server answer comes a bit later
  await st.dice.done
}
function toSlots() { order = [0, 1, 2].sort((a, b) => vals[b] - vals[a]); st.dice.toSlots(order, vals) }
function swap() { st.dice.swap(0, 2); order = [order[2], order[1], order[0]] }
function select() { sel = (sel + 2) % 4 - 1; st.dice.select(sel) }

const B = [
  ['1 враг', () => setFoes(1)], ['3 врага', () => setFoes(3)],
  ['Бросок', roll], ['В гнёзда', toSlots], ['Обмен 1↔3', swap], ['Выбор', select],
  ['Удар', () => { const i = foesN === 1 ? 0 : 1; st.fx.hit(i, 6, { crit: Math.random() < .3 }); st.fx.slash(i) }],
  ['По мне', () => st.fx.hit('me', 4)], ['Убрать', () => st.dice.clear()], ['В чашу', () => st.dice.rest([rnd(), rnd(), rnd()])],
]
if (Q.get('clean')) ctl.style.display = 'none'
for (const [t, f] of B) { const b = document.createElement('button'); b.textContent = t; b.onclick = f; ctl.appendChild(b) }

// drag in the bowl: grab, shake, release
let down = null
const pt = e => { const r = host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
host.addEventListener('pointerdown', e => {
  const [x, y] = pt(e), tr = st.trayAnchor()
  if (Math.abs(x - tr.x) > tr.w * .6 || Math.abs(y - tr.y) > tr.h * .8) return
  if (!st.dice.grab(x, y)) return
  down = e.pointerId; host.setPointerCapture(e.pointerId)
})
host.addEventListener('pointermove', e => { if (down === e.pointerId) st.dice.move(...pt(e)) })
const up = e => { if (down !== e.pointerId) return; down = null; vals = [rnd(), rnd(), rnd()]; if (st.dice.release()) setTimeout(() => st.dice.setResult(vals), 100) }
host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up)

// optional anchor markers for checking the layout
if (Q.get('marks')) {
  const mk = []
  const draw = () => {
    mk.forEach(m => m.remove()); mk.length = 0
    const add = (x, y, t) => { const d = document.createElement('div'); d.className = 'mk'; d.style.left = x + 'px'; d.style.top = y + 'px'; d.textContent = t; host.appendChild(d); mk.push(d) }
    ;['Атака', 'Защита', 'Ресурс'].forEach((t, s) => { const a = st.slotAnchor(s); add(a.x, a.y + 46 * Math.min(innerWidth / 1280, innerHeight / 720) + 8, t) })
    for (let i = 0; i < foesN; i++) { const a = st.foeAnchor(i); add(a.x, a.top, '▼ ' + i) }
    requestAnimationFrame(draw)
  }
  draw()
}
