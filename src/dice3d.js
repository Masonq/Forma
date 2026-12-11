// Real 3D dice: three.js render + cannon-es physics.
// Drag on the board to lift and shake the dice (they jostle against each other), release to throw.
// The throw is simulated to the end instantly, then played back; the server's numbers are painted on
// whichever faces end up on top, so the physics stays natural and the result stays server-authoritative.
import * as THREE from 'three'
import * as CANNON from 'cannon-es'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const BASE = [3, 4, 1, 6, 2, 5]                // values on +x,-x,+y,-y,+z,-z (opposites sum to 7)
const OPP = [1, 0, 3, 2, 5, 4]
const NORM = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(a => new CANNON.Vec3(...a))
const B = { x0: -3.3, x1: 3.3, z0: -1.15, z1: 1.15 }  // invisible walls of the tray (dice are 1×1×1)
const STEP = 1 / 60, SUB = 2, HOLD_Y = 1.7, G = -42

const SK = 'M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z'
const PIPS = { 1: [[128, 128]], 2: [[70, 70], [186, 186]], 3: [[64, 64], [128, 128], [192, 192]], 4: [[70, 70], [186, 70], [70, 186], [186, 186]],
  5: [[64, 64], [192, 64], [128, 128], [64, 192], [192, 192]], 6: [[70, 60], [186, 60], [70, 128], [186, 128], [70, 196], [186, 196]] }
function faceCanvas(v) {
  const s = 256, c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d')
  const grd = g.createLinearGradient(0, 0, s, s); grd.addColorStop(0, '#f1e2bf'); grd.addColorStop(.55, '#dcc596'); grd.addColorStop(1, '#b39463')
  g.fillStyle = grd; g.fillRect(0, 0, s, s)
  let sd = v * 9301 + 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 40; i++) {                       // bone grain
    g.strokeStyle = `rgba(140,110,60,${.04 + rnd() * .08})`; g.lineWidth = 1 + rnd() * 2; g.beginPath()
    const y = rnd() * s; g.moveTo(0, y); for (let x = 0; x <= s; x += 16) g.lineTo(x, y + Math.sin(x / 30 + i) * 2.5); g.stroke()
  }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(110,80,40,${.05 + rnd() * .09})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, rnd() * 1.4 + .3, 0, 7); g.fill() }
  const vg = g.createRadialGradient(s / 2, s / 2, s * .34, s / 2, s / 2, s * .74); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(90,65,25,.42)')
  g.fillStyle = vg; g.fillRect(0, 0, s, s)
  if (v === 1) {                                       // engraved skull
    const p = new Path2D(SK), sc = 6.6
    g.save(); g.translate(128 - 12 * sc, 128 - 12.4 * sc); g.scale(sc, sc)
    g.save(); g.translate(.28, .28); g.fillStyle = 'rgba(255,240,205,.85)'; g.fill(p, 'evenodd'); g.restore()
    g.lineJoin = 'round'; g.lineWidth = .45; g.strokeStyle = '#1a0d06'; g.stroke(p); g.fillStyle = '#3a1c0c'; g.fill(p, 'evenodd'); g.restore()
  } else for (const [x, y] of PIPS[v]) {               // engraved pips: light lower-right lip, dark well
    const r = 21
    g.fillStyle = 'rgba(255,240,205,.85)'; g.beginPath(); g.arc(x + 2, y + 2, r + 1.5, 0, 7); g.fill()
    const pg = g.createRadialGradient(x - r * .3, y - r * .35, 1, x, y, r); pg.addColorStop(0, '#120a05'); pg.addColorStop(.7, '#2b1709'); pg.addColorStop(1, '#5d3c1c')
    g.fillStyle = pg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill()
    g.strokeStyle = 'rgba(20,10,4,.8)'; g.lineWidth = 2; g.stroke()
  }
  return c
}
const URLS = {}
export function faceURL(v) { return URLS[v] || (URLS[v] = faceCanvas(v).toDataURL('image/png')) }
function faceTexture(v) { const t = new THREE.CanvasTexture(faceCanvas(v)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t }


// ------- rune dais the dice land on (after the boss-fight reference): dark stone, engraved golden circle -------
const RUNES = [
  [[.3,0,.3,1],[.3,.25,.75,0],[.3,.5,.75,.25]], [[.25,1,.25,0],[.25,0,.75,.3],[.75,.3,.75,1]], [[.3,0,.3,1],[.3,.3,.7,.5],[.7,.5,.3,.7]],
  [[.3,0,.3,1],[.3,0,.7,.25],[.3,.3,.7,.55]], [[.3,0,.3,1],[.3,0,.7,.25],[.7,.25,.3,.5],[.3,.5,.7,1]], [[.7,0,.3,.5],[.3,.5,.7,1]],
  [[.2,0,.8,1],[.8,0,.2,1]], [[.25,0,.25,1],[.75,0,.75,1],[.25,.35,.75,.65]], [[.5,0,.5,1],[.3,.35,.7,.6]], [[.5,0,.5,1],[.5,0,.75,.2],[.5,1,.25,.8]],
  [[.5,0,.5,1],[.5,.45,.2,0],[.5,.45,.8,0]], [[.7,0,.3,.4],[.3,.4,.7,.6],[.7,.6,.3,1]], [[.5,0,.5,1],[.5,0,.2,.3],[.5,0,.8,.3]],
  [[.3,0,.3,1],[.3,0,.7,.25],[.7,.25,.3,.5],[.3,.5,.7,.75],[.7,.75,.3,1]], [[.25,0,.25,1],[.75,0,.75,1],[.25,0,.75,.4],[.75,0,.25,.4]],
  [[.35,0,.35,1],[.35,0,.7,.3]], [[.2,0,.2,1],[.8,0,.8,1],[.2,0,.8,1],[.8,0,.2,1]], [[.5,0,.2,.35],[.5,0,.8,.35],[.2,.35,.8,1],[.8,.35,.2,1]],
]
function daisCanvases() {
  const s = 1024, c = s / 2, mk = () => { const k = document.createElement('canvas'); k.width = k.height = s; return k }
  const base = mk(), g = base.getContext('2d'), lines = mk(), l = lines.getContext('2d')
  let sd = 77; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
  // stone
  const st = g.createRadialGradient(c, c, 0, c, c, c); st.addColorStop(0, '#3a302a'); st.addColorStop(.75, '#2a221d'); st.addColorStop(1, '#17120f')
  g.fillStyle = st; g.fillRect(0, 0, s, s)
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '120,100,80'},${.05 + rnd() * .12})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, .6 + rnd() * 2.6, 0, 7); g.fill() }
  g.lineCap = 'round'
  for (let i = 0; i < 26; i++) {                         // cracks
    let x = rnd() * s, y = rnd() * s, a = rnd() * 6.28; g.strokeStyle = `rgba(0,0,0,${.25 + rnd() * .3})`; g.lineWidth = .8 + rnd() * 1.6; g.beginPath(); g.moveTo(x, y)
    for (let k = 0; k < 8; k++) { a += (rnd() - .5) * 1.2; x += Math.cos(a) * 16; y += Math.sin(a) * 16; g.lineTo(x, y) } g.stroke()
  }
  for (const [r0, w] of [[.985, 10], [.62, 6], [.33, 5]]) { g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = w; g.beginPath(); g.arc(c, c, r0 * c, 0, 7); g.stroke() }  // carved steps
  // engraving: drawn on both canvases (base = gold paint, lines = glow mask)
  const both = f => { f(g, '#d9a54c'); f(l, '#fff') }
  const ring = (r, w) => both((x, col) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.arc(c, c, r * c, 0, 7); x.stroke() })
  ring(.95, 5); ring(.915, 2.2); ring(.79, 2.2); ring(.755, 4); ring(.6, 2); ring(.42, 2.4); ring(.4, 1.2); ring(.13, 2)
  const N = 36
  both((x, col) => {
    x.strokeStyle = col; x.lineWidth = 3.2; x.lineCap = 'round'; x.lineJoin = 'round'
    for (let i = 0; i < N; i++) {                          // rune band
      const a = i / N * Math.PI * 2, R = RUNES[(i * 7) % RUNES.length], h = .085 * c, w = .055 * c, rr = .853 * c
      x.save(); x.translate(c + Math.cos(a) * rr, c + Math.sin(a) * rr); x.rotate(a + Math.PI / 2)
      x.beginPath(); for (const [x0, y0, x1, y1] of R) { x.moveTo((x0 - .5) * w, (y0 - .5) * h); x.lineTo((x1 - .5) * w, (y1 - .5) * h) } x.stroke(); x.restore()
    }
    x.lineWidth = 2.4; x.beginPath()                       // seven-pointed star in the inner circle
    for (let i = 0; i <= 7; i++) { const a = (i * 3 % 7) / 7 * Math.PI * 2 - Math.PI / 2; const px = c + Math.cos(a) * .6 * c, py = c + Math.sin(a) * .6 * c; i ? x.lineTo(px, py) : x.moveTo(px, py) }
    x.stroke()
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 - Math.PI / 2; x.beginPath(); x.arc(c + Math.cos(a) * .6 * c, c + Math.sin(a) * .6 * c, .035 * c, 0, 7); x.stroke() }
    for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r0 = i % 2 ? .765 : .77; x.lineWidth = 1.6; x.beginPath(); x.moveTo(c + Math.cos(a) * r0 * c, c + Math.sin(a) * r0 * c); x.lineTo(c + Math.cos(a) * .785 * c, c + Math.sin(a) * .785 * c); x.stroke() }
  })
  // worn gold: darken the paint here and there so it reads as old metal inlay
  g.globalCompositeOperation = 'multiply'
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${90 + rnd() * 60},${70 + rnd() * 40},${40 + rnd() * 30},${.25 + rnd() * .3})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, 2 + rnd() * 7, 0, 7); g.fill() }
  g.globalCompositeOperation = 'source-over'
  // round mask so the square texture leaves no corners
  for (const x of [g, l]) { x.globalCompositeOperation = 'destination-in'; x.beginPath(); x.arc(c, c, c - 1, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over' }
  const lc = l.getImageData(0, 0, s, s); for (let i = 0; i < lc.data.length; i += 4) { lc.data[i + 3] = 255 } l.putImageData(lc, 0, 0)   // glow mask on black
  return { base, lines }
}
const DAIS = { rx: 3.95, rz: 1.8 }

function makeWorld() {
  const w = new CANNON.World({ gravity: new CANNON.Vec3(0, G, 0), allowSleep: true })
  w.defaultContactMaterial.friction = .25; w.defaultContactMaterial.restitution = .4
  w.defaultContactMaterial.contactEquationStiffness = 5e7; w.defaultContactMaterial.contactEquationRelaxation = 3
  w.solver.iterations = 14
  const plane = (pos, axis, ang) => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() }); b.position.set(...pos); b.quaternion.setFromAxisAngle(new CANNON.Vec3(...axis), ang); w.addBody(b); return b }
  w.ground = plane([0, 0, 0], [1, 0, 0], -Math.PI / 2)
  plane([B.x0, 0, 0], [0, 1, 0], Math.PI / 2); plane([B.x1, 0, 0], [0, 1, 0], -Math.PI / 2)
  plane([0, 0, B.z0], [0, 1, 0], 0); plane([0, 0, B.z1], [0, 1, 0], Math.PI)
  const post = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(.62, 6, .55)) }); post.position.set(B.x1 - .5, 0, B.z0 + .45); w.addBody(post)  // reroll medallion corner
  return w
}
function dieBody() {
  const b = new CANNON.Body({ mass: 1, shape: new CANNON.Box(new CANNON.Vec3(.5, .5, .5)), linearDamping: .02, angularDamping: .04, allowSleep: true, sleepSpeedLimit: .25, sleepTimeLimit: .2 })
  return b
}

export function createDice(host, opt = {}) {
  try { return createDice3D(host, opt) } catch (e) { console.warn('3D dice unavailable', e); return createDice2D(host, opt) }
}
// fallback for devices without WebGL: flat dice on the dais, same interface
function createDice2D(host, { onLand, n = 3 } = {}) {
  const box = document.createElement('div'); box.id = 'dice3d'; box.className = 'dice2d'; host.appendChild(box)
  let mode = 'rest', vals = [1, 2, 3], landed = Promise.resolve(), W = 1, H = 1
  const draw = () => { box.innerHTML = vals.slice(0, n).map(v => `<img src="${faceURL(v || 1)}" alt="">`).join('') }
  const fly = () => { mode = 'fly'; box.classList.add('roll'); landed = new Promise(r => setTimeout(() => { box.classList.remove('roll'); mode = 'rest'; draw(); onLand && onLand(); r() }, 700)); return true }
  draw()
  return {
    resize(w, h) { W = w; H = h; box.style.width = w + 'px'; box.style.height = h + 'px'; box.style.top = '0px' },
    rest(v) { vals = v.slice(); mode = 'rest'; draw() },
    grab() { if (mode === 'fly') return false; mode = 'hold'; return true }, move() {},
    release() { if (mode !== 'hold') return null; return fly() }, throwAuto() { return mode === 'fly' ? null : fly() },
    setResult(v) { vals = v.slice() }, done: () => landed,
    screenPos: () => vals.slice(0, n).map((_, i) => ({ x: W * (i + 1) / (n + 1), y: H * .5 })),
    visible(v) { box.style.opacity = v ? '1' : '0' },
    get mode() { return mode }, get power() { return 0 },
  }
}
function createDice3D(host, { onClack, onLand, onPower, n = 3 } = {}) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .6; renderer.outputColorSpace = THREE.SRGBColorSpace
  const cv = renderer.domElement; cv.id = 'dice3d'; host.appendChild(cv)
  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 200)
  const EL = 58 * Math.PI / 180
  scene.add(new THREE.HemisphereLight(0xfff1d6, 0x1a2140, .22))
  const sun = new THREE.DirectionalLight(0xffdcae, 2.1); sun.position.set(-4, 12, 6); sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 40 }); sun.shadow.radius = 4; sun.shadow.bias = -.0015
  scene.add(sun)
  const rim = new THREE.PointLight(0xb07cff, 10, 24); rim.position.set(4, 5, -4); scene.add(rim)
  const warm = new THREE.PointLight(0xff9a4a, 12, 16, 1.5); warm.position.set(-3.5, 3, 3); scene.add(warm)
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .42 })); catcher.rotation.x = -Math.PI / 2; catcher.position.y = .004; catcher.receiveShadow = true; scene.add(catcher)

  // landing fx: a puff of dust on every hard hit of the floor, a thin golden ring on the hardest ones
  const ringGeo = new THREE.RingGeometry(.36, .42, 48), rings = []
  const dc = document.createElement('canvas'); dc.width = dc.height = 64; const dg = dc.getContext('2d'); const dr = dg.createRadialGradient(32, 32, 0, 32, 32, 32)
  dr.addColorStop(0, 'rgba(255,255,255,1)'); dr.addColorStop(.3, 'rgba(255,255,255,.7)'); dr.addColorStop(1, 'rgba(255,255,255,0)'); dg.fillStyle = dr; dg.fillRect(0, 0, 64, 64)
  const dustTex = new THREE.CanvasTexture(dc)
  function ring(x, z, k) {
    const n = Math.round(4 + 6 * k)
    for (let i = 0; i < n; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: dustTex, color: 0xd8c3a0, transparent: true, opacity: .4 * (.5 + k), depthWrite: false }))
      const a = Math.random() * 6.28, sp = .6 + Math.random() * 1.4
      m.position.set(x + Math.cos(a) * .3, .08, z + Math.sin(a) * .3); m.scale.setScalar(.25); scene.add(m)
      rings.push({ m, t: 0, life: .55 + Math.random() * .35, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: .4 + Math.random() * .6, s0: .22 + Math.random() * .15, dust: 1, o0: m.material.opacity })
    }
    if (k > .62) {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffcf7a, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }))
      m.rotation.x = -Math.PI / 2; m.position.set(x, .03, z); scene.add(m); rings.push({ m, t: 0, life: .45 })
    }
  }
  function tickRings(dt) {
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.t += dt; const k = Math.min(1, r.t / r.life)
      if (r.dust) { r.m.position.x += r.vx * dt; r.m.position.z += r.vz * dt; r.m.position.y += r.vy * dt; r.vx *= .92; r.vz *= .92; r.m.scale.setScalar(r.s0 * (1 + k * 2.2)); r.m.material.opacity = r.o0 * (1 - k) * (1 - k) }
      else { r.m.scale.setScalar(.7 + k * 2); r.m.material.opacity = .8 * (1 - k) }
      if (k >= 1) { scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1) }
    }
    return rings.length > 0
  }
  const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gg = gc.getContext('2d')
  const rg = gg.createRadialGradient(64, 64, 10, 64, 64, 64); rg.addColorStop(0, 'rgba(255,214,120,0)'); rg.addColorStop(.55, 'rgba(255,200,90,.0)'); rg.addColorStop(.72, 'rgba(255,205,100,.95)'); rg.addColorStop(.8, 'rgba(255,170,60,.55)'); rg.addColorStop(1, 'rgba(255,140,40,0)')
  gg.fillStyle = rg; gg.fillRect(0, 0, 128, 128)
  const ig = gg.createRadialGradient(64, 64, 0, 64, 64, 50); ig.addColorStop(0, 'rgba(255,200,110,.35)'); ig.addColorStop(1, 'rgba(255,200,110,0)'); gg.fillStyle = ig; gg.fillRect(0, 0, 128, 128)
  const gtex = new THREE.CanvasTexture(gc); const glows = []

  // the dais
  {
    const { base, lines } = daisCanvases(), tx = new THREE.CanvasTexture(base), em = new THREE.CanvasTexture(lines)
    tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; em.anisotropy = 8
    const side = new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: .6, metalness: .45, emissive: 0x6a3a10, emissiveIntensity: .7 })
    const top = new THREE.MeshStandardMaterial({ map: tx, roughness: .82, metalness: .15, emissive: 0xffb04a, emissiveMap: em, emissiveIntensity: 1.6 })
    const d1 = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.02, .16, 128), [side, top, side]); d1.scale.set(DAIS.rx, 1, DAIS.rz); d1.position.y = -.08; scene.add(d1)
    const d2 = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.09, .14, 128), new THREE.MeshStandardMaterial({ color: 0x15100d, roughness: .95 })); d2.scale.set(DAIS.rx, 1, DAIS.rz); d2.position.y = -.17; scene.add(d2)
    scene.userData.dais = d1
    // golden halo around the rim and a warm pool of light on the floor, as in the boss-fight reference
    const hc = document.createElement('canvas'); hc.width = hc.height = 512; const hg = hc.getContext('2d')
    const hr = hg.createRadialGradient(256, 256, 150, 256, 256, 256)
    hr.addColorStop(0, 'rgba(255,170,60,0)'); hr.addColorStop(.62, 'rgba(255,175,70,.0)'); hr.addColorStop(.74, 'rgba(255,190,90,.95)'); hr.addColorStop(.8, 'rgba(255,150,50,.55)'); hr.addColorStop(1, 'rgba(200,80,20,0)')
    hg.fillStyle = hr; hg.fillRect(0, 0, 512, 512)
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))
    halo.rotation.x = -Math.PI / 2; halo.scale.set(DAIS.rx * 1.38, DAIS.rz * 1.42, 1); halo.position.y = -.2; scene.add(halo)
    const top2 = new THREE.PointLight(0xffc27a, 16, 11, 1.6); top2.position.set(0, 3.6, 1.2); scene.add(top2)
  }
  const MAT = {}; for (let v = 1; v <= 6; v++) MAT[v] = new THREE.MeshPhysicalMaterial({ map: faceTexture(v), roughness: .48, metalness: 0, clearcoat: .35, clearcoatRoughness: .4, envMapIntensity: .28 })
  const geo = new RoundedBoxGeometry(1, 1, 1, 5, .12)
  const capGeo = new THREE.ConeGeometry(.19, .11, 3, 1); capGeo.rotateX(Math.PI / 2)
  const GOLD = new THREE.MeshStandardMaterial({ color: 0xd8a84a, metalness: .95, roughness: .28, envMapIntensity: 1.2 })
  const world = makeWorld()
  const dice = Array.from({ length: n }, (_, i) => {
    const mesh = new THREE.Mesh(geo, BASE.map(v => MAT[v])); mesh.castShadow = true; scene.add(mesh)
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      const cap = new THREE.Mesh(capGeo, GOLD); cap.position.set(sx * .43, sy * .43, sz * .43); cap.lookAt(sx * 2, sy * 2, sz * 2); mesh.add(cap)
    }
    const body = dieBody(); world.addBody(body)
    body.addEventListener('collide', e => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 2.2) onClack && onClack(Math.min(1, v / 14)) })
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshBasicMaterial({ map: gtex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))
    gl.rotation.x = -Math.PI / 2; gl.position.y = .02; scene.add(gl); glows.push(gl)
    return { mesh, body, map: BASE.slice() }
  })
  const paint = d => { d.mesh.material = d.map.map(v => MAT[v]) }
  function putValue(d, k, v) {               // make face k show v, keeping opposite faces summing to 7
    const m = d.map, i = m.indexOf(v); if (i === k) return
    const ko = OPP[k], io = OPP[i], a = m[k], ao = m[ko]
    m[k] = v; m[ko] = 7 - v; m[i] = a; m[io] = ao; paint(d)
  }
  const topFace = q => { let best = 0, by = -9; NORM.forEach((n, i) => { const y = q.vmult(n).y; if (y > by) { by = y; best = i } }); return best }
  const sync = () => dice.forEach(d => { d.mesh.position.copy(d.body.position); d.mesh.quaternion.copy(d.body.quaternion) })

  // ------- sizing: canvas covers the whole stage; the projection centre is shifted onto the tray -------
  let W = 1, H = 1, EXT = 0
  function resize(w, h, ext = 0) {
    // canvas is taller than the tray by `ext` px on top, so dice held high or resting at the back are never clipped
    EXT = ext; W = w; H = h + ext; renderer.setSize(W, H, false); cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.style.top = -ext + 'px'
    camera.aspect = W / h
    const th = Math.tan(camera.fov * Math.PI / 360), needW = (B.x1 - B.x0) + 2.6, needH = (B.z1 - B.z0) * Math.sin(EL) + 1.4
    const D = Math.max(needW / (2 * th * camera.aspect), needH / (2 * th))
    camera.position.set(0, Math.sin(EL) * D, Math.cos(EL) * D); camera.lookAt(0, .25, 0)
    camera.aspect = W / H; camera.fov = 2 * Math.atan(th * H / h) * 180 / Math.PI
    camera.setViewOffset(W, H, 0, -ext / 2, W, H); camera.updateProjectionMatrix()
    camera.fov = 24
    draw()
  }
  const draw = () => {
    warm.intensity = 11 + Math.sin(performance.now() / 160) * 1.4
    dice.forEach((d, i) => { const g = glows[i], p = d.mesh.position; g.position.x = p.x; g.position.z = p.z; const k = Math.max(0, 1 - (p.y - .5) / 2.2); g.material.opacity = k * k * .5; g.scale.setScalar(.85 + .25 * k) })
    renderer.render(scene, camera)
  }

  // ------- resting pose -------
  const RESTP = [[-2.1, .5, .2, .28], [0, .5, -.1, -.3], [2.1, .5, .25, .22]]
  function rest(vals = [5, 3, 6]) {
    world.gravity.set(0, G, 0); mode = 'rest'
    RESTP.slice(0, n).forEach(([x, y, z, yaw], i) => {
      const v = vals[i] || 1
      const d = dice[i]; d.body.position.set(x, y, z); d.body.velocity.setZero(); d.body.angularVelocity.setZero()
      d.body.quaternion.setFromAxisAngle(new CANNON.Vec3(0, 1, 0), yaw); d.map = BASE.slice(); putValue(d, 2, v); paint(d); d.body.sleep()
    })
    sync(); draw()
  }

  // ------- hold & shake -------
  let mode = 'rest', target = new THREE.Vector3(0, HOLD_Y, 0), last = null, vel = new THREE.Vector3(), raf = 0, power = 0, full = false
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hp = new THREE.Plane(new THREE.Vector3(0, 1, 0), -HOLD_Y), tmp = new THREE.Vector3()
  function toWorld(cx, cy) {
    const r = cv.getBoundingClientRect(); ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera); if (!ray.ray.intersectPlane(hp, tmp)) return null
    tmp.x = Math.max(B.x0 + 1.2, Math.min(B.x1 - 1.2, tmp.x)); tmp.z = Math.max(B.z0 + .4, Math.min(B.z1 - .3, tmp.z)); return tmp.clone()
  }
  function grab(cx, cy) {
    if (mode === 'fly') return false
    mode = 'hold'; world.gravity.set(0, 0, 0); power = 0; full = false
    const p = toWorld(cx, cy); if (p) target.copy(p); last = { p: target.clone(), t: performance.now() }; vel.set(0, 0, 0)
    dice.forEach(d => { d.body.wakeUp(); d.body.velocity.set(0, 9, 0) })   // the dice jump up into the hand
    loop(); return true
  }
  function move(cx, cy) {
    if (mode !== 'hold') return
    const p = toWorld(cx, cy); if (!p) return
    const now = performance.now(), dt = Math.max(8, now - last.t) / 1000
    power = Math.min(1.2, power + p.distanceTo(last.p) / 9)
    if (power >= 1 && !full) { full = true; onPower && onPower() }
    vel.lerp(p.clone().sub(last.p).divideScalar(dt), .5); last = { p: p.clone(), t: now }; target.copy(p)
  }
  const OFF = [[-.75, 0, .12], [.06, .2, -.25], [.8, .05, .16]]
  function holdForces(t) {
    dice.forEach((d, i) => {
      const b = d.body, o = OFF[i], bob = Math.sin(t * 9 + i * 2) * .12
      const k = 160, c = 14
      b.applyForce(new CANNON.Vec3((target.x + o[0] - b.position.x) * k - b.velocity.x * c, (target.y + o[1] + bob - b.position.y) * k - b.velocity.y * c, (target.z + o[2] - b.position.z) * k - b.velocity.z * c))
      // keep them tumbling in the hand: steer the spin toward a random, fast axis
      const w = b.angularVelocity, want = 18 + power * 14
      const len = w.length() || 1; w.scale(.85 + .15 * want / len, w)
      w.x += (Math.random() - .5) * 6; w.y += (Math.random() - .5) * 4; w.z += (Math.random() - .5) * 6
    })
  }

  // ------- throw: simulate to rest, then play the recording -------
  let track = null, ti = 0, landed = null
  function simulate() {
    const w = makeWorld(), bodies = dice.map(d => { const b = dieBody(); b.position.copy(d.body.position); b.quaternion.copy(d.body.quaternion); b.velocity.copy(d.body.velocity); b.angularVelocity.copy(d.body.angularVelocity); w.addBody(b); return b })
    const frames = []; let still = 0, hits = [], floor = []
    bodies.forEach((b, i) => b.addEventListener('collide', e => {
      const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 2.2) hits.push([frames.length, Math.min(1, v / 18)])
      if (e.body === w.ground && v > 3) floor.push([frames.length, b.position.x, b.position.z, Math.min(1, v / 16)])
    }))
    for (let s = 0; s < 600; s++) {
      for (let k = 0; k < SUB; k++) w.step(STEP / SUB)
      frames.push(bodies.map(b => [b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w]))
      if (bodies.every(b => b.velocity.length() < .06 && b.angularVelocity.length() < .1)) { if (++still > 8) break } else still = 0
    }
    // settle: any die leaning on a wall or a neighbour eases flat onto its top face
    const last = frames[frames.length - 1], tops = bodies.map(b => topFace(b.quaternion))
    const from = last.map(a => new THREE.Quaternion(a[3], a[4], a[5], a[6])), to = from.map((q, i) => {
      const n = new THREE.Vector3(...[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]][tops[i]]).applyQuaternion(q)
      return new THREE.Quaternion().setFromUnitVectors(n, new THREE.Vector3(0, 1, 0)).multiply(q)
    })
    // spread: no die may rest on or against another, and none in the reroll-medallion corner
    const P = last.map(a => [a[0], a[2]]), MIN = 1.5
    const fit = p => { p[0] = Math.max(B.x0 + .65, Math.min(B.x1 - .65, p[0])); p[1] = Math.max(B.z0 + .62, Math.min(B.z1 - .62, p[1]))
      if (p[0] > B.x1 - 1.8 && p[1] < B.z0 + 1.6) { if (B.x1 - 1.8 - p[0] > p[1] - (B.z0 + 1.6)) p[0] = B.x1 - 1.8; else p[1] = B.z0 + 1.6 } }
    P.forEach(fit)
    for (let it = 0; it < 80; it++) {
      let moved = false
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        let dx = P[j][0] - P[i][0], dz = P[j][1] - P[i][1], d = Math.hypot(dx, dz)
        if (d >= MIN) continue
        if (d < 1e-3) { dx = j - i; dz = 0; d = Math.abs(dx) }
        const k = (MIN - d) / 2 / d + .002; P[i][0] -= dx * k; P[i][1] -= dz * k; P[j][0] += dx * k; P[j][1] += dz * k; moved = true
      }
      P.forEach(fit); if (!moved) break
    }
    { let m = 9; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) m = Math.min(m, Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]))
      if (m < MIN - .05) { const o = P.map((p, i) => i).sort((a, b) => P[a][0] - P[b][0]), mx = P.reduce((s, p) => s + p[0], 0) / P.length, step = 1.7, h = (P.length - 1) / 2
        const c = Math.max(B.x0 + .65 + step * h, Math.min(B.x1 - 1.8 - step * h, mx)); o.forEach((i, r) => { P[i][0] = c + (r - h) * step; fit(P[i]) }) } }
    const far = last.map((a, i) => Math.hypot(P[i][0] - a[0], P[i][1] - a[2]) + Math.abs(a[1] - .5))
    if (from.some((q, i) => q.angleTo(to[i]) > .02) || far.some(v => v > .02)) {
      const N = far.some(v => v > .3) ? 18 : 10
      for (let k = 1; k <= N; k++) {
        const e = 1 - Math.pow(1 - k / N, 3)
        frames.push(last.map((a, i) => { const q = from[i].clone().slerp(to[i], e), hop = Math.min(.5, far[i] * .35) * Math.sin(Math.PI * k / N)
          return [a[0] + (P[i][0] - a[0]) * e, Math.max(.5, a[1] + (.5 - a[1]) * e + hop), a[2] + (P[i][1] - a[2]) * e, q.x, q.y, q.z, q.w] }))
      }
    }
    return { frames, tops, hits, floor }
  }
  function launch(vx, vz, pw) {
    world.gravity.set(0, G, 0)
    const e = .75 + .45 * Math.min(1, pw)
    dice.forEach(d => {
      const b = d.body
      b.velocity.set(vx + (Math.random() - .5) * 3 * e, 1 + 2 * e - Math.random() * 3, vz + (Math.random() - .5) * 2.4 * e)
      const ax = new CANNON.Vec3(Math.random() - .5, Math.random() - .5, Math.random() - .5); ax.normalize()
      ax.scale((30 + Math.random() * 16) * e, ax); b.angularVelocity.copy(ax)
    })
    const sim = simulate(); track = sim; ti = 0; mode = 'fly'
    let res; landed = new Promise(r => res = r); track.res = res
    loop(); return sim.tops
  }
  function release() {
    if (mode !== 'hold') return null
    const v = vel.clone().multiplyScalar(.9); const sp = Math.hypot(v.x, v.z), max = 16
    if (sp > max) v.multiplyScalar(max / sp)
    if (sp < 5) { const dir = target.x > 0 ? -1 : 1; v.x += dir * (6 + Math.random() * 3) }   // a lazy release still tumbles across the tray
    return launch(v.x, v.z, power)
  }
  function throwAuto() {                     // tossed in from one side, tumbling across the tray and off the walls
    if (mode === 'fly') return null
    const dir = Math.random() < .5 ? 1 : -1
    dice.forEach((d, k) => {
      d.body.wakeUp()
      d.body.position.set(-dir * (2.5 - k * .7) + (Math.random() - .5) * .2, 1.6 + k * .4 + Math.random() * .4, (k - 1) * .5 + (Math.random() - .5) * .2)
      d.body.quaternion.setFromEuler(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28)
    })
    return launch(dir * (10 + Math.random() * 4), (Math.random() - .5) * 3, .9)
  }
  function setResult(vals) { if (!track) return; dice.forEach((d, i) => putValue(d, track.tops[i], vals[i])) }
  // screen position (css px inside the canvas) of each die, for flying 2D tokens out of the tray
  function screenPos() {
    return dice.map(d => { const p = d.mesh.position.clone().project(camera); return { x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H - EXT } })
  }
  function visible(v) { cv.style.opacity = v ? '1' : '0' }
  const done = () => landed

  function loop() {
    if (raf) return
    let acc = 0, prev = performance.now()
    const tick = now => {
      raf = 0
      const dt = Math.min(.05, (now - prev) / 1000); prev = now
      if (mode === 'hold') {
        acc += dt; while (acc >= STEP) { holdForces(now / 1000); world.step(STEP); acc -= STEP }
        sync(); tickRings(dt); draw(); raf = requestAnimationFrame(tick); return
      }
      if (mode === 'fade') {
        if (tickRings(dt)) { draw(); raf = requestAnimationFrame(tick) } else { mode = 'rest'; draw() }
        return
      }
      if (mode === 'fly' && track) {
        acc += dt; let n = Math.floor(acc / STEP); acc -= n * STEP
        while (n-- > 0 && ti < track.frames.length) { track.hits.forEach(([f, v]) => f === ti && onClack && onClack(v)); track.floor.forEach(([f, x, z, st]) => f === ti && ring(x, z, st)); ti++ }
        tickRings(dt)
        const f = track.frames[Math.min(ti, track.frames.length - 1)]
        dice.forEach((d, i) => { const a = f[i]; d.mesh.position.set(a[0], a[1], a[2]); d.mesh.quaternion.set(a[3], a[4], a[5], a[6]) })
        draw()
        if (ti >= track.frames.length) {
          dice.forEach((d, i) => { const a = f[i]; d.body.position.set(a[0], a[1], a[2]); d.body.quaternion.set(a[3], a[4], a[5], a[6]); d.body.velocity.setZero(); d.body.angularVelocity.setZero(); d.body.sleep() })
          mode = 'rest'; const r = track.res; track.res = null; onLand && onLand(); r && r()
          if (rings.length) { mode = 'fade'; raf = requestAnimationFrame(tick) }
          return
        }
        raf = requestAnimationFrame(tick); return
      }
    }
    raf = requestAnimationFrame(tick)
  }
  return { resize, rest, grab, move, release, throwAuto, setResult, done, screenPos, visible, get mode() { return mode }, get power() { return power } }
}
