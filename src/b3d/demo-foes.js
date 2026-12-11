// Проверочная страница врагов и эффектов (/foes.html): сцена-заглушка склепа + кнопки.
import * as THREE from 'three'
import { createFoes } from './foes.js'
import { createFx } from './fx.js'

const host = document.getElementById('host')
const q = new URLSearchParams(location.search)
const quality = q.get('q') || 'high'

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.05
renderer.setClearColor('#07050a')
host.appendChild(renderer.domElement)

const scene = new THREE.Scene()
scene.fog = new THREE.FogExp2('#120c1a', .045)
const camera = new THREE.PerspectiveCamera(40, 16 / 9, .1, 80)
const CAM = new THREE.Vector3(0, 7.6, 10.6), LOOK = new THREE.Vector3(0, 2.2, -3.6)
camera.position.copy(CAM); camera.lookAt(LOOK)

// ---- заглушка склепа ----
const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: '#141018', roughness: .85 }))
floor.rotation.x = -Math.PI / 2; floor.position.y = -1.5; scene.add(floor)
const stone = new THREE.MeshStandardMaterial({ color: '#3a3540', roughness: .92 })
const altar = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.6, 1.8, 48), stone)
altar.position.y = -.6; scene.add(altar)
const bowl = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: '#1a1620', roughness: .95 }))
bowl.rotation.x = -Math.PI / 2; bowl.scale.set(2.3, 1.5, 1); bowl.position.set(0, .31, -.4); scene.add(bowl)
for (let s = 0; s < 3; s++) {
  const a = (s - 1) * .5
  const m = new THREE.Mesh(new THREE.BoxGeometry(.9, .1, .9), new THREE.MeshStandardMaterial({ color: '#141018', roughness: 1 }))
  m.position.set(Math.sin(a) * 2.5, .27, Math.cos(a) * 2.5 - .1); m.rotation.y = a; scene.add(m)
}
const back = new THREE.Mesh(new THREE.PlaneGeometry(34, 21), new THREE.MeshBasicMaterial({ color: '#8a7a9a', fog: true }))
back.position.set(0, 7, -18); scene.add(back)
new THREE.TextureLoader().load('/art/ui3/b_top.webp', t => { t.colorSpace = THREE.SRGBColorSpace; back.material.map = t; back.material.needsUpdate = true })
for (const x of [-9, -6.5, 6.5, 9]) {
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.7, .8, 14, 12), new THREE.MeshStandardMaterial({ color: '#0d0a10', roughness: 1 }))
  c.position.set(x, 5.5, -11 - Math.abs(x) * .2); scene.add(c)
}
const fire = new THREE.PointLight('#ffa040', 60, 14, 2); fire.position.set(0, 4.5, 1.2); scene.add(fire)
scene.add(new THREE.HemisphereLight('#3d1d6b', '#07050a', .35))
const spot = new THREE.SpotLight('#b48cff', 40, 0, .5, .8); spot.position.set(0, 6, -11); spot.target.position.set(0, 1.5, -7); scene.add(spot, spot.target)
const chestL = new THREE.PointLight('#ff8a3a', 8, 6, 2); chestL.position.set(0, 2.5, -4.5); scene.add(chestL)
for (const x of [-7, 7]) { const l = new THREE.PointLight('#8b4ddb', 25, 12, 2); l.position.set(x, 3.5, -12); scene.add(l) }

// ---- тряска камеры ----
let shakeP = 0
const doShake = p => { shakeP = Math.max(shakeP, p) }
let flareK = 1, flareT = 0
const doFlare = (m, ms) => { flareK = m; flareT = ms / 1000 }

const foes = createFoes(scene, camera, renderer, { quality })
const fx = createFx(scene, camera, { quality, foePos: i => foes.position(i), mePos: () => new THREE.Vector3(-3.5, .8, 3), shake: doShake, flare: doFlare, foes })

// ---- режимы ----
const A = n => `/art/enemies/${n}.webp`, CARD = n => `/art/cards/${n}.webp`
const MODES = {
  one: [{ i: 1, art: A('m1'), name: 'Скелет-воин' }],
  two: [{ i: 1, art: A('m3'), name: 'Культист' }, { i: 2, art: A('m2'), name: 'Гуль' }],
  three: [{ i: 1, art: A('m6') }, { i: 2, art: A('m4') }, { i: 3, art: A('m5') }],
  boss: [{ i: 1, art: A('m7'), boss: true }],
  boss3: [{ i: 1, art: A('m1') }, { i: 2, art: A('m8'), boss: true }, { i: 3, art: A('m3') }],
  pvp: [{ i: 1, art: CARD('k5'), plr: true, name: 'Игрок' }],
  pvp2: [{ i: 1, art: CARD('r2'), plr: true }, { i: 2, art: CARD('b6'), plr: true }],
}
const VALS = { atk: 6, aoe: 4, def: 10, heal: 8, poison: 3, buff: 3, weak: 2 }
let mode = 'one', list = [], intentKind = 'atk', tgt = 1
function setMode(m) {
  mode = m; list = MODES[m].map(d => ({ ...d }))
  foes.set(list)
  tgt = list[0].i
  if (m === 'three' || m === 'boss3') tgt = list[1].i
  foes.setTarget(tgt)
  applyIntent(intentKind)
}
function applyIntent(k) {
  intentKind = k
  const kinds = ['atk', 'def', 'heal', 'poison', 'buff', 'weak', 'aoe']
  list.forEach((d, j) => {
    if (d.plr) return foes.setIntent(d.i, null)
    if (k === 'mix') { const kk = kinds[j % kinds.length]; foes.setIntent(d.i, { kind: kk, value: VALS[kk] + j * 3 }) }
    else foes.setIntent(d.i, k ? { kind: k, value: k === 'atk' && j === 1 ? 12 : VALS[k] } : null)
  })
}
const alive = () => list.filter(d => !d.dead)
const pick = () => (alive().find(d => d.i === tgt) || alive()[0] || list[0]).i
const FX = {
  hit: () => fx.hit(pick(), 6),
  crit: () => fx.hit(pick(), 14, { crit: true }),
  slash: () => { fx.slash(pick()); setTimeout(() => fx.hit(pick(), 6), 60) },
  heal: () => fx.heal(pick(), 8),
  shield: () => fx.shield(pick(), 6),
  poison: () => fx.poison(pick()),
  death: () => { const i = pick(); const d = list.find(x => x.i === i); d.dead = true; fx.death(i); setTimeout(() => foes.set(list), 50) },
  revive: () => { list.forEach(d => { d.dead = false }); foes.set(list) },
  lunge: () => foes.lunge(pick()),
  me: () => fx.hit('me', 7),
  meHeal: () => fx.heal('me', 5),
  gold: () => fx.text('Так и легли', { tone: 'gold' }),
  blood: () => fx.text('Крит!', { tone: 'blood' }),
  ghost: () => fx.text('Погоди, внучок.\nПереиграем.', { tone: 'ghost' }),
  rewind: () => { fx.rewind(); fx.text('Перемотка', { tone: 'ghost' }) },
  target: () => { const al = alive(); const k = al.findIndex(d => d.i === tgt); tgt = al[(k + 1) % al.length]?.i ?? null; foes.setTarget(tgt) },
  untarget: () => { tgt = null; foes.setTarget(null) },
}

// ---- кнопки ----
const ui = document.getElementById('ui')
const grp = (title, items) => {
  const g = document.createElement('div'); g.className = 'grp'
  items.forEach(([label, fn]) => { const b = document.createElement('button'); b.textContent = label; b.onclick = fn; g.appendChild(b) })
  ui.appendChild(g)
}
grp('Враги', [['1 враг', () => setMode('one')], ['2', () => setMode('two')], ['3', () => setMode('three')], ['Босс', () => setMode('boss')], ['Босс+2', () => setMode('boss3')], ['PvP', () => setMode('pvp')], ['PvP×2', () => setMode('pvp2')]])
grp('Намерение', [['Атака', () => applyIntent('atk')], ['По всем', () => applyIntent('aoe')], ['Защита', () => applyIntent('def')], ['Лечение', () => applyIntent('heal')], ['Яд', () => applyIntent('poison')], ['Бафф', () => applyIntent('buff')], ['Ослабл.', () => applyIntent('weak')], ['Смесь', () => applyIntent('mix')], ['Нет', () => applyIntent(null)]])
grp('Эффекты', [['Удар', FX.hit], ['Крит', FX.crit], ['Разрез', FX.slash], ['Лечение', FX.heal], ['Щит', FX.shield], ['Яд', FX.poison], ['Выпад', FX.lunge], ['Смерть', FX.death], ['Ожить', FX.revive], ['По мне', FX.me], ['Лечение мне', FX.meHeal]])
grp('Текст', [['Золото', FX.gold], ['Кровь', FX.blood], ['Призрак', FX.ghost], ['Перемотка', FX.rewind], ['Цель →', FX.target], ['Без цели', FX.untarget], ['Метки', () => { showAnc = !showAnc }]])
if (q.get('ui') === '0') ui.classList.add('hide')
let showAnc = q.get('anc') === '1'

// ---- метки foeAnchor (проверка координат для HUD) ----
const ancBox = document.getElementById('anc')
const ancEls = new Map()
function drawAnchors(w, h) {
  const seen = new Set()
  for (const d of list) {
    let el = ancEls.get(d.i)
    if (!el) { el = document.createElement('div'); el.className = 'anc'; el.innerHTML = '<i></i><i></i><i></i><span></span>'; ancBox.appendChild(el); ancEls.set(d.i, el) }
    seen.add(d.i)
    const a = foes.anchor(d.i, w, h)
    el.classList.toggle('hide', !showAnc || !a)
    if (!a || !showAnc) continue
    el.style.left = '0px'; el.style.top = '0px'
    const [c, t, b] = el.querySelectorAll('i')
    c.style.left = a.x + 'px'; c.style.top = a.y + 'px'
    t.style.left = a.x + 'px'; t.style.top = a.top + 'px'
    b.style.left = a.x + 'px'; b.style.top = a.bottom + 'px'
    const s = el.querySelector('span'); s.style.position = 'absolute'; s.style.left = (a.right + 8) + 'px'; s.style.top = (a.y - 8) + 'px'; s.textContent = `#${d.i}`
  }
  for (const [i, el] of ancEls) if (!seen.has(i)) { el.remove(); ancEls.delete(i) }
}

// ---- цикл ----
function resize() {
  const w = host.clientWidth, h = host.clientHeight
  renderer.setSize(w, h, false); camera.aspect = w / h
  // в узком/низком окне держим одинаковый горизонтальный охват
  camera.fov = w / h < 1.7 ? 40 * (1.7 / (w / h)) ** .55 : 40
  camera.updateProjectionMatrix()
}
addEventListener('resize', resize); resize()
let last = performance.now(), simT = 0, realT = 0, frames = 0
function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now
  realT += dt
  fx.update(dt, realT)
  const sdt = dt * fx.timeScale; simT += sdt
  foes.update(sdt, simT)
  // камера: дыхание + тряска
  shakeP = Math.max(0, shakeP - dt * 1.6)
  const s = shakeP * shakeP
  camera.position.set(CAM.x + Math.sin(realT * .7) * .03 + (Math.random() - .5) * s * .9, CAM.y + Math.sin(realT * .53) * .03 + (Math.random() - .5) * s * .6, CAM.z)
  camera.lookAt(LOOK)
  if (flareT > 0) flareT -= dt; else flareK += (1 - flareK) * Math.min(1, dt * 10)
  fire.intensity = 60 * flareK * (1 + .06 * Math.sin(realT * 7.3) + .04 * Math.sin(realT * 13.1 + 1.7))
  renderer.render(scene, camera)
  drawAnchors(host.clientWidth, host.clientHeight)
  frames++
  requestAnimationFrame(frame)
}
setMode(q.get('mode') || 'one')
if (q.get('intent')) applyIntent(q.get('intent') === 'none' ? null : q.get('intent'))
requestAnimationFrame(frame)

window.demo = { setMode, applyIntent, FX, foes, fx, get frames() { return frames }, renderer }
