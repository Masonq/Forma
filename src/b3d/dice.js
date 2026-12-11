// Bone dice living in the altar bowl of the battle scene.
// Physics runs in "die units" (a die is 1×1×1) and is drawn scaled by S. A throw is simulated to the end at once and then
// played back; the server's numbers are painted onto whichever faces end up on top (setResult), so the roll looks natural
// and the result stays server-authoritative. After a roll the dice can fly into the three niches (toSlots), swap, be selected.
import * as THREE from 'three'
import * as CANNON from 'cannon-es'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { ALTAR, clampToBowl, canvas, normalFromHeight, rng } from './altar.js'

export const S = 0.56                           // die edge in world units (~1/8 of the bowl width)
const BASE = [3, 4, 1, 6, 2, 5]                // values on +x,-x,+y,-y,+z,-z (opposites sum to 7)
const OPP = [1, 0, 3, 2, 5, 4]
const NV = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
const NORM = NV.map(a => new CANNON.Vec3(...a))
const STEP = 1 / 60, SUB = 2, G = -42, HOLD_LIFT = 2.4

// ---------------- faces ----------------
const SK = 'M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z'
const PIPS = { 1: [[128, 128]], 2: [[72, 72], [184, 184]], 3: [[66, 66], [128, 128], [190, 190]], 4: [[72, 72], [184, 72], [72, 184], [184, 184]],
  5: [[66, 66], [190, 66], [128, 128], [66, 190], [190, 190]], 6: [[74, 62], [182, 62], [74, 128], [182, 128], [74, 194], [182, 194]] }
function faceSet(v, s) {
  const k = s / 256, col = canvas(s), g = col.getContext('2d'), hc = canvas(s), h = hc.getContext('2d'), ec = canvas(s), e = ec.getContext('2d')
  const r = rng(v * 9301 + 7)
  g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, s, s); h.fillStyle = '#bbb'; h.fillRect(0, 0, s, s); e.fillStyle = '#000'; e.fillRect(0, 0, s, s)
  for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,248,230' : '150,125,90'},${.04 + r() * .06})`; g.beginPath(); g.arc(r() * s, r() * s, (4 + r() * 18) * k, 0, 7); g.fill() }  // mottling ±6 %
  for (let i = 0; i < 5; i++) {   // veins
    g.strokeStyle = 'rgba(140,117,88,.35)'; g.lineWidth = (.8 + r() * 1.2) * k; g.beginPath()
    let x = r() * s, y = r() * s, a = r() * 6.28; g.moveTo(x, y)
    for (let j = 0; j < 14; j++) { a += (r() - .5) * .9; x += Math.cos(a) * 9 * k; y += Math.sin(a) * 9 * k; g.lineTo(x, y) } g.stroke()
  }
  for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(110,80,40,${.05 + r() * .08})`; g.fillRect(r() * s, r() * s, 1.2 * k, 1.2 * k) }
  const vg = g.createRadialGradient(s / 2, s / 2, s * .3, s / 2, s / 2, s * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(120,95,60,.38)'); g.fillStyle = vg; g.fillRect(0, 0, s, s)
  if (v === 1) {
    const p = new Path2D(SK), sc = 6.4 * k
    for (const [c, f] of [[g, '#2a1810'], [h, '#222'], [e, '#fff']]) { c.save(); c.translate(128 * k - 12 * sc, 128 * k - 12.4 * sc); c.scale(sc, sc); c.fillStyle = f; c.fill(p, 'evenodd'); c.restore() }
  } else for (const [x, y] of PIPS[v]) {
    const R = 20 * k, X = x * k, Y = y * k
    const pg = g.createRadialGradient(X - R * .3, Y - R * .35, 1, X, Y, R); pg.addColorStop(0, '#120a05'); pg.addColorStop(.7, '#2a1810'); pg.addColorStop(1, '#5d3c1c')
    g.fillStyle = pg; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill()
    const hg = h.createRadialGradient(X, Y, 0, X, Y, R * 1.1); hg.addColorStop(0, '#111'); hg.addColorStop(.85, '#333'); hg.addColorStop(1, '#bbb'); h.fillStyle = hg; h.beginPath(); h.arc(X, Y, R * 1.1, 0, 7); h.fill()
    e.fillStyle = '#fff'; e.beginPath(); e.arc(X, Y, R * .8, 0, 7); e.fill()
  }
  return { col, nor: normalFromHeight(hc, 5), em: ec }
}
const URLS = {}
export function faceURL(v) { return URLS[v] || (URLS[v] = faceSet(v, 128).col.toDataURL('image/png')) }

// cubic-bezier easing (css style)
function bez(x1, y1, x2, y2) {
  const A = (a, b) => 1 - 3 * b + 3 * a, B = (a, b) => 3 * b - 6 * a, C = a => 3 * a
  const f = (t, a, b) => ((A(a, b) * t + B(a, b)) * t + C(a)) * t, df = (t, a, b) => 3 * A(a, b) * t * t + 2 * B(a, b) * t + C(a)
  return x => { if (x <= 0) return 0; if (x >= 1) return 1; let t = x; for (let i = 0; i < 6; i++) { const d = df(t, x1, x2); if (Math.abs(d) < 1e-6) break; t -= (f(t, x1, x2) - x) / d } return f(Math.min(1, Math.max(0, t)), y1, y2) }
}
const E_FLY = bez(.3, .7, .2, 1), E_OUT = bez(.2, .8, .2, 1), E_IN = bez(.4, 0, 1, 1)

export function createDice({ scene, camera, dom, altar, quality = 'high', onClack, onLand, onClear, onRest, toScreen, n = 3 }) {
  const hi = quality === 'high'
  const disp = []; const D = o => (disp.push(o), o)
  const FS = quality === 'low' ? 128 : 256
  const FACES = {}; for (let v = 1; v <= 6; v++) { const f = faceSet(v, FS); FACES[v] = { map: D(new THREE.CanvasTexture(f.col)), nor: D(new THREE.CanvasTexture(f.nor)), em: D(new THREE.CanvasTexture(f.em)) }; FACES[v].map.colorSpace = THREE.SRGBColorSpace; for (const t of Object.values(FACES[v])) t.anisotropy = 4 }
  const geo = D(new RoundedBoxGeometry(1, 1, 1, hi ? 5 : 3, .08))
  const capGeo = D(new THREE.ConeGeometry(.17, .1, 3, 1)); capGeo.rotateX(Math.PI / 2)
  const GOLD = D(new THREE.MeshStandardMaterial({ color: '#c89a4a', metalness: 1, roughness: .35, emissive: '#5a3a10', emissiveIntensity: .25 }))
  const PIP = new THREE.Color('#ffb84d'), RIM = new THREE.Color('#ffd88a')
  function dieMat() {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .55, metalness: 0, normalScale: new THREE.Vector2(1, 1), emissive: PIP, emissiveIntensity: 0 })
    m.userData.rim = { value: 0 }
    m.onBeforeCompile = sh => {
      sh.uniforms.uRim = m.userData.rim
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uRim;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ float fr = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.5); totalEmissiveRadiance += vec3(1.0,.85,.54) * fr * uRim; }`)
    }
    return D(m)
  }
  // contact shadow blob (cheap, works on low quality without shadow maps)
  const blobTex = (() => { const c = canvas(64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return D(new THREE.CanvasTexture(c)) })()

  const grp = new THREE.Group(); grp.name = 'dice'; scene.add(grp)
  const dice = Array.from({ length: n }, (_, i) => {
    const mats = BASE.map(() => dieMat())
    const mesh = new THREE.Mesh(geo, mats); mesh.castShadow = true; mesh.receiveShadow = true
    const holder = new THREE.Group(); holder.add(mesh); holder.scale.setScalar(S); grp.add(holder)
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) { const cap = new THREE.Mesh(capGeo, GOLD); cap.position.set(sx * .44, sy * .44, sz * .44); cap.lookAt(sx * 2, sy * 2, sz * 2); mesh.add(cap) }
    const blob = new THREE.Mesh(D(new THREE.PlaneGeometry(1, 1)), D(new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: .6 })))
    blob.rotation.x = -Math.PI / 2; blob.renderOrder = 1; grp.add(blob)
    return { holder, mesh, mats, blob, body: null, map: BASE.slice(), glow: 0, glowT: 1, top: 2, pop: 0, lift: 0, vis: 1, slot: -1, sel: 0 }
  })
  const paint = d => d.mats.forEach((m, f) => { const F = FACES[d.map[f]]; if (m.map !== F.map) { m.map = F.map; m.normalMap = F.nor; m.emissiveMap = F.em; m.needsUpdate = true } })
  function putValue(d, k, v) {   // make face k show v, keeping opposite faces summing to 7
    const m = d.map, i = m.indexOf(v); if (i === k || i < 0) return
    const ko = OPP[k], io = OPP[i], a = m[k], ao = m[ko]
    m[k] = v; m[ko] = 7 - v; m[i] = a; m[io] = ao
  }
  const topFace = q => { let best = 0, by = -9; NORM.forEach((nn, i) => { const y = q.vmult(nn).y; if (y > by) { by = y; best = i } }); return best }
  const topFaceT = q => { let best = 0, by = -9; NV.forEach((a, i) => { const y = new THREE.Vector3(...a).applyQuaternion(q).y; if (y > by) { by = y; best = i } }); return best }

  // ---------------- physics ----------------
  function makeWorld() {
    const w = new CANNON.World({ gravity: new CANNON.Vec3(0, G, 0), allowSleep: true })
    w.defaultContactMaterial.friction = .28; w.defaultContactMaterial.restitution = .38
    w.defaultContactMaterial.contactEquationStiffness = 5e7; w.defaultContactMaterial.contactEquationRelaxation = 3
    w.solver.iterations = 14
    w.ground = altar.colliders(w, S)
    return w
  }
  const dieBody = () => new CANNON.Body({ mass: 1, shape: new CANNON.Box(new CANNON.Vec3(.5, .5, .5)), linearDamping: .06, angularDamping: .08, allowSleep: true, sleepSpeedLimit: .25, sleepTimeLimit: .2 })
  const world = makeWorld()
  dice.forEach(d => { d.body = dieBody(); world.addBody(d.body); d.body.addEventListener('collide', e => { if (mode !== 'hold') return; const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 3) onClack && onClack(Math.min(1, v / 18) * .6) }) })
  const { cx, cz } = ALTAR.bowl
  const U = v => v / S
  // a die may rest anywhere in the bowl except right under the near wall (the camera would not see it)
  const fitW = p => { clampToBowl(p, .42); const zMax = cz + ALTAR.bowl.b - .62; if (p[1] > zMax) p[1] = zMax; return p }
  const syncFromBody = () => dice.forEach(d => { d.holder.position.set(d.body.position.x * S, d.body.position.y * S, d.body.position.z * S); d.mesh.quaternion.copy(d.body.quaternion) })

  // ---------------- dust puffs ----------------
  const dustTex = (() => { const c = canvas(64), g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return D(new THREE.CanvasTexture(c)) })()
  const puffs = []
  function puff(x, y, z, k, cnt) {
    const nP = cnt || Math.round(3 + 5 * k) * (quality === 'low' ? .5 : 1)
    for (let i = 0; i < nP; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: dustTex, color: 0xb8a68a, transparent: true, opacity: .32 * (.5 + k), depthWrite: false }))
      const a = Math.random() * 6.28, sp = (.3 + Math.random() * .7) * S
      m.position.set(x + Math.cos(a) * .15, y + .04, z + Math.sin(a) * .15); m.scale.setScalar(.12); grp.add(m)
      puffs.push({ m, t: 0, life: .5 + Math.random() * .35, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: (.2 + Math.random() * .3) * S, s0: .1 + Math.random() * .08, o0: m.material.opacity })
    }
  }
  function tickPuffs(dt) {
    for (let i = puffs.length - 1; i >= 0; i--) {
      const r = puffs[i]; r.t += dt; const k = Math.min(1, r.t / r.life)
      r.m.position.x += r.vx * dt; r.m.position.z += r.vz * dt; r.m.position.y += r.vy * dt; r.vx *= .93; r.vz *= .93
      r.m.scale.setScalar(r.s0 * (1 + k * 2.2)); r.m.material.opacity = r.o0 * (1 - k) * (1 - k)
      if (k >= 1) { grp.remove(r.m); r.m.material.dispose(); puffs.splice(i, 1) }
    }
  }

  // ---------------- state ----------------
  let mode = 'rest', target = new THREE.Vector3(), last = null, vel = new THREE.Vector3(), power = 0, acc = 0
  let track = null, ti = 0, landed = Promise.resolve(), landRes = null, tweens = [], selected = -1, slotDie = [-1, -1, -1]
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hp = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), tmp = new THREE.Vector3()

  const RESTP = [[-1.05, .3, .35], [.1, -.2, -.3], [1.15, .25, .25]]
  function rest(vals = [5, 3, 6]) {
    world.gravity.set(0, G, 0); mode = 'rest'; track = null; tweens = []; selected = -1; slotDie = [-1, -1, -1]; altar.setSlotGlow(-1)
    dice.forEach((d, i) => {
      const [x, z, yaw] = RESTP[i % 3], v = vals[i] || 1
      d.body.position.set(U(x), .5, U(cz + z)); d.body.velocity.setZero(); d.body.angularVelocity.setZero()
      d.body.quaternion.setFromAxisAngle(new CANNON.Vec3(0, 1, 0), yaw); d.map = BASE.slice(); putValue(d, 2, v); paint(d); d.body.sleep()
      d.top = 2; d.glow = 0; d.glowT = 0; d.slot = -1; d.sel = 0; d.lift = 0; d.vis = 1; d.holder.visible = true; d.holder.scale.setScalar(S)
    })
    syncFromBody(); onRest && onRest()
  }

  function toWorld(x, y) {   // x, y — px relative to the stage host (same space as the anchors)
    const r = dom.getBoundingClientRect(); ndc.set(x / r.width * 2 - 1, -(y / r.height) * 2 + 1)
    hp.constant = -(ALTAR.RIM + 1.0)
    ray.setFromCamera(ndc, camera); if (!ray.ray.intersectPlane(hp, tmp)) return null
    const p = clampToBowl([tmp.x, tmp.z], .9); return new THREE.Vector3(U(p[0]), U(ALTAR.RIM + 1.0), U(p[1]))
  }
  function grab(x, y) {
    if (mode === 'fly' || mode === 'slots') return false
    if (dice.some(d => !d.holder.visible)) rest([1, 2, 3].map(() => 1 + Math.floor(Math.random() * 6)))
    mode = 'hold'; world.gravity.set(0, 0, 0); power = 0; tweens = []
    const p = toWorld(x, y); target.copy(p || new THREE.Vector3(U(cx), U(ALTAR.RIM + 1), U(cz)))
    last = { p: target.clone(), t: performance.now() }; vel.set(0, 0, 0)
    dice.forEach(d => { d.body.wakeUp(); d.body.velocity.set((Math.random() - .5) * 2, 11, (Math.random() - .5) * 2); d.glowT = 0 })
    return true
  }
  function move(x, y) {
    if (mode !== 'hold') return
    const p = toWorld(x, y); if (!p) return
    const now = performance.now(), dt = Math.max(8, now - last.t) / 1000
    power = Math.min(1.2, power + p.distanceTo(last.p) / 9)
    vel.lerp(p.clone().sub(last.p).divideScalar(dt), .5); last = { p: p.clone(), t: now }; target.copy(p)
  }
  const OFF = [[-.8, 0, .15], [.05, .25, -.3], [.85, .05, .2]]
  function holdForces(t) {
    dice.forEach((d, i) => {
      const b = d.body, o = OFF[i % 3], bob = Math.sin(t * 9 + i * 2) * .12 + Math.sin(t * 113 + i) * .05
      const k = 160, c = 14
      b.applyForce(new CANNON.Vec3((target.x + o[0] - b.position.x) * k - b.velocity.x * c, (target.y + o[1] + bob - b.position.y) * k - b.velocity.y * c, (target.z + o[2] - b.position.z) * k - b.velocity.z * c))
      const w = b.angularVelocity, want = 16 + power * 14, len = w.length() || 1; w.scale(.85 + .15 * want / len, w)
      w.x += (Math.random() - .5) * 6; w.y += (Math.random() - .5) * 4; w.z += (Math.random() - .5) * 6
    })
  }

  function simulate(act) {
    const w = makeWorld(), bodies = act.map(k => dice[k]).map(d => { const b = dieBody(); b.position.copy(d.body.position); b.quaternion.copy(d.body.quaternion); b.velocity.copy(d.body.velocity); b.angularVelocity.copy(d.body.angularVelocity); w.addBody(b); return b })
    const frames = []; let still = 0; const hits = [], floor = []
    bodies.forEach(b => b.addEventListener('collide', e => {
      const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 2.2) hits.push([frames.length, Math.min(1, v / 18)])
      if (e.body === w.ground && v > 3) floor.push([frames.length, b.position.x * S, b.position.z * S, Math.min(1, v / 16)])
    }))
    for (let s = 0; s < 108; s++) {   // at most 1.8 s of real rolling; then the dice are eased flat
      for (let k = 0; k < SUB; k++) w.step(STEP / SUB)
      frames.push(bodies.map(b => [b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w]))
      if (bodies.every(b => b.velocity.length() < .08 && b.angularVelocity.length() < .12)) { if (++still > 8) break } else still = 0
    }
    // settle flat on the top face, keep apart from each other and inside the visible part of the bowl
    const lastF = frames[frames.length - 1], tops = bodies.map(b => topFace(b.quaternion))
    const from = lastF.map(a => new THREE.Quaternion(a[3], a[4], a[5], a[6])), to = from.map((q, i) => {
      const nn = new THREE.Vector3(...NV[tops[i]]).applyQuaternion(q)
      return new THREE.Quaternion().setFromUnitVectors(nn, new THREE.Vector3(0, 1, 0)).multiply(q)
    })
    const P = lastF.map(a => fitW([a[0] * S, a[2] * S])), MIN = 1.55 * S
    for (let it = 0; it < 80; it++) {
      let moved = false
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        let dx = P[j][0] - P[i][0], dz = P[j][1] - P[i][1], d = Math.hypot(dx, dz)
        if (d >= MIN) continue
        if (d < 1e-4) { dx = (j - i) * .01; dz = 0; d = Math.abs(dx) }
        const k = (MIN - d) / 2 / d + .002; P[i][0] -= dx * k; P[i][1] -= dz * k; P[j][0] += dx * k; P[j][1] += dz * k; moved = true
      }
      P.forEach(fitW); if (!moved) break
    }
    const far = lastF.map((a, i) => Math.hypot(P[i][0] - a[0] * S, P[i][1] - a[2] * S) / S + Math.abs(a[1] - .5))
    if (from.some((q, i) => q.angleTo(to[i]) > .02) || far.some(v => v > .02)) {
      const N = 15
      for (let k = 1; k <= N; k++) {
        const e = 1 - Math.pow(1 - k / N, 3)
        frames.push(lastF.map((a, i) => { const q = from[i].clone().slerp(to[i], e), hop = Math.min(.6, far[i] * .3) * Math.sin(Math.PI * k / N), px = P[i][0] / S, pz = P[i][1] / S
          return [a[0] + (px - a[0]) * e, Math.max(.5, a[1] + (.5 - a[1]) * e + hop), a[2] + (pz - a[2]) * e, q.x, q.y, q.z, q.w] }))
      }
    }
    return { frames, tops, hits, floor }
  }
  function launch(vx, vz, pw, act = dice.map((_, i) => i)) {
    world.gravity.set(0, G, 0)
    const e = .75 + .45 * Math.min(1, pw)
    act.map(k => dice[k]).forEach(d => {
      const b = d.body
      b.velocity.set(vx + (Math.random() - .5) * 3 * e, 1 + 2 * e - Math.random() * 3, vz + (Math.random() - .5) * 2.4 * e)
      const ax = new CANNON.Vec3(Math.random() - .5, Math.random() - .5, Math.random() - .5); ax.normalize(); ax.scale((28 + Math.random() * 16) * e, ax); b.angularVelocity.copy(ax)
    })
    const sim = simulate(act); track = sim; track.act = act; ti = 0; acc = 0; mode = 'fly'
    landed = new Promise(r => landRes = r)
    const tops = dice.map(d => topFaceT(d.mesh.quaternion))
    act.forEach((k, j) => { tops[k] = sim.tops[j]; dice[k].slot = -1 })
    track.tops = tops
    return tops
  }
  function release() {
    if (mode !== 'hold') return null
    slotDie = [-1, -1, -1]; dice.forEach(d => { d.slot = -1 })
    const v = vel.clone().multiplyScalar(.9), sp = Math.hypot(v.x, v.z), max = 16
    if (sp > max) v.multiplyScalar(max / sp)
    if (sp < 5) { const dir = target.x > U(cx) ? -1 : 1; v.x += dir * (6 + Math.random() * 3) }
    return launch(v.x, v.z, power)
  }
  // throwAuto({ keep }) — keep[k] = true leaves die k where it is (in its niche); the others are rolled again
  function throwAuto(o = {}) {
    if (mode === 'fly' || mode === 'hold') return null
    const keep = o.keep || [], act = dice.map((_, k) => k).filter(k => !keep[k]); if (!act.length) return null
    const fromSlots = mode === 'slots'
    const dir = Math.random() < .5 ? 1 : -1
    selected = -1; altar.setSlotGlow(-1)
    tweens = tweens.filter(t => keep[dice.indexOf(t.d)])
    dice.forEach(d => { d.sel = 0 })
    act.forEach((k, j) => {
      const d = dice[k]
      if (fromSlots) slotDie = slotDie.map(x => x === k ? -1 : x)
      const wasIn = fromSlots && d.holder.visible && d.slot >= 0
      d.holder.visible = true; d.vis = 1; d.slot = -1; d.lift = 0; d.glowT = 0; d.holder.scale.setScalar(S)
      d.body.wakeUp(); d.body.velocity.setZero(); d.body.angularVelocity.setZero()
      if (wasIn) {   // hop out of the niche straight up into the bowl
        const p = clampToBowl([d.holder.position.x, d.holder.position.z], .7)
        d.body.position.set(U(p[0]), 3.2 + j * .3, U(p[1])); d.body.quaternion.copy(d.mesh.quaternion)
      } else {
        d.body.position.set(U(cx) - dir * (2.9 - j * .75) + (Math.random() - .5) * .2, 2.2 + j * .5 + Math.random() * .4, U(cz) + (j - 1) * .55 + (Math.random() - .5) * .2)
        d.body.quaternion.setFromEuler(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28)
      }
    })
    if (!fromSlots) slotDie = [-1, -1, -1]
    if (fromSlots) return launch((Math.random() - .5) * 8, -6 - Math.random() * 3, .8, act)
    return launch(dir * (11 + Math.random() * 4), (Math.random() - .5) * 3, .9, act)
  }
  function setResult(vals) {
    if (!track) return
    dice.forEach((d, i) => { if (vals[i]) { putValue(d, track.tops[i], vals[i]); paint(d) } })
  }
  const doneFn = () => landed
  doneFn.then = (a, b) => landed.then(a, b)

  // ---------------- slots ----------------
  const slotPos = s => { const q = ALTAR.slots[s]; return new THREE.Vector3(q.x, q.y + S / 2, q.z) }
  function slotQuat(d, s) {   // keep the current top face up, yaw square with the niche
    const q = d.mesh.quaternion, top = topFaceT(q)
    const nn = new THREE.Vector3(...NV[top]).applyQuaternion(q)
    const flat = new THREE.Quaternion().setFromUnitVectors(nn, new THREE.Vector3(0, 1, 0)).multiply(q)
    // remove yaw: find angle of a side face around Y and snap to the slot rotation
    const side = NV.findIndex((a, i) => i !== top && i !== OPP[top])
    const sv = new THREE.Vector3(...NV[side]).applyQuaternion(flat), yaw = Math.atan2(sv.x, sv.z)
    const dy = ALTAR.slots[s].rot - yaw, delta = dy - Math.round(dy / (Math.PI / 2)) * (Math.PI / 2)
    return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), delta).multiply(flat)
  }
  function flyTo(k, s, { delay = 0, dur = .52, h = 1.4, side = 0, land = true } = {}) {
    const d = dice[k], p0 = d.holder.position.clone(), p1 = slotPos(s), q0 = d.mesh.quaternion.clone(), q1 = slotQuat(d, s)
    const mid = p0.clone().lerp(p1, .5); mid.y = Math.max(p0.y, p1.y) + h; mid.z += side
    d.slot = s
    tweens.push({ d, t: -delay, dur, fn: e => {
      const a = E_FLY(e), ia = 1 - a
      d.holder.position.set(ia * ia * p0.x + 2 * ia * a * mid.x + a * a * p1.x, ia * ia * p0.y + 2 * ia * a * mid.y + a * a * p1.y + .1 * a, ia * ia * p0.z + 2 * ia * a * mid.z + a * a * p1.z)
      const r = Math.min(1, Math.max(0, (e - .4) / .6)); d.mesh.quaternion.copy(q0).slerp(q1, E_OUT(r))
    }, end: () => {
      if (land) {
        tweens.push({ d, t: 0, dur: .09, fn: e => { d.holder.position.y = p1.y + .1 * (1 - E_OUT(e)) }, end: () => {
          puff(p1.x, ALTAR.RIM - .02, p1.z, .5, quality === 'low' ? 3 : 6); altar.flashSlot(s); onClack && onClack(.45); d.glowT = 0
        } })
      }
    } })
  }
  function toSlots(order, vals) {
    if (mode === 'fly' || mode === 'hold') return
    mode = 'slots'; tweens = []; selected = -1; altar.setSlotGlow(-1)
    slotDie = [-1, -1, -1]
    order.forEach((k, s) => {
      if (k == null || k < 0 || !dice[k]) return
      const d = dice[k]
      if (!d.holder.visible || d.vis < .99) { d.holder.position.set(cx + (k - 1) * .7, S / 2, cz); d.holder.scale.setScalar(S) }
      d.holder.visible = true; d.vis = 1
      if (vals && vals[k]) { putValue(d, topFaceT(d.mesh.quaternion), vals[k]); paint(d) }
      slotDie[s] = k; flyTo(k, s, { delay: .09 * s })
    })
  }
  function swap(s1, s2) {
    const a = slotDie[s1], b = slotDie[s2]; if (s1 === s2) return
    slotDie[s1] = b; slotDie[s2] = a
    tweens = tweens.filter(t => t.d !== dice[a] && t.d !== dice[b])
    if (a >= 0) flyTo(a, s2, { dur: .38, h: .8, side: -.35 })
    if (b >= 0) flyTo(b, s1, { dur: .38, h: .55, side: .35 })
    if (selected === s1 || selected === s2) select(selected)
  }
  function select(s) {
    selected = s == null ? -1 : s; altar.setSlotGlow(selected, selected >= 0)
    dice.forEach((d, k) => { d.sel = (selected >= 0 && slotDie[selected] === k) ? 1 : 0 })
  }
  function clear() {
    if (mode === 'hold') return
    track = null; tweens = []; selected = -1; altar.setSlotGlow(-1)
    dice.forEach(d => {
      const y0 = d.holder.position.y
      tweens.push({ d, t: 0, dur: .3, fn: e => { const k = E_IN(e); d.holder.position.y = y0 - .4 * k; d.holder.scale.setScalar(S * (1 - .6 * k)); d.vis = 1 - k }, end: () => { d.holder.visible = false; d.vis = 0 } })
    })
    mode = 'rest'; slotDie = [-1, -1, -1]; onClear && onClear()
  }
  function screenPos(k) {
    if (k == null) return dice.map((_, i) => screenPos(i))
    const d = dice[k]; return d ? toScreen(d.holder.position) : { x: 0, y: 0 }
  }

  // ---------------- per frame ----------------
  function update(dt, t) {
    if (mode === 'hold') {
      acc += dt; let guard = 0
      while (acc >= STEP && guard++ < 4) { holdForces(t); world.step(STEP); acc -= STEP }
      acc = Math.min(acc, STEP)
      syncFromBody()
    } else if (mode === 'fly' && track) {
      acc += dt; let k = Math.floor(acc / STEP); acc -= k * STEP
      while (k-- > 0 && ti < track.frames.length) {
        for (const [f, v] of track.hits) if (f === ti) onClack && onClack(v)
        for (const [f, x, z, st] of track.floor) if (f === ti) puff(x, 0, z, st)
        ti++
      }
      const f = track.frames[Math.min(ti, track.frames.length - 1)], act = track.act
      act.forEach((k, i) => { const d = dice[k], a = f[i]; d.holder.position.set(a[0] * S, a[1] * S, a[2] * S); d.mesh.quaternion.set(a[3], a[4], a[5], a[6]) })
      if (ti >= track.frames.length) {
        act.forEach((k, i) => { const d = dice[k], a = f[i]; d.body.position.set(a[0], a[1], a[2]); d.body.quaternion.set(a[3], a[4], a[5], a[6]); d.body.velocity.setZero(); d.body.angularVelocity.setZero(); d.body.sleep(); d.glowT = 0; d.pop = 1 })
        mode = 'rest'; const r = landRes; landRes = null; track.done = true; onLand && onLand(); r && r()
      }
    }
    // tweens
    for (let i = 0; i < tweens.length; i++) {
      const tw = tweens[i]; tw.t += dt; if (tw.t < 0) continue
      const e = Math.min(1, tw.t / tw.dur); tw.fn(e)
      if (e >= 1) { tweens.splice(i--, 1); tw.end && tw.end() }
    }
    if (mode === 'slots' && !tweens.length && dice.every(d => d.slot >= 0 || !d.holder.visible)) { /* idle in slots */ }
    tickPuffs(dt)
    // glow of the top face: 0 -> .6 in 80 ms, down to .25 over 520 ms; selection rim and lift
    dice.forEach(d => {
      d.glowT += dt
      const g = d.glowT < .08 ? d.glowT / .08 * .6 : d.glowT < .6 ? .6 - (d.glowT - .08) / .52 * .35 : .25
      const showGlow = mode !== 'hold' && !(mode === 'fly')
      const top = topFaceT(d.mesh.quaternion)
      d.mats.forEach((m, f) => { m.emissiveIntensity = (showGlow && f === top) ? g : 0; m.userData.rim.value += ((d.sel ? .6 : 0) - m.userData.rim.value) * Math.min(1, dt * 10) })
      d.pop = Math.max(0, d.pop - dt / .15)
      if (d.vis > .99 && d.holder.visible) d.holder.scale.setScalar(S * (1 + .04 * d.pop))
      const wantLift = d.sel ? .12 + Math.sin(t * 4) * .02 : 0; d.lift += (wantLift - d.lift) * Math.min(1, dt * 10)
      d.mesh.position.y = d.lift / S
      // contact blob follows the die on the surface below it
      const p = d.holder.position, inSlot = d.slot >= 0 && mode === 'slots', baseY = inSlot ? ALTAR.RIM - ALTAR.SLOT_DEPTH : 0
      const hgt = Math.max(0, p.y - baseY - S / 2)
      d.blob.visible = d.holder.visible; d.blob.position.set(p.x, baseY + .006, p.z); d.blob.scale.setScalar(S * (1.5 + hgt * .8)); d.blob.material.opacity = .55 * d.vis / (1 + hgt * 2)
    })
  }
  function setQuality(q) { dice.forEach(d => { d.mesh.castShadow = q !== 'low' }) }
  function dispose() { scene.remove(grp); puffs.forEach(p => p.m.material.dispose()); disp.forEach(o => o.dispose && o.dispose()); dice.forEach(d => d.mats.forEach(m => m.dispose())) }

  rest([5, 3, 6])
  return {
    get mode() { return mode }, get power() { return power }, get done() { return doneFn },
    rest, grab, move, release, throwAuto, setResult, toSlots, swap, select, clear, screenPos,
    get slots() { return slotDie.slice() }, update, setQuality, dispose, faceURL,
  }
}
