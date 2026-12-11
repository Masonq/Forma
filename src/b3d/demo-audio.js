// Проверочная страница звуков боя: /audio.html
import '@fontsource/cinzel/600.css'
import '@fontsource/pt-serif/400.css'
import { createAudio } from './audio.js'
import { soundOn, setSound } from '../sfx.js'

const au = createAudio()
window.__audio = au
const ui = document.getElementById('ui'), st = document.getElementById('st')
let power = 0.6

const groups = [
  ['Кости', [
    ['Стук (сила)', () => au.clack(power)],
    ['Стук: тихо', () => au.clack(0.15)],
    ['Стук: сильно', () => au.clack(1)],
    ['Серия отскоков', () => [1, .7, .5, .32, .2, .12].forEach((p, i) => setTimeout(() => au.clack(p, (Math.random() - .5) * .6), i * (140 - i * 16)))],
    ['Бросок', () => au.roll()],
    ['В гнездо', () => au.toSlot()],
    ['Три в гнёзда', () => [0, 1, 2].forEach(i => setTimeout(() => au.toSlot(), i * 140))],
  ]],
  ['Бой', [
    ['Удар', () => au.hit(false)],
    ['Крит', () => au.hit(true)],
    ['Лечение', () => au.heal()],
    ['Щит', () => au.shield()],
    ['Яд', () => au.poison()],
    ['Смерть врага', () => au.death()],
  ]],
  ['Интерфейс', [
    ['Карта', () => au.card()],
    ['Клик', () => au.click()],
  ]],
]

for (const [name, list] of groups) {
  const h = document.createElement('h2'); h.textContent = name; ui.append(h)
  const g = document.createElement('div'); g.className = 'grid'; ui.append(g)
  for (const [label, fn] of list) {
    const b = document.createElement('button'); b.textContent = label
    b.onclick = () => { au.unlock(); fn(); info() }
    g.append(b)
  }
}

const h = document.createElement('h2'); h.textContent = 'Фон и настройки'; ui.append(h)
const row = document.createElement('div'); row.className = 'grid'; ui.append(row)
function toggle(label, get, set) {
  const b = document.createElement('button'); b.textContent = label
  const paint = () => b.classList.toggle('on', get())
  b.onclick = () => { au.unlock(); set(!get()); paint(); info() }
  paint(); row.append(b); return b
}
let amb = false, fire = false, mute = false
toggle('Гул склепа', () => amb, v => { amb = v; au.ambience(v) })
toggle('Огонь кольца', () => fire, v => { fire = v; au.fire(v) })
toggle('Без звука (бой)', () => mute, v => { mute = v; au.setMuted(v) })
toggle('Звук в настройках', () => soundOn(), v => setSound(v))

const r2 = document.createElement('div'); r2.className = 'row'; r2.style.marginTop = '16px'
r2.innerHTML = '<label>Сила удара кости <input type="range" min="0" max="1" step="0.05" value="0.6"> <b>0.60</b></label>'
const rg = r2.querySelector('input'), rb = r2.querySelector('b')
rg.oninput = () => { power = +rg.value; rb.textContent = power.toFixed(2) }
ui.append(r2)

function info() {
  const c = au.ctx
  st.textContent = c ? `AudioContext: ${c.state}, ${c.sampleRate} Гц, голосов: ${au.voices}` : 'AudioContext ещё не создан'
}
setInterval(info, 500); info()
