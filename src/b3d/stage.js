// The battle scene: one living 3D crypt with the stone altar, the dice, the enemies and the effects.
// createStage(host, opts) -> API described in src/b3d/CONTRACT.md.
import * as THREE from 'three'
import { createAltar, ALTAR } from './altar.js'
import { createEnv } from './env.js'
import { createDice } from './dice.js'
import { createPost } from './post.js'

// neighbouring modules are optional: if a file is not there yet, the glob is empty and a stub is used
const FOES = import.meta.glob('./foes.js'), FX = import.meta.glob('./fx.js'), QUALITY = import.meta.glob('./quality.js')
const loadMod = async g => { const f = Object.values(g)[0]; if (!f) return null; try { return await f() } catch (e) { console.warn('b3d module failed', e); return null } }

function guessQuality() {
  const mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4, dpr = devicePixelRatio || 1
  const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)
  if (mem <= 2 || cores <= 2) return 'low'
  if (mobile || dpr > 2.5) return 'medium'
  return 'high'
}
async function pickQuality(want) {
  if (want && want !== 'auto') return want
  const m = await loadMod(QUALITY)
  if (m) {
    try {
      const f = m.detectQuality || m.getQuality || m.pickQuality || m.quality || m.default
      const v = typeof f === 'function' ? await f() : f
      const lvl = typeof v === 'string' ? v : v?.level
      if (['high', 'medium', 'low'].includes(lvl)) return lvl
    } catch (e) { console.warn('quality.js', e) }
  }
  return null
}

// camera: looks down on the altar at ~38°, the enemy stands behind it in the upper part of the frame
const CAM = { pitch: 34 * Math.PI / 180, fov: 30, target: new THREE.Vector3(0, 1.0, -2.0), dist: 24, halfW: 6.5 }

export function createStage(host, opts = {}) {
  const want = opts.quality || 'auto'
  let quality = want === 'auto' ? guessQuality() : want
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false })
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
  const cv = renderer.domElement; cv.className = 'b3d-canvas'
  Object.assign(cv.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', touchAction: 'none' })
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative'
  host.appendChild(cv)
  const vignette = document.createElement('div'); vignette.className = 'b3d-vignette'
  Object.assign(vignette.style, { position: 'absolute', inset: '0', pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 48%, rgba(7,5,10,0) 52%, rgba(7,5,10,.85) 100%)', display: 'none' })
  host.appendChild(vignette)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(CAM.fov, 16 / 9, .3, 80)
  const env = createEnv(scene, { quality, renderer })
  const altar = createAltar(scene, { quality })
  let W = 1, H = 1
  const v3 = new THREE.Vector3()
  const toScreen = p => { v3.copy(p).project(camera); return { x: (v3.x + 1) / 2 * W, y: (1 - v3.y) / 2 * H } }

  const dice = createDice({
    scene, camera, dom: cv, altar, quality, toScreen,
    onClack: v => opts.onClack && opts.onClack(v),
    onLand: () => opts.onLand && opts.onLand(),
    onClear: () => env.setDim(true), onRest: () => env.setDim(false),
  })
  const post = createPost(renderer, scene, camera, { quality })

  // ---------- camera shake & breathing ----------
  let shakeP = 0, shakeT = 0, shakeDur = .16
  function shake(p = .15) { const red = quality === 'low' || matchMedia?.('(prefers-reduced-motion: reduce)').matches ? .3 : 1; shakeP = Math.min(.35, Math.max(shakeP, p * red)); shakeT = 0; shakeDur = .16 + p * .3 }
  const camBase = new THREE.Vector3()
  function placeCamera() {
    camera.aspect = W / H
    // keep the altar plus margins inside the frame on narrow screens
    const th = Math.tan(CAM.fov * Math.PI / 360), needD = CAM.halfW / (th * camera.aspect)
    const d = Math.max(CAM.dist, needD * .98)
    camBase.set(CAM.target.x, CAM.target.y + Math.sin(CAM.pitch) * d, CAM.target.z + Math.cos(CAM.pitch) * d)
    camera.updateProjectionMatrix()
  }
  function applyCamera(t, dt) {
    let sx = 0, sy = 0
    if (shakeP > 0) { shakeT += dt; const k = Math.max(0, 1 - shakeT / shakeDur); sx = (Math.random() - .5) * shakeP * k; sy = (Math.random() - .5) * shakeP * k; if (k <= 0) shakeP = 0 }
    const bx = Math.sin(t * Math.PI * 2 / 9) * .03, by = Math.sin(t * Math.PI * 2 / 9 * .7 + 1) * .03
    camera.position.set(camBase.x + bx + sx, camBase.y + by + sy, camBase.z)
    camera.lookAt(CAM.target.x + sx * .3, CAM.target.y + sy * .3, CAM.target.z)
  }

  // ---------- foes and effects (other module; stubs until it loads) ----------
  const foeState = { list: [], target: -1, intents: {} }
  let foes = stubFoes(scene, camera), fx = null
  const fxStub = stubFx(() => env, shake)
  const foePos = i => foes.position ? foes.position(i) : new THREE.Vector3(0, 1.5, -6.8)
  const mePos = () => new THREE.Vector3(0, 1.2, 4.2)
  const ready = (async () => {
    const lvl = await pickQuality(want); if (destroyed) return; if (lvl && lvl !== quality) setQuality(lvl)
    if (want === 'auto') { const qm = await loadMod(QUALITY); if (qm?.watchFps && !destroyed) stopFps = qm.watchFps(next => { if (!destroyed) setQuality(next) }, { current: quality }) }
    const [fm, xm] = await Promise.all([loadMod(FOES), loadMod(FX)])
    if (destroyed) return
    if (fm?.createFoes) {
      try { const real = fm.createFoes(scene, camera, renderer, { quality }); foes.dispose(); foes = real; foes.set(foeState.list); if (foeState.target >= 0) foes.setTarget(foeState.target); for (const i in foeState.intents) foes.setIntent(+i, foeState.intents[i]) }
      catch (e) { console.warn('createFoes failed', e) }
    }
    if (xm?.createFx) { try { fx = xm.createFx(scene, camera, { quality, foePos, mePos, shake }) } catch (e) { console.warn('createFx failed', e) } }
  })()
  const fxCall = name => (...a) => {
    if (name === 'hit') { env.setFlare(a[2]?.crit ? 2.2 : 1.6); if (a[0] === 'me') post.hurt(1) }
    const f = fx && fx[name]; if (f) return f.apply(fx, a)
    return fxStub[name] && fxStub[name](...a)
  }
  const fxApi = {}; for (const k of ['hit', 'slash', 'heal', 'shield', 'poison', 'death', 'text', 'shake']) fxApi[k] = fxCall(k)
  fxApi.shake = p => (fx?.shake ? fx.shake(p) : shake(p))

  // ---------- quality ----------
  function setQuality(q) {
    quality = q
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, q === 'high' ? 2 : q === 'medium' ? 1.5 : 1))
    renderer.shadowMap.enabled = q !== 'low'
    renderer.toneMappingExposure = q === 'low' ? 1.15 : 1.05
    env.setQuality(q); dice.setQuality(q); post.setQuality(q)
    vignette.style.display = q === 'low' ? 'block' : 'none'
    resize()
  }

  // ---------- size ----------
  function resize() {
    const r = host.getBoundingClientRect(); W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height))
    renderer.setSize(W, H, false); post.setSize(W, H); placeCamera()
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null
  ro ? ro.observe(host) : addEventListener('resize', resize)

  // ---------- loop (paused while the tab is hidden) ----------
  let raf = 0, prev = 0, time = 0, destroyed = false, stopFps = null
  const clock = { scale: 1 }
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(.05, prev ? (now - prev) / 1000 : 0) * clock.scale; prev = now; time += dt
    env.update(dt, time, H); altar.update(dt, time); dice.update(dt, time)
    foes.update && foes.update(dt, time); fx && fx.update && fx.update(dt, time)
    applyCamera(time, dt)
    post.render(dt, time)
  }
  function start() { if (!raf && !destroyed) { prev = 0; raf = requestAnimationFrame(frame) } }
  function stop() { cancelAnimationFrame(raf); raf = 0 }
  const onVis = () => document.hidden ? stop() : start()
  document.addEventListener('visibilitychange', onVis)

  setQuality(quality)
  start()

  const anchorOf = p => toScreen(p)
  const st = {
    scene, camera, renderer, canvas: cv, ready, get quality() { return quality }, setQuality,
    resize,
    destroy() {
      destroyed = true; stop(); stopFps && stopFps(); document.removeEventListener('visibilitychange', onVis); ro ? ro.disconnect() : removeEventListener('resize', resize)
      try { fx?.dispose?.() } catch (e) {} try { foes.dispose?.() } catch (e) {}
      dice.dispose(); altar.dispose(); env.dispose(); post.dispose()
      scene.traverse(o => { o.geometry?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach(x => x.dispose?.()) })
      renderer.renderLists.dispose(); renderer.dispose(); renderer.forceContextLoss?.()
      cv.remove(); vignette.remove()
    },
    setFoes(list) { foeState.list = list || []; foes.set(foeState.list) },
    setTarget(i) { foeState.target = i; foes.setTarget(i) },
    setIntent(i, intent) { foeState.intents[i] = intent; foes.setIntent(i, intent) },
    foeAnchor(i) { return foes.anchor(i, W, H) },
    foeAt(x, y) { for (const f of foeState.list) { const a = foes.anchor(f.i, W, H); if (a && Math.abs(x - a.x) < (a.bottom - a.top) * .3 && y > a.top && y < a.bottom) return f.i } return -1 },
    slotAnchor(s) { const q = ALTAR.slots[s]; return q ? anchorOf(new THREE.Vector3(q.x, ALTAR.RIM, q.z)) : { x: 0, y: 0 } },
    trayAnchor() {
      const { cx, cz, a, b } = ALTAR.bowl, ps = [[cx - a, cz], [cx + a, cz], [cx, cz - b], [cx, cz + b]].map(([x, z]) => anchorOf(new THREE.Vector3(x, ALTAR.RIM, z)))
      const x0 = Math.min(...ps.map(p => p.x)), x1 = Math.max(...ps.map(p => p.x)), y0 = Math.min(...ps.map(p => p.y)), y1 = Math.max(...ps.map(p => p.y))
      return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 }
    },
    dice, fx: fxApi, shake, flare: k => env.setFlare(k), lights: env.lights, clock,
  }
  return st
}

// ---------- stubs used until foes.js / fx.js exist ----------
function stubFoes(scene, camera) {
  const grp = new THREE.Group(); scene.add(grp)
  const loader = new THREE.TextureLoader(), items = new Map(), v = new THREE.Vector3()
  const mat = map => {
    const m = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
    m.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        diffuseColor.a *= smoothstep(.50, .36, length(vMapUv - vec2(.5, .52)));
        float lum = dot(diffuseColor.rgb, vec3(.299,.587,.114)); if (lum < .08) { diffuseColor.rgb = mix(vec3(.07,.047,.1), diffuseColor.rgb, lum / .08); diffuseColor.a *= .6; }`)
    }
    return m
  }
  const layout = n => n === 1 ? [[0, -6.8]] : n === 2 ? [[-2.1, -7.1], [2.1, -7.1]] : [[-4.2, -7.4], [0, -6.8], [4.2, -7.4]]
  let target = -1
  return {
    set(list) {
      for (const it of items.values()) { grp.remove(it.mesh); it.mesh.material.dispose() }
      items.clear()
      const L = layout(list.length || 1)
      list.forEach((f, k) => {
        const h = list.length > 1 ? 4.6 : f.boss ? 6.5 : 5.5
        const t = loader.load(f.art); t.colorSpace = THREE.SRGBColorSpace
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(h, h), mat(t)); mesh.position.set(L[k][0], -1.5 + h / 2 - h * .02, L[k][1])
        if (f.dead) mesh.material.opacity = .35
        grp.add(mesh); items.set(f.i, { mesh, h, ph: Math.random() * 6 })
      })
    },
    setTarget(i) { target = i }, setIntent() {},
    position(i) { const it = items.get(i); return it ? it.mesh.position.clone().add(new THREE.Vector3(0, it.h * .1, .1)) : new THREE.Vector3(0, 1.5, -6.8) },
    anchor(i, W, H) {
      const it = items.get(i); if (!it) return { x: W / 2, y: H * .3, top: H * .1, bottom: H * .5 }
      const p = it.mesh.position, pr = q => { v.copy(q).project(camera); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H } }
      const c = pr(p), top = pr(p.clone().add(new THREE.Vector3(0, it.h * .42, 0))), bot = pr(p.clone().add(new THREE.Vector3(0, -it.h * .48, 0)))
      return { x: c.x, y: c.y, top: top.y, bottom: bot.y }
    },
    update(dt, t) { for (const it of items.values()) { const s = 1 + .006 * (1 + Math.sin(t * Math.PI * 2 / 3.2 + it.ph)); it.mesh.scale.set(1, s, 1) } },
    dispose() { scene.remove(grp); for (const it of items.values()) { it.mesh.geometry.dispose(); it.mesh.material.map?.dispose(); it.mesh.material.dispose() } },
  }
}
function stubFx(getEnv, shake) {
  return {
    hit(i, dmg, o = {}) { shake(o.crit ? .35 : .15) }, slash() {}, heal() {}, shield() {}, poison() {}, death() {}, text() {}, shake,
  }
}
