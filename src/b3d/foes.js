// Враги в 3D-сцене боя: арт на плоскости с мягкой маской силуэта, дыхание, контровой свет,
// дымка и тень у ног, огненное кольцо намерения с числом, медальон соперника в PvP.
import * as THREE from 'three'
import { FOE_VERT, FOE_FRAG, MED_FRAG, SHADOW_FRAG, MIST_FRAG, TARGET_FRAG } from './shaders/foe.js'
import { RING_VERT, RING_FRAG, EMBER_VERT, EMBER_FRAG } from './shaders/ring.js'
import { F_NUM, fontsReady, drawIcon } from './shaders/glyphs.js'
import { FOG_VERT } from './shaders/common.js'
import { patchFoeMaterial } from './shaders/model.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

// 3D-модели врагов: /art/b3d/foes/{mob}.glb. Список — чтобы не запрашивать отсутствующие файлы (404 в консоли).
// Новую модель достаточно положить в папку и добавить id сюда (или передать opts.models).
export const FOE_MODELS = new Set(['m1'])
const MODEL_URL = mob => `/art/b3d/foes/${mob}.glb`
const mobOf = url => (/enemies\/(m\d+)\.webp/.exec(url || '') || [])[1]
let gltfLoader = null
const modelCache = new Map()
function loadModel(url) {
  let p = modelCache.get(url)
  if (p) return p
  if (!gltfLoader) { gltfLoader = new GLTFLoader(); gltfLoader.setMeshoptDecoder(MeshoptDecoder) }
  p = new Promise(res => gltfLoader.load(url, g => {
    g.scene.traverse(o => {
      if (!o.isMesh) return
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals()
      const mat = o.material
      if (mat.map) { mat.map.colorSpace = THREE.SRGBColorSpace; mat.map.anisotropy = 4 }
    })
    g.scene.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(g.scene)
    res({ scene: g.scene, box })
  }, undefined, () => res(null)))
  modelCache.set(url, p)
  return p
}

const FEET_Y = -1.5
const FOG_COL = new THREE.Color('#120c1a')
const RIM_COL = new THREE.Color('#b48cff')

// Цвета кольца по типу намерения
const KIND = {
  atk: { core: '#fff1c9', mid: '#ffa040', deep: '#c8461a', speed: 1, flame: 1, ico: 'sword', light: '#ff7a2a', glow: 'rgba(255,140,50,.9)' },
  aoe: { core: '#fff1c9', mid: '#ff8a30', deep: '#b0300f', speed: 1.15, flame: 1.3, ico: 'swords', light: '#ff6a20', glow: 'rgba(255,120,40,.9)' },
  def: { core: '#e8f2fb', mid: '#7fa6c9', deep: '#24405a', speed: .45, flame: .55, ico: 'shield', light: '#7fa6c9', glow: 'rgba(127,166,201,.9)' },
  heal: { core: '#dcfbe6', mid: '#5fcf86', deep: '#1c5f36', speed: .7, flame: .8, ico: 'heart', light: '#5fcf86', glow: 'rgba(95,207,134,.9)' },
  poison: { core: '#eef8b8', mid: '#8fbf3a', deep: '#33500e', speed: .6, flame: .85, ico: 'drop', light: '#8fbf3a', glow: 'rgba(143,191,58,.9)' },
  buff: { core: '#ffe3a1', mid: '#b06cff', deep: '#4a1f8a', speed: .8, flame: .9, ico: 'up', light: '#a45cff', glow: 'rgba(226,180,92,.9)' },
  weak: { core: '#e6d2ff', mid: '#8b4ddb', deep: '#2a1240', speed: .6, flame: .8, ico: 'down', light: '#8b4ddb', glow: 'rgba(164,92,255,.9)' },
  none: { core: '#ffd88a', mid: '#c8461a', deep: '#4a1406', speed: .35, flame: .45, ico: null, light: '#ff7a2a', glow: '' },
}
const KIND_ALIAS = { attack: 'atk', dmg: 'atk', arm: 'def', shield: 'def', regen: 'heal' }

// Раскладка по числу врагов: x, z, высота плоскости, диаметр кольца
const LAYOUT = {
  1: [[0, -7.0]],
  2: [[-2.5, -7.1], [2.5, -7.1]],
  3: [[-4.2, -7.4], [0, -6.8], [4.2, -7.4]],
}
const HEIGHT = { 1: 5.5, 2: 5.0, 3: 4.6 }
const RING_D = { 1: 1.6, 2: 1.45, 3: 1.3 }

const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v
const ease = { out: t => 1 - Math.pow(1 - t, 3), inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, back: t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) }

// ---------- маска силуэта (считается один раз на арт) ----------
function computeMask(img) {
  const N = 128
  const cv = document.createElement('canvas'); cv.width = cv.height = N
  const cx = cv.getContext('2d', { willReadFrequently: true })
  cx.drawImage(img, 0, 0, N, N)
  const px = cx.getImageData(0, 0, N, N).data
  const R = new Float32Array(N * N), G = new Float32Array(N * N), B = new Float32Array(N * N), A = new Float32Array(N * N)
  for (let k = 0; k < N * N; k++) { R[k] = px[k * 4] / 255; G[k] = px[k * 4 + 1] / 255; B[k] = px[k * 4 + 2] / 255; A[k] = px[k * 4 + 3] / 255 }
  // цвет запечённого фона — медиана кольца у края овала
  const sr = [], sg = [], sb = []
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const r = Math.hypot((x - N / 2) / (N / 2), (y - N / 2) / (N / 2)), k = y * N + x
    if (r > .75 && r < .95 && A[k] > .5) { sr.push(R[k]); sg.push(G[k]); sb.push(B[k]) }
  }
  const med = a => { if (!a.length) return .07; a.sort((p, q) => p - q); return a[a.length >> 1] }
  const br = med(sr), bg = med(sg), bb = med(sb)
  let fg = new Uint8Array(N * N)
  for (let k = 0; k < N * N; k++) fg[k] = (Math.hypot(R[k] - br, G[k] - bg, B[k] - bb) > .09 && A[k] > .5) ? 1 : 0
  const morph = (m, r, grow) => {
    const o = new Uint8Array(N * N)
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let v = grow ? 0 : 1
      for (let dy = -r; dy <= r && (grow ? !v : v); dy++) for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy > r * r) continue
        const xx = x + dx, yy = y + dy
        const s = (xx < 0 || yy < 0 || xx >= N || yy >= N) ? 0 : m[yy * N + xx]
        if (grow && s) { v = 1; break }
        if (!grow && !s) { v = 0; break }
      }
      o[y * N + x] = v
    }
    return o
  }
  fg = morph(fg, 4, true)
  // заливка дыр: всё, что не достижимо от края, — силуэт
  const out = new Uint8Array(N * N), st = []
  for (let x = 0; x < N; x++) { st.push(x, (N - 1) * N + x) }
  for (let y = 0; y < N; y++) { st.push(y * N, y * N + N - 1) }
  while (st.length) { const k = st.pop(); if (out[k] || fg[k]) continue; out[k] = 1; const x = k % N, y = (k / N) | 0; if (x > 0) st.push(k - 1); if (x < N - 1) st.push(k + 1); if (y > 0) st.push(k - N); if (y < N - 1) st.push(k + N) }
  let m = new Uint8Array(N * N); for (let k = 0; k < N * N; k++) m[k] = out[k] ? 0 : 1
  m = morph(m, 3, false)
  // размытие (3 прохода box blur)
  let f = new Float32Array(N * N); for (let k = 0; k < N * N; k++) f[k] = m[k]
  const blur = (s, r) => {
    const t = new Float32Array(N * N), o = new Float32Array(N * N)
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = 0, c = 0; for (let d = -r; d <= r; d++) { const xx = x + d; if (xx >= 0 && xx < N) { a += s[y * N + xx]; c++ } } t[y * N + x] = a / c }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = 0, c = 0; for (let d = -r; d <= r; d++) { const yy = y + d; if (yy >= 0 && yy < N) { a += t[yy * N + x]; c++ } } o[y * N + x] = a / c }
    return o
  }
  f = blur(blur(blur(f, 1), 2), 1)
  // габариты силуэта
  let top = N, bot = 0, left = N, right = 0
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (f[y * N + x] > .5) { if (y < top) top = y; if (y > bot) bot = y; if (x < left) left = x; if (x > right) right = x }
  if (top >= bot) { top = 10; bot = N - 8; left = 20; right = N - 20 }
  // центр груди — средний x силуэта на 28 % высоты от макушки
  const cy = Math.round(top + (bot - top) * .28)
  let sx = 0, sc = 0
  for (let x = 0; x < N; x++) if (f[cy * N + x] > .5) { sx += x; sc++ }
  const chestX = sc ? sx / sc : N / 2
  const id = cx.createImageData(N, N)
  for (let k = 0; k < N * N; k++) { const v = Math.round(clamp01(f[k]) * 255); id.data[k * 4] = id.data[k * 4 + 1] = id.data[k * 4 + 2] = v; id.data[k * 4 + 3] = 255 }
  cx.putImageData(id, 0, 0)
  return { canvas: cv, feetV: 1 - (bot + 1) / N, topV: 1 - top / N, leftU: left / N, rightU: (right + 1) / N, chest: new THREE.Vector2(chestX / N, 1 - cy / N) }
}

// ---------- кэш текстур ----------
const cache = new Map()
function loadArt(url, needMask, renderer) {
  const key = url + (needMask ? '#m' : '')
  let c = cache.get(key)
  if (c) { c.refs++; return c }
  c = { refs: 1, ready: false, tex: null, mask: null, info: null, aspect: 1 }
  c.p = new Promise(res => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      const tex = new THREE.Texture(img)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = Math.min(4, renderer?.capabilities?.getMaxAnisotropy?.() || 1)
      tex.minFilter = THREE.LinearMipmapLinearFilter
      tex.needsUpdate = true
      c.tex = tex; c.aspect = img.naturalWidth / img.naturalHeight
      if (needMask) {
        try { c.info = computeMask(img) } catch (e) { c.info = null }
        if (c.info) {
          const mt = new THREE.CanvasTexture(c.info.canvas)
          mt.colorSpace = THREE.NoColorSpace; mt.minFilter = THREE.LinearMipmapLinearFilter; mt.generateMipmaps = true
          c.mask = mt
        }
      }
      c.ready = true; res(c)
    }
    img.onerror = () => { c.failed = true; res(c) }
    img.src = url
  })
  cache.set(key, c)
  return c
}
function releaseArt(url, needMask) {
  const key = url + (needMask ? '#m' : ''), c = cache.get(key)
  if (!c) return
  if (--c.refs <= 0) { c.tex?.dispose(); c.mask?.dispose(); cache.delete(key) }
}

const BLANK = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); BLANK.needsUpdate = true
const WHITE = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); WHITE.needsUpdate = true

function fogUniforms() { return THREE.UniformsUtils.clone(THREE.UniformsLib.fog) }

// ---------- общие геометрии ----------
const GEO_PLANE = new THREE.PlaneGeometry(1, 1, 6, 16)
const GEO_QUAD = new THREE.PlaneGeometry(1, 1)

export function createFoes(scene, camera, renderer, opts = {}) {
  const quality = opts.quality === 'auto' ? 'high' : (opts.quality || 'high')
  const low = quality === 'low'
  const root = new THREE.Group(); root.name = 'foes'
  scene.add(root)
  const map = new Map()
  let target = null, time = 0, count = 1
  const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), tmpQ = new THREE.Quaternion()
  const euler = new THREE.Euler(0, 0, 0, 'YXZ')

  // свет колец (заранее, чтобы число источников не менялось и шейдеры не пересобирались)
  const lights = []
  if (!low) for (let k = 0; k < 3; k++) { const l = new THREE.PointLight('#ff7a2a', 0, 5, 2); root.add(l); lights.push(l) }

  // кольцо рун на полу под целью
  const tMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uAlpha: { value: 0 } }, vertexShader: RING_VERT, fragmentShader: TARGET_FRAG,
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  })
  const tMesh = new THREE.Mesh(GEO_QUAD, tMat)
  tMesh.rotation.x = -Math.PI / 2; tMesh.position.y = FEET_Y + .02; tMesh.renderOrder = 1
  root.add(tMesh)
  const tState = { a: 0, pos: new THREE.Vector3(0, FEET_Y + .02, -7), size: 3, init: false }

  // ---------- создание врага ----------
  function create(d) {
    const plr = !!d.plr
    const e = { i: d.i, d, art: d.art, plr, dead: !!d.dead, H: 5, D: 1.6, x: 0, z: -7, born: time, phase: Math.random() * 6.28,
      appear: 0, appearDelay: 0, kill: -1, flash: 0, hitT: -1, hitPow: 0, lungeT: -1, tint: 0, tintT: 0, tintDur: 0, tintCol: new THREE.Color('#8fbf3a'),
      ringA: 0, intent: null, intentKey: '', flare: 0, loaded: false, info: null, aspect: 1 }
    e.g = new THREE.Group(); root.add(e.g)
    e.body = new THREE.Group(); e.g.add(e.body)
    e.c = loadArt(d.art, !plr, renderer)
    const common = {
      uTime: { value: 0 }, uMap: { value: BLANK }, uFlash: { value: 0 }, uDead: { value: 0 }, uDissolve: { value: 1 }, uAlpha: { value: 0 },
      uTint: { value: 0 }, uTintCol: { value: e.tintCol }, uTarget: { value: 0 }, uFlick: { value: 1 },
    }
    if (plr) {
      e.mat = new THREE.ShaderMaterial({
        uniforms: { ...fogUniforms(), ...common, uCover: { value: new THREE.Vector2(1, 1) } },
        vertexShader: FOG_VERT,
        fragmentShader: MED_FRAG, transparent: true, depthWrite: false, fog: true,
      })
    } else {
      e.mat = new THREE.ShaderMaterial({
        uniforms: { ...fogUniforms(), ...common, uMask: { value: BLANK }, uPeriod: { value: d.boss ? 4.2 : 3.2 }, uPhase: { value: e.phase }, uFeet: { value: .05 }, uScale: { value: 1 },
          uRim: { value: 0 }, uRimCol: { value: RIM_COL }, uFogCol: { value: FOG_COL }, uChest: { value: new THREE.Vector2(.5, .7) }, uPlr: { value: 0 } },
        vertexShader: FOE_VERT, fragmentShader: FOE_FRAG, transparent: true, depthWrite: false, fog: true,
      })
    }
    e.mesh = new THREE.Mesh(GEO_PLANE, e.mat)
    e.body.add(e.mesh)
    // тень на полу
    e.shMat = new THREE.ShaderMaterial({ uniforms: { uAlpha: { value: 0 } }, vertexShader: RING_VERT, fragmentShader: SHADOW_FRAG, transparent: true, depthWrite: false })
    e.shadow = new THREE.Mesh(GEO_QUAD, e.shMat)
    e.shadow.rotation.x = -Math.PI / 2; e.shadow.position.y = .012
    e.g.add(e.shadow)
    // дымка у ног: 2 слоя
    e.mists = []
    for (let k = 0; k < 2; k++) {
      const m = new THREE.ShaderMaterial({
        uniforms: { ...fogUniforms(), uTime: { value: 0 }, uAlpha: { value: 0 }, uSeed: { value: Math.random() * 10 + k * 3.7 }, uCol: { value: new THREE.Color(k ? '#1c1228' : '#24163a') } },
        vertexShader: FOG_VERT,
        fragmentShader: MIST_FRAG, transparent: true, depthWrite: false, fog: true,
      })
      const mesh = new THREE.Mesh(GEO_QUAD, m)
      e.body.add(mesh); e.mists.push(mesh)
    }
    // кольцо намерения
    e.ring = new THREE.Group(); e.g.add(e.ring)
    const kd = KIND.none
    e.rMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uInt: { value: .25 }, uFlare: { value: 0 }, uAlpha: { value: 0 }, uSpeed: { value: kd.speed }, uFlame: { value: kd.flame }, uSeed: { value: Math.random() },
        uRunes: { value: 1 }, uCore: { value: new THREE.Color(kd.core) }, uMid: { value: new THREE.Color(kd.mid) }, uDeep: { value: new THREE.Color(kd.deep) } },
      vertexShader: RING_VERT, fragmentShader: RING_FRAG, transparent: true, depthWrite: false, depthTest: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    })
    e.rMesh = new THREE.Mesh(GEO_QUAD, e.rMat); e.rMesh.renderOrder = 2
    e.ring.add(e.rMesh)
    e.lCanvas = document.createElement('canvas'); e.lCanvas.width = e.lCanvas.height = 256
    e.lTex = new THREE.CanvasTexture(e.lCanvas); e.lTex.colorSpace = THREE.SRGBColorSpace
    e.lMat = new THREE.MeshBasicMaterial({ map: e.lTex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, fog: false, opacity: 0 })
    e.lMesh = new THREE.Mesh(GEO_QUAD, e.lMat); e.lMesh.renderOrder = 3; e.lMesh.position.z = .01
    e.ring.add(e.lMesh)
    const NE = low ? 8 : 16, seeds = new Float32Array(NE)
    for (let k = 0; k < NE; k++) seeds[k] = (k + Math.random() * .7) / NE
    const eg = new THREE.BufferGeometry()
    eg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NE * 3), 3))
    eg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    e.eMat = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uSize: { value: 60 }, uInt: { value: 0 }, uCol: { value: new THREE.Color(kd.mid) } },
      vertexShader: EMBER_VERT, fragmentShader: EMBER_FRAG, transparent: true, depthWrite: false, depthTest: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })
    e.embers = new THREE.Points(eg, e.eMat); e.embers.frustumCulled = false; e.embers.renderOrder = 3
    e.ring.add(e.embers)
    e.c.p.then(c => {
      if (e.disposed) return
      if (c.failed || !c.tex) { e.failed = true; return }
      e.mat.uniforms.uMap.value = c.tex
      e.aspect = c.aspect
      if (plr) {
        const a = c.aspect, z = .82
        e.mat.uniforms.uCover.value.set((a > 1 ? 1 / a : 1) * z, (a > 1 ? 1 : a) * z)
        e.info = { feetV: 0, topV: 1, leftU: 0, rightU: 1, chest: new THREE.Vector2(.5, .5) }
      } else {
        e.info = c.info || { feetV: .05, topV: .95, leftU: .2, rightU: .8, chest: new THREE.Vector2(.5, .7) }
        e.mat.uniforms.uMask.value = c.mask || WHITE
        e.mat.uniforms.uFeet.value = e.info.feetV
        e.mat.uniforms.uChest.value.copy(e.info.chest)
      }
      if (!e.useModel) { e.loaded = true; e.born = time }
      if (e.dead) { e.appear = 1; e.mat.uniforms.uDead.value = 1; e.mat.uniforms.uDissolve.value = 0 }
    })
    // настоящая 3D-модель, если есть
    const mob = d.model ? null : mobOf(d.art)
    const murl = d.model || (!plr && mob && (FOE_MODELS.has(mob) || opts.models?.includes?.(mob)) ? MODEL_URL(mob) : null)
    if (murl) {
      e.useModel = true; e.mesh.visible = false
      loadModel(murl).then(m => {
        if (e.disposed) return
        if (!m) { e.useModel = false; e.mesh.visible = true; return }
        const U = {
          uFlash: e.mat.uniforms.uFlash, uRim: { value: 0 }, uTarget: e.mat.uniforms.uTarget, uDissolve: e.mat.uniforms.uDissolve, uDead: e.mat.uniforms.uDead,
          uTint: e.mat.uniforms.uTint, uTintCol: e.mat.uniforms.uTintCol, uRimCol: { value: RIM_COL }, uFlick: e.mat.uniforms.uFlick,
          uHmin: { value: 0 }, uHmax: { value: 1 },
        }
        e.mU = U
        const obj = m.scene.clone(true)
        e.mMats = []
        obj.traverse(o => {
          if (!o.isMesh) return
          o.material = patchFoeMaterial(o.material, U)
          e.mMats.push(o.material)
          o.castShadow = !low; o.receiveShadow = false
          if (!o.geometry.boundingBox) o.geometry.computeBoundingBox()
          U.uHmin.value = o.geometry.boundingBox.min.y; U.uHmax.value = o.geometry.boundingBox.max.y
        })
        const box = m.box, h = box.max.y - box.min.y
        e.model = new THREE.Group()
        obj.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2)
        e.model.add(obj)
        e.mBox = { h, w: box.max.x - box.min.x, d: box.max.z - box.min.z }
        e.g.add(e.model)
        e.modelReady = true
        if (!e.loaded) { e.loaded = true; e.born = time }
      })
    }
    return e
  }

  function destroy(e) {
    e.disposed = true
    root.remove(e.g)
    e.mat.dispose(); e.shMat.dispose(); e.rMat.dispose(); e.lMat.dispose(); e.lTex.dispose(); e.eMat.dispose(); e.embers.geometry.dispose()
    e.mists.forEach(m => m.material.dispose())
    e.mMats?.forEach(m => m.dispose())
    releaseArt(e.art, !e.plr)
  }

  // ---------- метрики (в мировых единицах от ног) ----------
  function dims(e) {
    const H = e.H, info = e.info || { feetV: .05, topV: .95, leftU: .2, rightU: .8, chest: { x: .5, y: .7 } }
    if (e.plr) {
      const Dm = H * .56, cy = H * .55
      return { w: Dm, h: Dm, top: cy + Dm / 2, chest: cy, cx: 0, figW: Dm, plane: Dm, meshY: cy, bottom: cy - Dm / 2 }
    }
    if (e.modelReady) {
      const fh = H * .9, sc = fh / e.mBox.h, w = e.mBox.w * sc
      return { w, h: fh, top: fh, chest: fh * .7, cx: 0, figW: Math.min(w, fh * .75), figL: -Math.min(w, fh * .75) / 2, figR: Math.min(w, fh * .75) / 2, plane: H, meshY: 0, bottom: 0, sc }
    }
    const plane = H   // плоскость квадратная (арт 620×620)
    const top = (info.topV - info.feetV) * plane
    return { w: plane, h: plane, top, chest: (info.chest.y - info.feetV) * plane, cx: (info.chest.x - .5) * plane,
      figW: (info.rightU - info.leftU) * plane, figL: (info.leftU - .5) * plane, figR: (info.rightU - .5) * plane, plane, meshY: plane / 2 - info.feetV * plane, bottom: 0 }
  }

  // ---------- рисунок числа в кольце ----------
  function drawLabel(e) {
    const c = e.lCanvas, x = c.getContext('2d'), S = c.width
    x.clearRect(0, 0, S, S)
    const it = e.intent
    if (!it) { e.lTex.needsUpdate = true; return }
    const kd = KIND[it.kind] || KIND.atk
    const hasV = it.value != null && it.value !== '' && !(typeof it.value === 'number' && isNaN(it.value))
    const cx = S / 2, cy = S / 2
    if (hasV) {
      const str = String(it.value)
      const capH = S * .45                       // высота цифры ≈ 45 % диаметра кольца
      let fs = capH / .7
      x.font = `700 ${fs}px ${F_NUM}`
      let m = x.measureText(str)
      const asc = m.actualBoundingBoxAscent || fs * .7, desc = m.actualBoundingBoxDescent || 0
      const k = capH / (asc + desc); fs *= k
      const maxW = S * .62
      x.font = `700 ${fs}px ${F_NUM}`; m = x.measureText(str)
      if (m.width > maxW) { fs *= maxW / m.width; x.font = `700 ${fs}px ${F_NUM}`; m = x.measureText(str) }
      const a2 = m.actualBoundingBoxAscent, d2 = m.actualBoundingBoxDescent
      const l2 = m.actualBoundingBoxLeft ?? m.width / 2, r2 = m.actualBoundingBoxRight ?? m.width / 2
      const bx = cx - (r2 - l2) / 2, by = cy + (a2 - d2) / 2
      x.textAlign = 'left'; x.textBaseline = 'alphabetic'
      x.save(); x.shadowColor = kd.glow; x.shadowBlur = 22; x.fillStyle = 'rgba(0,0,0,0)'
      x.lineJoin = 'round'; x.lineWidth = 10; x.strokeStyle = 'rgba(58,26,10,.9)'; x.strokeText(str, bx, by); x.restore()
      x.lineJoin = 'round'; x.lineWidth = 7; x.strokeStyle = '#3a1a0a'; x.strokeText(str, bx, by)
      const gr = x.createLinearGradient(0, by - a2, 0, by + d2)
      gr.addColorStop(0, '#fff8e2'); gr.addColorStop(.55, '#fff1c9'); gr.addColorStop(1, '#ffd88a')
      x.fillStyle = gr; x.fillText(str, bx, by)
      // иконка типа — маленькая, над цифрой
      if (kd.ico) drawIcon(x, kd.ico, cx, cy - capH / 2 - S * .105, S * .15, kd.core, 'rgba(20,10,6,.95)')
    } else if (kd.ico) {
      drawIcon(x, kd.ico, cx, cy, S * .3, kd.core, 'rgba(20,10,6,.9)')
    }
    e.lTex.needsUpdate = true
  }

  function applyKind(e) {
    const it = e.intent, kd = it ? (KIND[it.kind] || KIND.atk) : KIND.none
    const u = e.rMat.uniforms
    u.uCore.value.set(kd.core); u.uMid.value.set(kd.mid); u.uDeep.value.set(kd.deep)
    u.uSpeed.value = kd.speed; u.uFlame.value = kd.flame
    e.eMat.uniforms.uCol.value.set(kd.mid)
    e.lightCol = kd.light
    drawLabel(e)
  }

  // ---------- публичное API ----------
  function set(list) {
    list = (list || []).slice(0, 3)
    count = Math.max(1, list.length)
    const lay = LAYOUT[count] || LAYOUT[3]
    const keep = new Set()
    list.forEach((d, k) => {
      let e = map.get(d.i)
      if (e && (e.art !== d.art || e.plr !== !!d.plr)) { destroy(e); map.delete(d.i); e = null }
      const fresh = !e
      if (!e) { e = create(d); map.set(d.i, e); e.appearDelay = k * .18 }
      e.d = d; e.slot = k; keep.add(d.i)
      const [x, z] = lay[k]
      e.tx = x; e.tz = z
      e.tH = HEIGHT[count] * (d.boss ? 1.18 : 1) * (d.plr ? 1 : 1)
      e.tD = RING_D[count] * (d.boss ? 1.12 : 1)
      if (fresh) { e.x = x; e.z = z; e.H = e.tH; e.D = e.tD; e.g.position.set(x, FEET_Y, z); if (d.dead) { e.dead = true } }
      if (d.dead && !e.dead) kill(d.i)
      else if (!d.dead && e.dead) { e.dead = false; e.kill = -1; e.appear = 0; e.born = time; e.appearDelay = 0; e.mat.uniforms.uDead.value = 0 }
    })
    for (const [i, e] of map) if (!keep.has(i)) { destroy(e); map.delete(i) }
    if (target != null && !map.has(target)) target = null
    lights.forEach((l, k) => { if (!list[k]) l.intensity = 0 })
  }

  function setTarget(i) { target = i == null || i < 0 ? null : i }

  function setIntent(i, it) {
    const e = map.get(i); if (!e) return
    if (it && it.kind) it = { kind: KIND_ALIAS[it.kind] || it.kind, value: it.value }
    else it = null
    if (it && !KIND[it.kind]) it = { kind: 'atk', value: it.value }
    const key = it ? it.kind + ':' + it.value : ''
    if (key === e.intentKey) return
    e.intentKey = key; e.intent = it
    e.flare = Math.max(e.flare, .6)
    applyKind(e)
    fontsReady().then(() => { if (!e.disposed) drawLabel(e) })
  }

  // удар по врагу: вспышка + отбрасывание (вызывает fx.hit)
  function hit(i, crit) {
    const e = map.get(i); if (!e) return
    e.flash = crit ? 1.4 : 1; e.hitT = 0; e.hitPow = crit ? .45 : .25
  }
  // враг «шагает» к камере перед своим ударом
  function lunge(i) { const e = map.get(i); if (!e || e.dead) return; e.lungeT = 0; e.flare = 1 }
  function tint(i, col, amt = .15, ms = 500) { const e = map.get(i); if (!e) return; e.tintCol.set(col); e.tint = amt; e.tintT = 0; e.tintDur = ms / 1000 }
  // смерть: вспышка, растворение с огненной кромкой, кольцо гаснет
  function kill(i) {
    const e = map.get(i); if (!e || e.kill >= 0) return
    e.dead = true; e.kill = 0
  }

  function anchor(i, w, h) {
    const e = map.get(i); if (!e) return null
    const dm = dims(e)
    const p = e.g.position
    const proj = (x, y, z) => { tmpV.set(x, y, z).project(camera); return { x: (tmpV.x * .5 + .5) * w, y: (-tmpV.y * .5 + .5) * h } }
    const cx = p.x + dm.cx
    const c = proj(cx, p.y + dm.chest, p.z)
    const top = proj(cx, p.y + dm.top, p.z)
    const bot = proj(p.x, p.y, p.z)
    const ringTop = proj(p.x, p.y + ringY(e, dm) + e.D * .62, p.z)
    const L = proj(p.x + (dm.figL ?? -dm.figW / 2), p.y + dm.chest, p.z), Rr = proj(p.x + (dm.figR ?? dm.figW / 2), p.y + dm.chest, p.z)
    return { x: c.x, y: c.y, top: top.y, bottom: bot.y, left: L.x, right: Rr.x, ringTop: ringTop.y, ringY: proj(p.x, p.y + ringY(e, dm), p.z).y }
  }

  function position(i) {
    const e = map.get(i)
    if (!e) return new THREE.Vector3(0, 1.5, -7)
    const dm = dims(e)
    return new THREE.Vector3(e.g.position.x + dm.cx, e.g.position.y + dm.chest, e.g.position.z + .3)
  }
  function size(i) { const e = map.get(i); if (!e) return 2.5; const dm = dims(e); return dm.figW }

  const ringY = (e, dm) => dm.top + .6 * (count === 3 ? .8 : 1) + e.D / 2

  // ---------- кадр ----------
  function update(dt, t) {
    dt = Math.min(dt || 0, .1); time = t ?? time + dt
    const flick = 1 + .06 * Math.sin(time * 7.3) + .04 * Math.sin(time * 13.1 + 1.7)
    const camPos = camera.getWorldPosition(tmpV2)
    camera.getWorldQuaternion(tmpQ)
    let tgtE = null
    for (const e of map.values()) {
      const u = e.mat.uniforms
      // плавная перестановка
      const k = 1 - Math.exp(-dt * 6)
      e.x += (e.tx - e.x) * k; e.z += (e.tz - e.z) * k; e.H += (e.tH - e.H) * k; e.D += (e.tD - e.D) * k
      // появление
      const age = time - e.born - e.appearDelay
      if (e.loaded && !e.dead) e.appear = clamp01(age / .7)
      const ap = ease.out(e.appear)
      // удар
      let kz = 0, tilt = 0
      if (e.hitT >= 0) {
        e.hitT += dt
        const a = e.hitT < .07 ? ease.out(e.hitT / .07) : 1 - ease.back(clamp01((e.hitT - .07) / .26))
        kz = -e.hitPow * a; tilt = -4 * Math.PI / 180 * a * (e.hitPow / .25)
        if (e.hitT > .4) e.hitT = -1
      }
      let lz = 0, ls = 1
      if (e.lungeT >= 0) {
        e.lungeT += dt
        const a = e.lungeT < .22 ? ease.out(e.lungeT / .22) : 1 - ease.inOut(clamp01((e.lungeT - .22) / .35))
        lz = .6 * a; ls = 1 + .05 * a
        if (e.lungeT > .6) e.lungeT = -1
      }
      e.flash = Math.max(0, e.flash - dt / .12)
      // смерть
      let sink = 0, dis = e.plr ? 1 - ap : 1 - ap, deadV = e.dead ? 1 : 0, alpha = e.loaded ? 1 : 0
      if (e.kill >= 0) {
        e.kill += dt
        const kt = e.kill
        if (kt < .15) { e.flash = Math.max(e.flash, 1 - kt / .15 * .3); deadV = 0; dis = 0 }
        else if (kt < 1.1) { dis = ease.inOut((kt - .15) / .95); deadV = 0; sink = .4 * ease.out((kt - .15) / .95) }
        else { dis = 0; deadV = 1; sink = .4; alpha = clamp01((kt - 1.1) / .6) }
      } else if (e.dead) { sink = .4; dis = 0 }
      else dis = 1 - ap
      // позиция и ориентация
      e.g.position.set(e.x, FEET_Y - sink - (1 - ap) * .3 * (e.dead ? 0 : 1), e.z + kz + lz)
      const dm = dims(e)
      const dx = camPos.x - e.x, dz = camPos.z - e.g.position.z, dy = camPos.y - (e.g.position.y + dm.chest)
      euler.set(-Math.atan2(dy, Math.hypot(dx, dz)) * .55 + tilt, Math.atan2(dx, dz) * .6, 0)
      e.body.quaternion.setFromEuler(euler)
      const bob = e.plr ? Math.sin(time * 1.4 + e.phase) * .06 : 0
      if (e.modelReady) {
        const br = Math.sin(time * 6.2831853 / (e.d.boss ? 4.2 : 3.2) + e.phase) * .5 + .5
        e.model.scale.set(dm.sc * ls, dm.sc * ls * (1 + .012 * br), dm.sc * ls)
        e.model.rotation.set(tilt, Math.atan2(dx, dz) * .5 + Math.sin(time * .5 + e.phase) * .06, Math.sin(time * .8 + e.phase) * .012)
        e.mU.uRim.value = .5 * clamp01((age - .2) / .6) * (e.dead ? 0 : 1)
        const tr = deadV > 0
        if (e.mTransp !== tr) { e.mTransp = tr; e.mMats.forEach(m => { m.transparent = tr; m.depthWrite = !tr; m.needsUpdate = true }) }
      }
      e.mesh.scale.set(dm.plane * ls, dm.plane * ls, 1)
      e.mesh.position.set(0, dm.meshY * ls + bob, 0)
      // юниформы
      u.uTime.value = time; u.uFlash.value = e.flash; u.uDissolve.value = dis; u.uDead.value = deadV
      u.uAlpha.value = alpha; u.uFlick.value = flick
      if (e.tintDur > 0) { e.tintT += dt; const p = e.tintT / e.tintDur; u.uTint.value = e.tint * (p < .2 ? p / .2 : clamp01((1 - p) / .8)); if (p >= 1) { e.tintDur = 0; u.uTint.value = 0 } }
      const isT = target === e.i && !e.dead
      u.uTarget.value += ((isT ? 1 : 0) - u.uTarget.value) * (1 - Math.exp(-dt * 10))
      if (!e.plr) u.uRim.value = .5 * clamp01((age - .2) / .6) * (e.dead ? 0 : 1)
      if (isT) tgtE = e
      // тень и дымка
      const fw = Math.max(dm.figW, 1.6)
      e.shadow.scale.set(Math.min(fw * 1.15, 3.6), Math.min(fw * .55, 1.8), 1)
      e.shadow.position.x = e.plr ? 0 : dm.cx * .5
      e.shMat.uniforms.uAlpha.value = .55 * ap * (e.dead ? .5 : 1) * (e.plr ? .7 : 1)
      e.mists.forEach((m, j) => {
        const mw = fw * (j ? 1.9 : 1.5), mh = e.H * (j ? .26 : .2)
        m.scale.set(mw, mh, 1); m.position.set(dm.cx * .4 + (j ? -.3 : .25), mh * .32 - .08, .06 + j * .1)
        m.material.uniforms.uTime.value = time
        m.material.uniforms.uAlpha.value = (j ? .35 : .45) * (e.plr ? .5 : 1) * Math.max(ap, e.dead ? .6 : 0)
      })
      // кольцо
      const ringOn = !e.dead && e.loaded && !e.plr ? clamp01((age - .7) / .3) : 0
      e.ringA += (ringOn - e.ringA) * (1 - Math.exp(-dt * (ringOn ? 12 : 10)))
      e.flare = Math.max(0, e.flare - dt / .45)
      const ry = ringY(e, dm)
      e.ring.position.set(dm.cx * .35, ry + Math.sin(time * 1.1 + e.phase) * .04, .15)
      e.ring.quaternion.copy(tmpQ)
      const D = e.D
      e.rMesh.scale.set(D * 2, D * 2, 1)
      e.lMesh.scale.set(D, D, 1)
      e.embers.scale.set(D, D, D)
      const ru = e.rMat.uniforms
      ru.uTime.value = time; ru.uAlpha.value = e.ringA; ru.uFlare.value = e.flare
      ru.uInt.value = e.intent ? 1 + .08 * Math.sin(time * 9 + e.phase) : .25
      e.lMat.opacity = e.ringA * (e.intent ? 1 : 0)
      e.eMat.uniforms.uTime.value = time; e.eMat.uniforms.uInt.value = e.ringA * (e.intent ? 1 : .3)
      e.eMat.uniforms.uSize.value = 0.09 * (renderer?.domElement?.height || 720) * (D / 1.6)
      e.ring.visible = e.ringA > .003
      const l = lights[e.slot]
      if (l) {
        l.color.set(e.lightCol || '#ff7a2a')
        l.intensity = 6 * e.ringA * (e.intent ? 1 : .3) * (1 + e.flare) * flick
        e.ring.getWorldPosition(l.position); root.worldToLocal(l.position)
      }
    }
    // кольцо цели на полу
    const want = tgtE ? 1 : 0
    tState.a += (want - tState.a) * (1 - Math.exp(-dt * 8))
    if (tgtE) {
      const dm = dims(tgtE)
      const to = tmpV.set(tgtE.g.position.x + dm.cx * .5, FEET_Y + .02, tgtE.g.position.z + .2)
      if (!tState.init) { tState.pos.copy(to); tState.init = true }
      tState.pos.lerp(to, 1 - Math.exp(-dt * 14))   // ~250 мс переезд
      tState.size += (Math.min(Math.max(dm.figW * 1.25, 2.6), 4.2) - tState.size) * (1 - Math.exp(-dt * 10))
    }
    tMesh.position.copy(tState.pos)
    tMesh.scale.set(tState.size, tState.size, 1)
    tMat.uniforms.uTime.value = time; tMat.uniforms.uAlpha.value = tState.a * .55
    tMesh.visible = tState.a > .003
  }

  function dispose() {
    for (const e of map.values()) destroy(e)
    map.clear()
    tMat.dispose()
    scene.remove(root)
  }

  return { set, setTarget, setIntent, anchor, position, size, update, dispose, hit, lunge, tint, kill, root,
    get count() { return map.size }, has: i => map.has(i), isPlr: i => !!map.get(i)?.plr }
}
