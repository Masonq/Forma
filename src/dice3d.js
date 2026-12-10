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
const B = { x0: -2.05, x1: 2.05, z0: -.9, z1: .9 }  // invisible walls of the tray
const STEP = 1 / 60, HOLD_Y = 2.2, G = -42

function faceTexture(v) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')
  const bg = g.createRadialGradient(96, 84, 10, 128, 128, 200); bg.addColorStop(0, '#efe0bd'); bg.addColorStop(.55, '#d6c196'); bg.addColorStop(1, '#a88d5e')
  g.fillStyle = bg; g.fillRect(0, 0, 256, 256)
  // bone grain: faint pores and hairline cracks (seeded per face so every die looks the same)
  let sd = v * 9301; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 520; i++) { g.fillStyle = `rgba(90,65,30,${.06 + rnd() * .12})`; g.beginPath(); g.arc(rnd() * 256, rnd() * 256, rnd() * 1.8 + .3, 0, 7); g.fill() }
  g.strokeStyle = 'rgba(80,55,25,.35)'; g.lineWidth = 1.4
  for (let i = 0; i < 7; i++) { g.beginPath(); let x = rnd() * 256, y = rnd() * 256; g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (rnd() - .5) * 60; y += (rnd() - .5) * 60; g.lineTo(x, y) } g.stroke() }
  const P = { 1: [[128, 128]], 2: [[72, 72], [184, 184]], 3: [[66, 66], [128, 128], [190, 190]], 4: [[72, 72], [184, 72], [72, 184], [184, 184]],
    5: [[66, 66], [190, 66], [128, 128], [66, 190], [190, 190]], 6: [[72, 62], [184, 62], [72, 128], [184, 128], [72, 194], [184, 194]] }[v]
  const r = v === 1 ? 40 : 24
  const SK = new Path2D('M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z')
  for (const [x, y] of P) {
    if (v === 1) {
      const sc = 5.2; g.save(); g.translate(x - 12 * sc, y - 12.5 * sc); g.scale(sc, sc)
      g.fillStyle = 'rgba(255,245,220,.5)'; g.translate(.3, .5); g.fill(SK, 'evenodd'); g.translate(-.3, -.5)
      g.fillStyle = '#2a1d14'; g.fill(SK, 'evenodd'); g.restore(); continue
    }
    g.fillStyle = 'rgba(255,248,230,.6)'; g.beginPath(); g.arc(x + 1.5, y + 2.5, r + 2, 0, 7); g.fill()
    const pg = g.createRadialGradient(x - r * .35, y - r * .45, 1, x, y, r); pg.addColorStop(0, '#0b0806'); pg.addColorStop(.75, '#241a12'); pg.addColorStop(1, '#5a4632')
    g.fillStyle = pg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill()
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t
}

function makeWorld() {
  const w = new CANNON.World({ gravity: new CANNON.Vec3(0, G, 0), allowSleep: true })
  w.defaultContactMaterial.friction = .42; w.defaultContactMaterial.restitution = .42
  w.solver.iterations = 14
  const plane = (pos, axis, ang) => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() }); b.position.set(...pos); b.quaternion.setFromAxisAngle(new CANNON.Vec3(...axis), ang); w.addBody(b); return b }
  w.ground = plane([0, 0, 0], [1, 0, 0], -Math.PI / 2)
  plane([B.x0, 0, 0], [0, 1, 0], Math.PI / 2); plane([B.x1, 0, 0], [0, 1, 0], -Math.PI / 2)
  plane([0, 0, B.z0], [0, 1, 0], 0); plane([0, 0, B.z1], [0, 1, 0], Math.PI)
  return w
}
function dieBody() {
  const b = new CANNON.Body({ mass: 1, shape: new CANNON.Box(new CANNON.Vec3(.5, .5, .5)), linearDamping: .08, angularDamping: .12, allowSleep: true, sleepSpeedLimit: .18, sleepTimeLimit: .25 })
  return b
}

export function createDice(host, { onClack, onLand, onPower, n = 3 } = {}) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .78; renderer.outputColorSpace = THREE.SRGBColorSpace
  const cv = renderer.domElement; cv.id = 'dice3d'; host.appendChild(cv)
  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 200)
  const EL = 58 * Math.PI / 180
  scene.add(new THREE.HemisphereLight(0xfff1d6, 0x1a2140, .4))
  const sun = new THREE.DirectionalLight(0xffdcae, 2.5); sun.position.set(-4, 12, 6); sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 40 }); sun.shadow.radius = 4; sun.shadow.bias = -.0015
  scene.add(sun)
  const rim = new THREE.PointLight(0xff5a4a, 14, 24); rim.position.set(4, 5, -4); scene.add(rim)
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .62 })); catcher.rotation.x = -Math.PI / 2; catcher.receiveShadow = true; scene.add(catcher)

  // glowing shockwave rings where a die hits the floor (as in the reference video)
  const ringGeo = new THREE.RingGeometry(.42, .5, 48), rings = []
  function ring(x, z, strong) {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: strong ? 0xffc46b : 0xff6a52, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }))
    m.rotation.x = -Math.PI / 2; m.position.set(x, .03, z); scene.add(m); rings.push({ m, t: 0 })
    if (strong) { const m2 = m.clone(); m2.material = m.material.clone(); m2.material.color.set(0xffe7b0); scene.add(m2); rings.push({ m: m2, t: -.08 }) }
  }
  function tickRings(dt) {
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.t += dt; const k = Math.max(0, r.t) / .55
      r.m.scale.setScalar(.6 + k * 2.6); r.m.material.opacity = Math.max(0, .95 * (1 - k))
      if (k >= 1) { scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1) }
    }
    return rings.length > 0
  }
  const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gg = gc.getContext('2d')
  const rg = gg.createRadialGradient(64, 64, 10, 64, 64, 64); rg.addColorStop(0, 'rgba(255,214,120,0)'); rg.addColorStop(.55, 'rgba(255,200,90,.0)'); rg.addColorStop(.72, 'rgba(255,205,100,.95)'); rg.addColorStop(.8, 'rgba(255,170,60,.55)'); rg.addColorStop(1, 'rgba(255,140,40,0)')
  gg.fillStyle = rg; gg.fillRect(0, 0, 128, 128)
  const ig = gg.createRadialGradient(64, 64, 0, 64, 64, 50); ig.addColorStop(0, 'rgba(255,200,110,.35)'); ig.addColorStop(1, 'rgba(255,200,110,0)'); gg.fillStyle = ig; gg.fillRect(0, 0, 128, 128)
  const gtex = new THREE.CanvasTexture(gc); const glows = []
  const MAT = {}; for (let v = 1; v <= 6; v++) MAT[v] = new THREE.MeshStandardMaterial({ map: faceTexture(v), roughness: .55, metalness: 0, envMapIntensity: .45 })
  const geo = new RoundedBoxGeometry(1, 1, 1, 5, .16)
  const capGeo = new THREE.ConeGeometry(.22, .13, 3, 1); capGeo.rotateX(Math.PI / 2)
  const GOLD = new THREE.MeshStandardMaterial({ color: 0xd8a84a, metalness: .95, roughness: .28, envMapIntensity: 1.2 })
  const world = makeWorld()
  const dice = Array.from({ length: n }, (_, i) => {
    const mesh = new THREE.Mesh(geo, BASE.map(v => MAT[v])); mesh.castShadow = true; scene.add(mesh)
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      const cap = new THREE.Mesh(capGeo, GOLD); cap.position.set(sx * .45, sy * .45, sz * .45); cap.lookAt(sx * 2, sy * 2, sz * 2); mesh.add(cap)
    }
    const body = dieBody(); world.addBody(body)
    body.addEventListener('collide', e => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 2.2) onClack && onClack(Math.min(1, v / 14)) })
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: gtex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))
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
    const th = Math.tan(camera.fov * Math.PI / 360), needW = (B.x1 - B.x0) + .25, needH = (B.z1 - B.z0) * Math.sin(EL) + 1.7
    const D = Math.max(needW / (2 * th * camera.aspect), needH / (2 * th))
    camera.position.set(0, Math.sin(EL) * D, Math.cos(EL) * D); camera.lookAt(0, .35, 0)
    camera.aspect = W / H; camera.fov = 2 * Math.atan(th * H / h) * 180 / Math.PI
    camera.setViewOffset(W, H, 0, -ext / 2, W, H); camera.updateProjectionMatrix()
    camera.fov = 24
    draw()
  }
  const draw = () => {
    dice.forEach((d, i) => { const g = glows[i], p = d.mesh.position; g.position.x = p.x; g.position.z = p.z; const k = Math.max(0, 1 - (p.y - .5) / 2.2); g.material.opacity = k * k; g.scale.setScalar(.8 + .2 * k) })
    renderer.render(scene, camera)
  }

  // ------- resting pose -------
  const RESTP = [[-1.38, .5, .08, .28], [0, .5, -.1, -.3], [1.38, .5, .08, .22]]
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
    tmp.x = Math.max(B.x0 + .9, Math.min(B.x1 - .9, tmp.x)); tmp.z = Math.max(B.z0 + .6, Math.min(B.z1 - .4, tmp.z)); return tmp.clone()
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
  const OFF = [[-.6, 0, .1], [.08, .15, -.18], [.64, .05, .12]]
  function holdForces(t) {
    dice.forEach((d, i) => {
      const b = d.body, o = OFF[i], bob = Math.sin(t * 9 + i * 2) * .12
      const k = 160, c = 14
      b.applyForce(new CANNON.Vec3((target.x + o[0] - b.position.x) * k - b.velocity.x * c, (target.y + o[1] + bob - b.position.y) * k - b.velocity.y * c, (target.z + o[2] - b.position.z) * k - b.velocity.z * c))
      // keep them tumbling in the hand: steer the spin toward a random, fast axis
      const w = b.angularVelocity, want = 9 + power * 7
      const len = w.length() || 1; w.scale(.92 + .08 * want / len, w)
      w.x += (Math.random() - .5) * 3; w.y += (Math.random() - .5) * 2; w.z += (Math.random() - .5) * 3
    })
  }

  // ------- throw: simulate to rest, then play the recording -------
  let track = null, ti = 0, landed = null
  function simulate() {
    const w = makeWorld(), bodies = dice.map(d => { const b = dieBody(); b.position.copy(d.body.position); b.quaternion.copy(d.body.quaternion); b.velocity.copy(d.body.velocity); b.angularVelocity.copy(d.body.angularVelocity); w.addBody(b); return b })
    const frames = []; let still = 0, hits = [], floor = []
    bodies.forEach((b, i) => b.addEventListener('collide', e => {
      const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 2.2) hits.push([frames.length, Math.min(1, v / 16)])
      if (e.body === w.ground && v > 3.2) floor.push([frames.length, b.position.x, b.position.z, v > 9])
    }))
    for (let s = 0; s < 420; s++) {
      w.step(STEP)
      frames.push(bodies.map(b => [b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w]))
      if (bodies.every(b => b.velocity.length() < .05 && b.angularVelocity.length() < .08)) { if (++still > 10) break } else still = 0
    }
    return { frames, tops: bodies.map(b => topFace(b.quaternion)), hits, floor }
  }
  function launch(vx, vz, pw) {
    world.gravity.set(0, G, 0)
    const e = .7 + .5 * Math.min(1, pw)
    dice.forEach((d, i) => {
      const b = d.body
      b.velocity.set(vx * .4 + (Math.random() - .5) * 3 * e, -5 - 5 * e - Math.random() * 2, vz * .35 + (Math.random() - .5) * 2 * e)
      b.angularVelocity.set((Math.random() - .5) * 30 * e, (Math.random() - .5) * 20 * e, (Math.random() - .5) * 30 * e)
    })
    const sim = simulate(); track = sim; ti = 0; mode = 'fly'
    let res; landed = new Promise(r => res = r); track.res = res
    loop(); return sim.tops
  }
  function release() {
    if (mode !== 'hold') return null
    const v = vel.clone(); const sp = Math.hypot(v.x, v.z), max = 11
    if (sp > max) v.multiplyScalar(max / sp)
    return launch(v.x, v.z, power)
  }
  function throwAuto() {                     // tap on ROLL: the dice pop up, tumble for a moment and drop
    if (mode === 'fly') return null
    dice.forEach((d, i) => { d.body.wakeUp(); d.body.position.set(OFF[i][0] + (Math.random() - .5) * .3, HOLD_Y - .4 + i * .3, .2 + (Math.random() - .5) * .4); d.body.quaternion.setFromEuler(Math.random() * 6, Math.random() * 6, Math.random() * 6) })
    return launch((Math.random() - .5) * 8, (Math.random() - .5) * 6, .8)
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
