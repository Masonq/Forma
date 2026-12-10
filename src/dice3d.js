// Real 3D dice: three.js render + cannon-es physics.
// Drag on the board to lift and shake the dice (they jostle against each other), release to throw.
// The throw is simulated to the end instantly, then played back; the server's numbers are painted on
// whichever faces end up on top, so the physics stays natural and the result stays server-authoritative.
import * as THREE from 'three'
import * as CANNON from 'cannon-es'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const AW = 1152, AH = 2048
const ANCHOR = [576, 1240]                     // art point where the world origin sits (the tray in front of the city)
const BASE = [3, 4, 1, 6, 2, 5]                // values on +x,-x,+y,-y,+z,-z (opposites sum to 7)
const OPP = [1, 0, 3, 2, 5, 4]
const NORM = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(a => new CANNON.Vec3(...a))
const B = { x0: -3.0, x1: 3.0, z0: -1.9, z1: 1.6 }  // invisible walls of the throwing area
const STEP = 1 / 60, HOLD_Y = 5.2, G = -42

function faceTexture(v) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')
  const bg = g.createRadialGradient(90, 80, 20, 128, 128, 190); bg.addColorStop(0, '#fbf3e1'); bg.addColorStop(.6, '#eadbb8'); bg.addColorStop(1, '#cdb78a')
  g.fillStyle = bg; g.fillRect(0, 0, 256, 256)
  g.strokeStyle = 'rgba(160,120,50,.35)'; g.lineWidth = 6; g.strokeRect(10, 10, 236, 236)
  const P = { 1: [[128, 128]], 2: [[70, 70], [186, 186]], 3: [[66, 66], [128, 128], [190, 190]], 4: [[70, 70], [186, 70], [70, 186], [186, 186]],
    5: [[66, 66], [190, 66], [128, 128], [66, 190], [190, 190]], 6: [[70, 60], [186, 60], [70, 128], [186, 128], [70, 196], [186, 196]] }[v]
  const r = v === 1 ? 34 : 25
  for (const [x, y] of P) {
    g.fillStyle = 'rgba(90,60,10,.45)'; g.beginPath(); g.arc(x + 2, y + 3, r + 3, 0, 7); g.fill()
    const pg = g.createRadialGradient(x - r * .35, y - r * .35, 2, x, y, r); pg.addColorStop(0, '#ffe08a'); pg.addColorStop(.35, '#c7861c'); pg.addColorStop(1, '#4a2c04')
    g.fillStyle = pg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill()
    g.strokeStyle = 'rgba(50,28,0,.85)'; g.lineWidth = 3; g.stroke()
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

export function createDice(host, { onClack, onLand, onPower } = {}) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .82; renderer.outputColorSpace = THREE.SRGBColorSpace
  const cv = renderer.domElement; cv.id = 'dice3d'; host.appendChild(cv)
  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture
  const camera = new THREE.PerspectiveCamera(22, 9 / 16, 10, 300)
  const EL = 46 * Math.PI / 180, DIST = 58
  camera.position.set(0, Math.sin(EL) * DIST, Math.cos(EL) * DIST); camera.lookAt(0, 0, 0)
  scene.add(new THREE.HemisphereLight(0xfff1d6, 0x1a2140, .4))
  const sun = new THREE.DirectionalLight(0xffe2a8, 2.4); sun.position.set(-5, 14, 7); sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 40 }); sun.shadow.radius = 4; sun.shadow.bias = -.0015
  scene.add(sun)
  const rim = new THREE.PointLight(0x7fd6ff, 18, 30); rim.position.set(4, 6, -5); scene.add(rim)
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .62 })); catcher.rotation.x = -Math.PI / 2; catcher.receiveShadow = true; scene.add(catcher)

  // glowing shockwave rings where a die hits the floor (as in the reference video)
  const ringGeo = new THREE.RingGeometry(.42, .5, 48), rings = []
  function ring(x, z, strong) {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: strong ? 0xffd27a : 0x7fe9ff, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }))
    m.rotation.x = -Math.PI / 2; m.position.set(x, .03, z); scene.add(m); rings.push({ m, t: 0 })
    if (strong) { const m2 = m.clone(); m2.material = m.material.clone(); m2.material.color.set(0xfff1c4); scene.add(m2); rings.push({ m: m2, t: -.08 }) }
  }
  function tickRings(dt) {
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.t += dt; const k = Math.max(0, r.t) / .55
      r.m.scale.setScalar(.6 + k * 2.6); r.m.material.opacity = Math.max(0, .95 * (1 - k))
      if (k >= 1) { scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1) }
    }
    return rings.length > 0
  }
  const MAT = {}; for (let v = 1; v <= 6; v++) MAT[v] = new THREE.MeshStandardMaterial({ map: faceTexture(v), roughness: .38, metalness: .02, envMapIntensity: .55 })
  const geo = new RoundedBoxGeometry(1, 1, 1, 5, .16)
  const world = makeWorld()
  const dice = [0, 1].map(i => {
    const mesh = new THREE.Mesh(geo, BASE.map(v => MAT[v])); mesh.castShadow = true; scene.add(mesh)
    const body = dieBody(); world.addBody(body)
    body.addEventListener('collide', e => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 2.2) onClack && onClack(Math.min(1, v / 14)) })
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
  let W = 1, H = 1
  function resize(w, h) {
    W = w; H = h; renderer.setSize(w, h, false); cv.style.width = w + 'px'; cv.style.height = h + 'px'
    camera.aspect = w / h; camera.setViewOffset(w, h, w / 2 - ANCHOR[0] / AW * w, h / 2 - ANCHOR[1] / AH * h, w, h); camera.updateProjectionMatrix()
    draw()
  }
  const draw = () => renderer.render(scene, camera)

  // ------- resting pose -------
  function rest(v1 = 5, v2 = 3) {
    world.gravity.set(0, G, 0)
    ;[[-.72, .5, .15, v1, .35], [.72, .5, -.2, v2, -.5]].forEach(([x, y, z, v, yaw], i) => {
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
    power = Math.min(1.2, power + p.distanceTo(last.p) / 14)
    if (power >= 1 && !full) { full = true; onPower && onPower() }
    vel.lerp(p.clone().sub(last.p).divideScalar(dt), .5); last = { p: p.clone(), t: now }; target.copy(p)
  }
  const OFF = [[-.56, 0, .05], [.56, .12, -.05]]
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
      b.velocity.set(vx * .45 + (Math.random() - .5) * 3 * e, -6 - 6 * e - Math.random() * 2, vz * .45 + (Math.random() - .5) * 2.5 * e)
      b.angularVelocity.set((Math.random() - .5) * 30 * e, (Math.random() - .5) * 20 * e, (Math.random() - .5) * 30 * e)
    })
    const sim = simulate(); track = sim; ti = 0; mode = 'fly'
    let res; landed = new Promise(r => res = r); track.res = res
    loop(); return sim.tops
  }
  function release() {
    if (mode !== 'hold') return null
    const v = vel.clone(); const sp = Math.hypot(v.x, v.z), max = 14
    if (sp > max) v.multiplyScalar(max / sp)
    return launch(v.x, v.z, power)
  }
  function throwAuto() {                     // tap on ROLL: the dice pop up, tumble for a moment and drop
    if (mode === 'fly') return null
    dice.forEach((d, i) => { d.body.wakeUp(); d.body.position.set(OFF[i][0] + (Math.random() - .5) * .3, HOLD_Y - .4 + i * .3, .2 + (Math.random() - .5) * .4); d.body.quaternion.setFromEuler(Math.random() * 6, Math.random() * 6, Math.random() * 6) })
    return launch((Math.random() - .5) * 8, (Math.random() - .5) * 6, .8)
  }
  function setResult(v1, v2) { if (!track) return; putValue(dice[0], track.tops[0], v1); putValue(dice[1], track.tops[1], v2) }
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
  return { resize, rest, grab, move, release, throwAuto, setResult, done, get mode() { return mode }, get power() { return power } }
}
