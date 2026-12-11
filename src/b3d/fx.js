// Эффекты боя в 3D-сцене: удары, криты, разрезы, лечение, щит, яд, смерть, надписи, удар по игроку.
// Всё на пулах (частицы, ленты, щиты, надписи) — без создания объектов на каждый эффект.
import * as THREE from 'three'
import { PART_VERT, PART_ADD_FRAG, PART_ALPHA_FRAG, SLASH_FRAG, SHIELD_FRAG, OVER_FRAG, TEXT_FRAG } from './shaders/fx.js'
import { RING_VERT } from './shaders/ring.js'
import { F_TXT, fontsReady } from './shaders/glyphs.js'

const FEET_Y = -1.5
const OUT = s => s.replace(/}\s*$/, '#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}')
const R = (a, b) => a + Math.random() * (b - a)
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v
const easeOut = t => 1 - Math.pow(1 - t, 3)
const C = h => new THREE.Color(h)

const COL = {
  fireCore: C('#fff1c9'), fire: C('#ffa040'), fireDeep: C('#c8461a'), ember: C('#ff7a2a'),
  blood: C('#9a1520'), bloodDark: C('#3a080c'), bloodHot: C('#ff5a4a'),
  heal: C('#5fcf86'), healGlow: C('#b6f5c8'), armor: C('#7fa6c9'), armorGlow: C('#cfe3f5'),
  poison: C('#8fbf3a'), poisonDeep: C('#3d5a12'), poisonSmoke: C('#2b3d10'),
  ash: C('#4a4450'), ashDark: C('#1b1720'), violet: C('#8b4ddb'), violetCore: C('#d9b8ff'), white: C('#fff6ea'),
}

// ---------- пул частиц ----------
function makePool(cap, additive) {
  const base = new THREE.PlaneGeometry(1, 1)
  const g = new THREE.InstancedBufferGeometry()
  g.index = base.index; g.setAttribute('position', base.getAttribute('position'))
  const aPos = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3)
  const aVel = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3)
  const aCol = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4)
  const aMisc = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4)
  ;[aPos, aVel, aCol, aMisc].forEach(a => a.setUsage(THREE.DynamicDrawUsage))
  g.setAttribute('iPos', aPos); g.setAttribute('iVel', aVel); g.setAttribute('iCol', aCol); g.setAttribute('iMisc', aMisc)
  g.instanceCount = 0
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } }, vertexShader: PART_VERT, fragmentShader: OUT(additive ? PART_ADD_FRAG : PART_ALPHA_FRAG),
    transparent: true, depthWrite: false,
    ...(additive ? { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor } : {}),
  })
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = additive ? 6 : 5
  const P = {
    cap, mesh, n: 0, base,
    p: new Float32Array(cap * 3), v: new Float32Array(cap * 3), life: new Float32Array(cap), max: new Float32Array(cap),
    s0: new Float32Array(cap), s1: new Float32Array(cap), c0: new Float32Array(cap * 3), c1: new Float32Array(cap * 3),
    a0: new Float32Array(cap), drag: new Float32Array(cap), grav: new Float32Array(cap), str: new Float32Array(cap),
    seed: new Float32Array(cap), rot: new Float32Array(cap), flick: new Float32Array(cap), wob: new Float32Array(cap), delay: new Float32Array(cap),
  }
  return P
}

export function createFx(scene, camera, opts = {}) {
  const quality = opts.quality === 'auto' ? 'high' : (opts.quality || 'high')
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const low = quality === 'low' || reduced
  const K = low ? .4 : quality === 'medium' ? .75 : 1          // множитель количества частиц
  const root = new THREE.Group(); root.name = 'fx'; scene.add(root)
  const add = makePool(low ? 500 : 1100, true), alp = makePool(low ? 260 : 600, false)
  root.add(add.mesh, alp.mesh)
  const tweens = []
  let time = 0, timeScale = 1, stopT = 0
  const tv = new THREE.Vector3(), tq = new THREE.Quaternion()

  const foePos = i => (i === 'me' ? opts.mePos?.() : opts.foePos?.(i)) || (i === 'me' ? new THREE.Vector3(0, 0.6, 2.5) : new THREE.Vector3(0, 1.5, -7))
  const foeSize = i => (i === 'me' ? 2 : opts.foes?.size?.(i) ?? opts.foeSize?.(i) ?? 2.6)
  const shake = p => { const k = low ? .3 : 1; opts.shake?.(Math.min(.35, p) * k) }
  const flare = (m, ms, col) => opts.flare?.(m, ms, col)

  // ---------- частицы ----------
  // o: pos, spread (радиус или [x,y,z]), dir ('sphere'|'up'|'cam'), speed [a,b], vel (Vector3 добавка), life [a,b], size [a,b], grow, c0, c1, alpha, grav, drag, stretch, flick, wob, smoke, delay [a,b]
  const camDir = new THREE.Vector3()
  function emit(pool, n, o) {
    n = Math.max(1, Math.round(n * K))
    camera.getWorldPosition(camDir)
    for (let q = 0; q < n; q++) {
      const k = pool.n; pool.n = (pool.n + 1) % pool.cap
      const sp = o.spread ?? 0
      let ox, oy, oz
      if (Array.isArray(sp)) { ox = R(-sp[0], sp[0]); oy = R(-sp[1], sp[1]); oz = R(-sp[2], sp[2]) }
      else { const u = Math.random() * 6.283, v = Math.acos(R(-1, 1)), r = sp * Math.cbrt(Math.random()); ox = r * Math.sin(v) * Math.cos(u); oy = r * Math.cos(v); oz = r * Math.sin(v) * Math.sin(u) }
      pool.p[k * 3] = o.pos.x + ox; pool.p[k * 3 + 1] = o.pos.y + oy; pool.p[k * 3 + 2] = o.pos.z + oz
      let dx, dy, dz
      const u = Math.random() * 6.283, cz = R(-1, 1), sr = Math.sqrt(1 - cz * cz)
      dx = sr * Math.cos(u); dy = sr * Math.sin(u); dz = cz
      if (o.dir === 'up') { dx *= .35; dz *= .35; dy = Math.abs(dy) * .6 + .8 }
      else if (o.dir === 'cam') {   // полусфера к камере
        tv.set(camDir.x - o.pos.x, camDir.y - o.pos.y, camDir.z - o.pos.z).normalize()
        const d = dx * tv.x + dy * tv.y + dz * tv.z
        if (d < 0) { dx -= 2 * d * tv.x; dy -= 2 * d * tv.y; dz -= 2 * d * tv.z }
        dy = dy * .8 + .25
      } else if (o.dir === 'ring') { dy = R(-.1, .3); const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l }
      const s = R(...(o.speed || [0, 0]))
      pool.v[k * 3] = dx * s + (o.vel?.x || 0); pool.v[k * 3 + 1] = dy * s + (o.vel?.y || 0); pool.v[k * 3 + 2] = dz * s + (o.vel?.z || 0)
      pool.max[k] = R(...(o.life || [.5, 1])); pool.life[k] = 0
      pool.delay[k] = o.delay ? R(...o.delay) : 0
      pool.s0[k] = R(...(o.size || [.1, .2])); pool.s1[k] = pool.s0[k] * (o.grow ?? 1)
      const c0 = o.c0 || COL.fire, c1 = o.c1 || c0, jit = o.jit ?? 0
      const j = 1 + R(-jit, jit)
      pool.c0[k * 3] = c0.r * j; pool.c0[k * 3 + 1] = c0.g * j; pool.c0[k * 3 + 2] = c0.b * j
      pool.c1[k * 3] = c1.r; pool.c1[k * 3 + 1] = c1.g; pool.c1[k * 3 + 2] = c1.b
      pool.a0[k] = o.alpha ?? 1; pool.grav[k] = o.grav ?? 0; pool.drag[k] = o.drag ?? 0; pool.str[k] = o.stretch ?? 0
      pool.seed[k] = o.smoke ? .6 + Math.random() * .4 : Math.random() * .4; pool.rot[k] = Math.random() * 6.28
      pool.flick[k] = o.flick ?? 0; pool.wob[k] = o.wob ?? 0
    }
  }
  function stepPool(P, dt) {
    const g = P.mesh.geometry
    const aP = g.attributes.iPos.array, aV = g.attributes.iVel.array, aC = g.attributes.iCol.array, aM = g.attributes.iMisc.array
    let alive = 0
    for (let k = 0; k < P.cap; k++) {
      if (P.max[k] <= 0) { aM[k * 4] = 0; aC[k * 4 + 3] = 0; continue }
      if (P.delay[k] > 0) { P.delay[k] -= dt; aM[k * 4] = 0; aC[k * 4 + 3] = 0; alive = k + 1; continue }
      P.life[k] += dt
      const t = P.life[k] / P.max[k]
      if (t >= 1) { P.max[k] = 0; aM[k * 4] = 0; aC[k * 4 + 3] = 0; continue }
      alive = k + 1
      const dr = Math.exp(-P.drag[k] * dt)
      P.v[k * 3] *= dr; P.v[k * 3 + 1] = P.v[k * 3 + 1] * dr + P.grav[k] * dt; P.v[k * 3 + 2] *= dr
      if (P.wob[k]) { P.v[k * 3] += Math.sin(time * 5 + k) * P.wob[k] * dt; P.v[k * 3 + 2] += Math.cos(time * 4.3 + k) * P.wob[k] * dt * .5 }
      P.p[k * 3] += P.v[k * 3] * dt; P.p[k * 3 + 1] += P.v[k * 3 + 1] * dt; P.p[k * 3 + 2] += P.v[k * 3 + 2] * dt
      aP[k * 3] = P.p[k * 3]; aP[k * 3 + 1] = P.p[k * 3 + 1]; aP[k * 3 + 2] = P.p[k * 3 + 2]
      aV[k * 3] = P.v[k * 3]; aV[k * 3 + 1] = P.v[k * 3 + 1]; aV[k * 3 + 2] = P.v[k * 3 + 2]
      const ct = Math.min(1, t * 1.4)
      aC[k * 4] = P.c0[k * 3] + (P.c1[k * 3] - P.c0[k * 3]) * ct
      aC[k * 4 + 1] = P.c0[k * 3 + 1] + (P.c1[k * 3 + 1] - P.c0[k * 3 + 1]) * ct
      aC[k * 4 + 2] = P.c0[k * 3 + 2] + (P.c1[k * 3 + 2] - P.c0[k * 3 + 2]) * ct
      let a = P.a0[k] * Math.min(1, t / .08) * (1 - t) * (1 - t * .3)
      if (P.flick[k]) a *= 1 - P.flick[k] * (.5 + .5 * Math.sin(time * 60 + k * 1.7))
      aC[k * 4 + 3] = a
      aM[k * 4] = P.s0[k] + (P.s1[k] - P.s0[k]) * easeOut(t); aM[k * 4 + 1] = P.str[k]; aM[k * 4 + 2] = P.seed[k]; aM[k * 4 + 3] = P.rot[k] + time * (P.seed[k] - .7) * .6
    }
    g.instanceCount = alive
    if (alive) { g.attributes.iPos.needsUpdate = g.attributes.iVel.needsUpdate = g.attributes.iCol.needsUpdate = g.attributes.iMisc.needsUpdate = true }
  }

  // ---------- ленты разрезов ----------
  const SEG = 32
  const slashes = []
  for (let k = 0; k < 6; k++) {
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array((SEG + 1) * 2 * 3), uv = new Float32Array((SEG + 1) * 2 * 2), idx = []
    for (let s = 0; s <= SEG; s++) { uv[s * 4] = s / SEG; uv[s * 4 + 1] = 0; uv[s * 4 + 2] = s / SEG; uv[s * 4 + 3] = 1; if (s < SEG) { const a = s * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx)
    const mat = new THREE.ShaderMaterial({
      uniforms: { uP: { value: 0 }, uFade: { value: 1 }, uSeed: { value: k * 3.1 }, uCore: { value: COL.fireCore.clone() }, uGlow: { value: COL.ember.clone() } },
      vertexShader: RING_VERT, fragmentShader: OUT(SLASH_FRAG), transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    })
    const m = new THREE.Mesh(geo, mat); m.visible = false; m.frustumCulled = false; m.renderOrder = 7
    root.add(m); slashes.push({ m, busy: false })
  }
  function shapeSlash(sl, len, width, bow, ang) {
    const a = sl.m.geometry.attributes.position.array
    const ca = Math.cos(ang), sa = Math.sin(ang)
    for (let s = 0; s <= SEG; s++) {
      const u = s / SEG, x = (u - .5) * len, yb = Math.sin(Math.PI * u) * bow
      const px = x * ca - yb * sa, py = x * sa + yb * ca
      // нормаль ленты
      const dx = ca, dy = sa, nx = -dy, ny = dx
      const w = width * .5
      a[s * 6] = px - nx * w; a[s * 6 + 1] = py - ny * w; a[s * 6 + 2] = 0
      a[s * 6 + 3] = px + nx * w; a[s * 6 + 4] = py + ny * w; a[s * 6 + 5] = 0
    }
    sl.m.geometry.attributes.position.needsUpdate = true
    sl.m.geometry.computeBoundingSphere()
  }

  // ---------- щиты ----------
  const shields = []
  for (let k = 0; k < 3; k++) {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uA: { value: 0 }, uRev: { value: 0 }, uTime: { value: 0 }, uCol: { value: COL.armor.clone() }, uCore: { value: COL.armorGlow.clone() } },
      vertexShader: RING_VERT, fragmentShader: OUT(SHIELD_FRAG), transparent: true, depthWrite: false, depthTest: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    })
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.visible = false; m.renderOrder = 7
    root.add(m); shields.push({ m, busy: false })
  }

  // ---------- экранная плоскость ----------
  const overMat = new THREE.ShaderMaterial({
    uniforms: { uRed: { value: 0 }, uWhite: { value: 0 }, uGhost: { value: 0 }, uTime: { value: 0 }, uAspect: { value: 16 / 9 } },
    vertexShader: RING_VERT, fragmentShader: OVER_FRAG.replace(/}\s*$/, '#include <colorspace_fragment>\n}'), transparent: true, depthWrite: false, depthTest: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, toneMapped: false,
  })
  const over = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), overMat); over.renderOrder = 999; over.frustumCulled = false; over.visible = false
  root.add(over)
  const ov = { red: 0, redT: -1, white: 0, whiteT: -1, ghost: 0, ghostT: -1 }

  // ---------- надписи ----------
  const texts = []
  for (let k = 0; k < 2; k++) {
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 320
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false
    const mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: tex }, uRev: { value: 0 }, uA: { value: 0 } }, vertexShader: RING_VERT, fragmentShader: OUT(TEXT_FRAG),
      transparent: true, depthWrite: false, depthTest: false, toneMapped: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    })
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.visible = false; m.renderOrder = 998
    root.add(m); texts.push({ m, cv, tex, busy: false, t: 0 })
  }
  const TONES = {
    gold: { top: '#fff3cf', mid: '#f0c870', bot: '#c8913e', glow: 'rgba(255,150,50,.55)', stroke: '#2a1608' },
    blood: { top: '#ffb09a', mid: '#ff5a4a', bot: '#b0222c', glow: 'rgba(199,49,59,.7)', stroke: '#2a0a0a' },
    ghost: { top: '#eef0ff', mid: '#b9c0f2', bot: '#8b93d6', glow: 'rgba(139,77,219,.6)', stroke: '#140c24' },
  }
  function paintText(T, str, tone) {
    const x = T.cv.getContext('2d'), W = T.cv.width, H = T.cv.height
    x.clearRect(0, 0, W, H)
    const lines = String(str).split('\n').slice(0, 2)
    let fs = lines.length > 1 ? 104 : 124
    const font = s => `700 ${s}px ${F_TXT}`
    x.font = font(fs)
    const maxW = W * .9
    const wMax = Math.max(...lines.map(l => x.measureText(l).width))
    if (wMax > maxW) { fs *= maxW / wMax; x.font = font(fs) }
    const lh = fs * 1.12, total = lh * lines.length
    const tn = TONES[tone] || TONES.gold
    x.textAlign = 'center'; x.textBaseline = 'middle'
    let textW = 0
    lines.forEach((l, j) => {
      const y = H / 2 - total / 2 + lh * (j + .5) + fs * .04
      textW = Math.max(textW, x.measureText(l).width)
      x.save(); x.shadowColor = tn.glow; x.shadowBlur = 34; x.fillStyle = tn.mid; x.globalAlpha = .9; x.fillText(l, W / 2, y); x.restore()
      x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = tn.stroke; x.globalAlpha = .85; x.strokeText(l, W / 2, y); x.globalAlpha = 1
      const gr = x.createLinearGradient(0, y - fs * .45, 0, y + fs * .45)
      gr.addColorStop(0, tn.top); gr.addColorStop(.5, tn.mid); gr.addColorStop(1, tn.bot)
      x.fillStyle = gr; x.fillText(l, W / 2, y)
    })
    T.tex.needsUpdate = true
    return { lines: lines.length, chars: Math.max(...lines.map(l => l.length)), w: Math.min(1, (textW + 80) / W) }
  }

  // ---------- твины ----------
  const tween = (dur, fn, done) => { tweens.push({ t: 0, dur, fn, done }) }
  const spawner = (dur, every, fn) => { let acc = 0; tween(dur, (p, dt) => { acc += dt; while (acc >= every) { acc -= every; fn(p) } }) }

  // ---------- эффекты ----------
  function hitMe(dmg, o) {
    ov.redT = 0; ov.redPow = o.crit ? 1.25 : 1
    shake(o.crit ? .3 : .2)
    if (o.crit) { ov.whiteT = 0 }
  }

  function hit(i, dmg = 0, o = {}) {
    if (i === 'me') return hitMe(dmg, o)
    const crit = !!o.crit
    const P = foePos(i).clone(); P.z += .25
    const sz = foeSize(i)
    opts.foes?.hit?.(i, crit)
    // вспышка
    emit(add, 1, { pos: P, size: [crit ? 3.6 : 2.4, crit ? 3.6 : 2.4], grow: 1.4, life: [crit ? .22 : .16, crit ? .22 : .16], c0: COL.fireCore, c1: COL.fire, alpha: crit ? 1.4 : 1 })
    emit(add, 1, { pos: P, size: [sz * 1.2, sz * 1.2], grow: 1.2, life: [.35, .35], c0: COL.ember, c1: COL.fireDeep, alpha: .35 })
    // искры
    emit(add, crit ? 40 : 18, { pos: P, spread: .25, dir: 'cam', speed: crit ? [5, 11] : [4, 8], life: [.3, .7], size: [.05, .1], c0: COL.fireCore, c1: COL.fireDeep, grav: -9, drag: 2.2, stretch: .06, flick: .4 })
    // кровь
    const nb = Math.min(40, 8 + dmg * 1.2) * (crit ? 1.5 : 1)
    emit(alp, nb, { pos: P, spread: .3, dir: 'cam', speed: [1.5, crit ? 6 : 4.5], life: [.45, .9], size: [.07, .17], c0: COL.blood, c1: COL.bloodDark, grav: -8, drag: 1.5, jit: .25, alpha: .95 })
    emit(alp, crit ? 5 : 3, { pos: P, spread: .35, speed: [.3, .8], life: [.6, 1], size: [.6, 1], grow: 2.2, c0: COL.blood, c1: COL.bloodDark, alpha: .4, smoke: true, drag: 2 })
    if (crit) {
      emit(add, 2, { pos: P, size: [.2, .2], grow: 30, life: [.25, .3], c0: COL.fireCore, c1: COL.fire, alpha: .5 })
      shake(.35); flare(2.2, 120, '#fff1c9')
      ov.whiteT = 0
      if (!low) { timeScale = .1; stopT = .08 }
    } else { shake(.15); flare(1.6, 120) }
  }

  function slash(i, o = {}) {
    const P = foePos(i).clone(); P.z += .4
    const sz = Math.max(1.8, foeSize(i))
    const n = o.n || 3
    const base = (o.angle ?? -35) * Math.PI / 180
    camera.getWorldQuaternion(tq)
    for (let k = 0; k < n; k++) {
      const sl = slashes.find(s => !s.busy); if (!sl) break
      sl.busy = true
      const ang = base + R(-.08, .08)
      const len = sz * R(1.05, 1.3), width = sz * .16
      shapeSlash(sl, len, width, R(.12, .22) * sz * (o.dir === -1 ? -1 : 1), ang)
      const off = (k - (n - 1) / 2) * sz * .2
      sl.m.position.copy(P).add(tv.set(-Math.sin(ang) * off, Math.cos(ang) * off, 0).applyQuaternion(tq))
      sl.m.quaternion.copy(tq)
      const u = sl.m.material.uniforms
      u.uP.value = 0; u.uFade.value = 0; u.uSeed.value = Math.random() * 10
      sl.m.visible = true
      const delay = k * .045
      let tt = -delay
      tweens.push({ t: 0, dur: delay + .14 + .22, fn: (p, dt) => {
        tt += dt
        if (tt < 0) { u.uP.value = 0; u.uFade.value = 1; return }
        if (tt < .14) { u.uP.value = tt / .14; u.uFade.value = 0 }
        else { u.uP.value = 1 + (tt - .14) / .22; u.uFade.value = easeOut(clamp01((tt - .14) / .22)) }
      }, done: () => { sl.m.visible = false; sl.busy = false } })
      // искры по линии разреза в конце прохода
      const ca = Math.cos(ang), sa = Math.sin(ang)
      tween(delay + .12, () => {}, () => {
        for (let q = 0; q < 6; q++) {
          const s = R(-.45, .45) * len
          const pt = tv.set(ca * s, sa * s, 0).applyQuaternion(tq).add(sl.m.position).clone()
          emit(add, 2, { pos: pt, spread: .05, dir: 'cam', speed: [2, 5], life: [.2, .45], size: [.04, .07], c0: COL.fireCore, c1: COL.ember, grav: -6, drag: 3, stretch: .05 })
        }
      })
    }
    shake(.1)
  }

  function heal(i, n = 0) {
    const P = foePos(i).clone()
    const base = i === 'me' ? P.clone() : new THREE.Vector3(P.x, FEET_Y + .3, P.z + .3)
    const w = i === 'me' ? 1 : Math.max(.8, foeSize(i) * .4)
    emit(add, 1, { pos: P, size: [w * 3.2, w * 3.2], grow: 1.25, life: [.3, .3], c0: COL.healGlow, c1: COL.heal, alpha: .45 })
    spawner(.7, .02, p => emit(add, 2, { pos: base, spread: [w, .1, w * .4], dir: 'up', speed: [1.8, 3.4], life: [.6, 1.1], size: [.06, .12], c0: COL.healGlow, c1: COL.heal, drag: .8, wob: 2.5, flick: .3, stretch: .02 }))
    emit(add, 10, { pos: P, spread: w * .6, dir: 'up', speed: [.4, 1], life: [.8, 1.3], size: [.14, .22], c0: COL.heal, c1: C('#1c5f36'), alpha: .6, wob: 1.5 })
  }

  function shield(i, n = 0) {
    const P = foePos(i).clone(); P.z += .6
    const sh = shields.find(s => !s.busy) || shields[0]
    sh.busy = true
    const r = i === 'me' ? 1.6 : Math.max(1.8, foeSize(i) * .8)
    sh.m.scale.set(r * 2, r * 2, 1)
    sh.m.position.copy(P)
    camera.getWorldQuaternion(sh.m.quaternion)
    sh.m.visible = true
    const u = sh.m.material.uniforms
    tween(.8, p => {
      const t = p * .8
      u.uRev.value = Math.min(1.12, t / .2 * 1.12)
      u.uA.value = t < .2 ? easeOut(t / .2) : t < .5 ? 1 : 1 - (t - .5) / .3
    }, () => { sh.m.visible = false; sh.busy = false })
    emit(add, 1, { pos: P, size: [r * 2.2, r * 2.2], grow: 1.1, life: [.3, .3], c0: COL.armorGlow, c1: COL.armor, alpha: .3 })
    emit(add, 14, { pos: P, spread: r * .2, dir: 'ring', speed: [2, 3.5], life: [.3, .55], size: [.04, .08], c0: COL.armorGlow, c1: COL.armor, drag: 3, stretch: .05 })
  }

  function poison(i) {
    const P = foePos(i).clone(); P.z += .3
    const w = i === 'me' ? .8 : Math.max(.8, foeSize(i) * .35)
    opts.foes?.tint?.(i, '#8fbf3a', .15, 500)
    emit(add, 10, { pos: P, spread: [w, .6, .2], dir: 'up', speed: [.7, 1.4], life: [.7, .9], size: [.1, .2], c0: C('#d6f08a'), c1: COL.poison, alpha: .8, wob: 2, drag: .5 })
    emit(alp, 7, { pos: P, spread: [w, .5, .2], dir: 'up', speed: [.2, .6], life: [.8, 1.2], size: [.7, 1.1], grow: 1.8, c0: COL.poisonDeep, c1: COL.poisonSmoke, alpha: .45, smoke: true, drag: .6 })
    emit(add, 1, { pos: P, size: [w * 2.6, w * 2.6], grow: 1.2, life: [.4, .4], c0: COL.poison, c1: COL.poisonDeep, alpha: .25 })
  }

  function death(i) {
    const P = foePos(i).clone()
    const sz = foeSize(i)
    const top = P.y + (P.y - FEET_Y) * .5
    opts.foes?.kill?.(i)
    emit(add, 1, { pos: P, size: [sz * 2, sz * 2], grow: 1.3, life: [.2, .2], c0: COL.white, c1: COL.fire, alpha: .8 })
    const h = top - FEET_Y
    const mid = new THREE.Vector3(P.x, FEET_Y + h / 2, P.z + .2)
    // пепел и угли идут волной вслед за растворением (сверху вниз)
    spawner(.95, .02, p => {
      const y = FEET_Y + h * (1 - p * .9)
      const pos = tv.set(P.x, y, P.z + .2).clone()
      emit(alp, 1, { pos, spread: [sz * .4, .15, .15], dir: 'up', speed: [.4, 1.1], vel: new THREE.Vector3(R(-.3, .3), .6, 0), life: [1.4, 2.4], size: [.06, .14], c0: COL.ash, c1: COL.ashDark, drag: .4, wob: 1.2, jit: .2, alpha: .9 })
      emit(add, 1, { pos, spread: [sz * .4, .15, .15], dir: 'up', speed: [.4, 1.2], life: [.6, 1.3], size: [.04, .08], c0: COL.ember, c1: COL.fireDeep, drag: .5, wob: 1.5, flick: .5 })
    })
    tween(.15, () => {}, () => emit(alp, 6, { pos: mid, spread: [sz * .35, h * .3, .2], dir: 'up', speed: [.2, .5], life: [1.2, 1.8], size: [1, 1.6], grow: 1.8, c0: C('#2a2430'), c1: C('#120c1a'), alpha: .5, smoke: true, drag: .3 }))
    shake(.12)
  }

  function text(str, o = {}) {
    const T = texts.find(t => !t.busy) || texts.reduce((a, b) => (a.t > b.t ? a : b))
    T.busy = true
    const go = () => {
      const info = paintText(T, str, o.tone || 'gold')
      const hWorld = 1.55                       // canvas 1024×320 → плоскость 4.96×1.55 ед.
      const pos = o.pos || new THREE.Vector3(0, 2.15, -3.2)
      T.m.position.copy(pos)
      camera.getWorldQuaternion(T.m.quaternion)
      const sc = o.scale || 1
      T.m.scale.set(hWorld * 3.2 * sc, hWorld * sc, 1)
      T.m.visible = true
      const u = T.m.material.uniforms
      const rev = Math.max(.3, Math.min(1.2, info.chars * .025))
      const hold = o.hold ?? 1.4
      const total = rev + hold + .4
      T.t = 0
      tween(total, (p) => {
        const t = p * total
        u.uRev.value = .5 - info.w / 2 + clamp01(t / rev) * (info.w + .08)
        u.uA.value = t < .3 ? easeOut(t / .3) : t > rev + hold ? 1 - (t - rev - hold) / .4 : 1
        const s = 1 + .04 * (1 - easeOut(clamp01(t / .3)))
        T.m.scale.set(hWorld * 3.2 * sc * s, hWorld * sc * s, 1)
        T.m.position.y = pos.y + (t > rev + hold ? (t - rev - hold) * .3 : 0)
      }, () => { T.m.visible = false; T.busy = false })
    }
    fontsReady().then(go)
  }

  // «перемотка»: призрачные кольца к центру экрана + фиолетовые искры, стянутые к алтарю
  function rewind() {
    ov.ghostT = 0
    const c = new THREE.Vector3(0, .8, -1)
    for (let k = 0; k < Math.round(40 * K); k++) {
      const a = Math.random() * 6.283, r = R(3, 6)
      const p = new THREE.Vector3(c.x + Math.cos(a) * r, c.y + R(-1, 2), c.z + Math.sin(a) * r * .5)
      const v = c.clone().sub(p).multiplyScalar(1 / .7)
      emit(add, 1, { pos: p, vel: v, speed: [0, 0], life: [.7, .7], size: [.05, .1], c0: COL.violetCore, c1: COL.violet, stretch: .08, delay: [0, .2] })
    }
  }

  function update(dt, t) {
    dt = Math.min(dt || 0, .1)
    if (stopT > 0) { stopT -= dt; if (stopT <= 0) timeScale = 1 }
    const sdt = dt * timeScale
    time = (t ?? time + dt)
    add.mesh.material.uniforms.uTime.value = alp.mesh.material.uniforms.uTime.value = time
    for (let k = tweens.length - 1; k >= 0; k--) {
      const w = tweens[k]; w.t += sdt
      const p = Math.min(1, w.t / w.dur)
      w.fn(p, sdt)
      if (p >= 1) { tweens.splice(k, 1); w.done?.() }
    }
    stepPool(add, sdt); stepPool(alp, sdt)
    shields.forEach(s => { if (s.busy) s.m.material.uniforms.uTime.value = time })
    texts.forEach(T => { if (T.busy) { T.t += dt; camera.getWorldQuaternion(T.m.quaternion) } })
    // экранная плоскость
    if (ov.redT >= 0) { ov.redT += dt; const x = ov.redT; ov.red = (x < .06 ? x / .06 : Math.max(0, 1 - (x - .06) / .42)) * (ov.redPow || 1); if (x > .5) { ov.redT = -1; ov.red = 0 } }
    if (ov.whiteT >= 0) { ov.whiteT += dt; const x = ov.whiteT; ov.white = x < .04 ? x / .04 : Math.max(0, 1 - (x - .04) / .2); if (x > .25) { ov.whiteT = -1; ov.white = 0 } }
    if (ov.ghostT >= 0) { ov.ghostT += dt; const x = ov.ghostT; ov.ghost = x < .25 ? x / .25 : Math.max(0, 1 - (x - .25) / .9); if (x > 1.15) { ov.ghostT = -1; ov.ghost = 0 } }
    const on = ov.red > 0 || ov.white > 0 || ov.ghost > 0
    over.visible = on
    if (on) {
      const d = Math.max(camera.near * 2, .2)
      camera.getWorldPosition(over.position); camera.getWorldQuaternion(over.quaternion)
      over.position.add(tv.set(0, 0, -d).applyQuaternion(over.quaternion))
      const hh = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * d
      over.scale.set(hh * camera.aspect * 1.02, hh * 1.02, 1)
      const u = overMat.uniforms
      u.uRed.value = ov.red; u.uWhite.value = ov.white; u.uGhost.value = ov.ghost; u.uTime.value = time; u.uAspect.value = camera.aspect
    }
  }

  function dispose() {
    scene.remove(root)
    ;[add, alp].forEach(P => { P.mesh.geometry.dispose(); P.mesh.material.dispose(); P.base.dispose() })
    slashes.forEach(s => { s.m.geometry.dispose(); s.m.material.dispose() })
    shields.forEach(s => { s.m.geometry.dispose(); s.m.material.dispose() })
    texts.forEach(T => { T.m.geometry.dispose(); T.m.material.dispose(); T.tex.dispose() })
    over.geometry.dispose(); overMat.dispose()
    tweens.length = 0
  }

  return { hit, slash, heal, shield, poison, death, text, rewind, shake, update, dispose, root,
    get timeScale() { return timeScale } }
}
