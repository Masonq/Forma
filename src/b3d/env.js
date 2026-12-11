// The crypt around the altar: floor, columns, chains, backdrop painting, layered fog, torches, particles and the lights.
import * as THREE from 'three'
import { ALTAR, stoneSet, tex, canvas, fbm, floatsToCanvas, rng } from './altar.js'

const C = {
  void: '#07050a', fog: '#120c1a', fogLit: '#2a1840', fire: '#ffa040', violet: '#8b4ddb', violetDeep: '#3d1d6b',
}
const COUNTS = { high: { sparks: 60, dust: 120, souls: 24 }, medium: { sparks: 40, dust: 70, souls: 14 }, low: { sparks: 16, dust: 0, souls: 6 } }

// small smooth 1D noise for flicker
function noise1(seed) { const r = rng(seed), L = Array.from({ length: 256 }, r); return t => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return L[i & 255] + (L[(i + 1) & 255] - L[i & 255]) * u } }

function flagstones(N) {
  const st = stoneSet(N, { seed: 101, base: '#1c1820', dark: '#0d0a10', light: '#29232d', cracks: 10, rough: [.5, .95] })
  const g = st.col.getContext('2d'), r = rng(7), n = 4, cs = N / n
  // tiles with dark joints, each tile its own tint
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const off = (y % 2) * cs / 2; g.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '60,50,70'},${r() * .18})`; g.fillRect(x * cs + off, y * cs, cs, cs); g.fillRect(x * cs + off - N, y * cs, cs, cs) }
  g.strokeStyle = 'rgba(4,3,6,.95)'; g.lineWidth = N / 160
  for (let y = 0; y <= n; y++) { g.beginPath(); g.moveTo(0, y * cs); g.lineTo(N, y * cs); g.stroke() }
  for (let y = 0; y < n; y++) for (let x = 0; x <= n; x++) { const X = (x * cs + (y % 2) * cs / 2) % N; g.beginPath(); g.moveTo(X, y * cs); g.lineTo(X, (y + 1) * cs); g.stroke() }
  return st
}

function softDot() {
  const c = canvas(64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

// particles animated entirely in the vertex shader (no per-frame CPU work)
function particles(count, kind, dot) {
  const geo = new THREE.BufferGeometry(), r = rng(kind === 'sparks' ? 3 : kind === 'dust' ? 5 : 8)
  const p = new Float32Array(Math.max(1, count) * 3), a = new Float32Array(Math.max(1, count) * 4)
  for (let i = 0; i < count; i++) {
    if (kind === 'sparks') { p.set([(r() - .5) * 4.4, ALTAR.RIM + .2 + r() * .4, -1.9 + (r() - .5) * 1.4], i * 3); a.set([r(), 1.5 + r() * 1.5, .6 + r() * .6, 2 + r() * 2], i * 4) }
    else if (kind === 'dust') { p.set([(r() - .5) * 8, -1 + r() * 5, -4 + r() * 7], i * 3); a.set([r(), r() * 6.28, .03 + r() * .05, 1 + r()], i * 4) }
    else { p.set([(r() - .5) * 18, r() * 5, -8 - r() * 8], i * 3); a.set([r(), r() * 6.28, .1 + r() * .1, 3 + r() * 2], i * 4) }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setAttribute('aData', new THREE.BufferAttribute(a, 4)); geo.setDrawRange(0, count)
  const col = kind === 'sparks' ? ['#ffb84d', '#c8461a'] : kind === 'dust' ? ['#d9c9b0', '#d9c9b0'] : ['#c79bff', '#8b4ddb']
  const mat = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uMap: { value: dot }, uScale: { value: 1 }, uC0: { value: new THREE.Color(col[0]) }, uC1: { value: new THREE.Color(col[1]) }, uFogC: { value: new THREE.Color(C.fog) } },
    vertexShader: `attribute vec4 aData; uniform float uT, uScale; varying float vA; varying float vK;
      void main(){
        vec3 p = position; float a = 1.0, k = 0.0, sz = aData.w;
        ${kind === 'sparks' ? `
        float life = aData.y; float age = mod(uT + aData.x * life, life); k = age / life;
        p.y += age * aData.z; p.x += sin(uT * 1.7 + aData.x * 40.0) * .3 * k; p.z += cos(uT * 1.3 + aData.x * 20.0) * .15 * k;
        p.y = min(p.y, 3.0);
        a = smoothstep(0.0, .08, k) * (1.0 - k) * (.6 + .4 * sin(uT * (50.0 + aData.x * 25.0)));` : kind === 'dust' ? `
        float s = aData.z; p += vec3(sin(uT * s * 2.0 + aData.y), sin(uT * s * 1.5 + aData.y * 2.0) * .6, cos(uT * s * 1.8 + aData.y)) * 1.2;
        a = .25 * (.6 + .4 * sin(uT * .7 + aData.y));` : `
        float s = aData.z; p += vec3(sin(uT * s + aData.y) * 1.5, sin(uT * s * 1.3 + aData.y * 2.0) * .8, cos(uT * s * .8 + aData.y) * 1.2);
        a = .6 * (.5 + .5 * sin(uT * 6.28 / (2.0 + aData.x * 2.0) + aData.y));`}
        vA = a; vK = k;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = sz * uScale * (10.0 / -mv.z);
      }`,
    fragmentShader: `uniform sampler2D uMap; uniform vec3 uC0, uC1; varying float vA; varying float vK;
      void main(){ float m = texture2D(uMap, gl_PointCoord).r; vec3 c = mix(uC0, uC1, vK); gl_FragColor = vec4(c * ${kind === 'sparks' ? '2.2' : kind === 'souls' ? '1.6' : '1.0'}, m * vA);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  })
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.userData.max = count
  return pts
}

function flameMaterial(c0, c1, c2) {
  return new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uC0: { value: new THREE.Color(c0) }, uC1: { value: new THREE.Color(c1) }, uC2: { value: new THREE.Color(c2) }, uSeed: { value: Math.random() * 10 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float uT, uSeed; uniform vec3 uC0, uC1, uC2; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      void main(){
        vec2 uv = vUv; float t = uT * 2.2 + uSeed;
        float q = n(vec2(uv.x * 4.0, uv.y * 3.0 - t * 1.6)) * .6 + n(vec2(uv.x * 9.0, uv.y * 6.0 - t * 2.7)) * .4;
        float x = (uv.x - .5) * 2.0 + (q - .5) * .55 * uv.y;
        float shape = 1.0 - smoothstep(0.0, 1.0, abs(x) / (1.0 - uv.y * .85 + .05));
        shape *= smoothstep(0.0, .12, uv.y) * (1.0 - smoothstep(.45, 1.0, uv.y + (q - .5) * .4));
        float core = smoothstep(.55, .95, shape) * (1.0 - uv.y);
        vec3 c = mix(uC2, uC1, smoothstep(.1, .6, shape)); c = mix(c, uC0, core);
        gl_FragColor = vec4(c * 2.4, shape);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  })
}

export function createEnv(scene, { quality = 'high', renderer } = {}) {
  const grp = new THREE.Group(); grp.name = 'env'; scene.add(grp)
  const disp = []; const D = o => (disp.push(o), o)
  const hi = quality !== 'low'
  scene.background = new THREE.Color(C.void)
  // linear fog tuned for this camera distance (~24 u): the altar stays clear, enemies get a veil, the back wall dissolves
  scene.fog = new THREE.Fog(C.fog, 21, quality === 'low' ? 46 : 52)

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight(C.violetDeep, C.void, .35); grp.add(hemi)
  const KEY_I = 150
  const key = new THREE.PointLight(C.fire, KEY_I, 16, 2); key.position.set(0, 4.5, 1.2); key.castShadow = quality !== 'low'
  key.shadow.mapSize.set(quality === 'high' ? 1024 : 512, quality === 'high' ? 1024 : 512); key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.radius = 3; key.shadow.camera.near = .5; key.shadow.camera.far = 14
  grp.add(key)
  // a soft warm fill so the front of the altar drum does not fall into pure black
  const fill = new THREE.PointLight('#ff9a50', 7, 9, 2); fill.position.set(0, 1.4, 4.6); grp.add(fill)
  const rim = new THREE.SpotLight('#b48cff', 40, 0, .5, .8, 2); rim.position.set(0, 6, -11); rim.target.position.set(0, 1.5, -7); grp.add(rim, rim.target)
  const chest = new THREE.PointLight('#ff8a3a', 8, 6, 2); chest.position.set(0, 2.5, -4.5); grp.add(chest)
  const torchL = new THREE.PointLight(C.violet, 25, 12, 2); torchL.position.set(-7, 3.5, -12); grp.add(torchL)
  const torchR = new THREE.PointLight(C.violet, 25, 12, 2); torchR.position.set(7, 3.5, -12); grp.add(torchR)

  // ---------- floor ----------
  const FS = flagstones(hi ? 1024 : 512), rep = [8, 8]
  const floorMat = D(new THREE.MeshStandardMaterial({ map: tex(FS.col, { srgb: true, rep }), normalMap: tex(FS.nor, { rep }), roughnessMap: tex(FS.rgh, { rep }), color: '#c8bcd0', roughness: 1, metalness: 0, normalScale: new THREE.Vector2(1, 1) }))
  const floor = new THREE.Mesh(D(new THREE.PlaneGeometry(64, 64)), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.set(0, ALTAR.FLOOR, -8); floor.receiveShadow = true; grp.add(floor)
  // warm pool of light under the altar fading into the dark floor
  const pool = (() => { const c = canvas(256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 30, 128, 128, 128); gr.addColorStop(0, 'rgba(255,150,70,.07)'); gr.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return D(tex(c, { srgb: true })) })()
  const poolM = new THREE.Mesh(D(new THREE.PlaneGeometry(14, 14)), D(new THREE.MeshBasicMaterial({ map: pool, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })))
  poolM.rotation.x = -Math.PI / 2; poolM.position.set(0, ALTAR.FLOOR + .01, 0); grp.add(poolM)

  // ---------- columns and arches ----------
  const CS = stoneSet(hi ? 512 : 256, { seed: 121, base: '#2a2530', dark: '#0d0a10', light: '#3a3440', cracks: 10, blocks: 6, moss: .12, rough: [.9, 1] })
  const colMat = D(new THREE.MeshStandardMaterial({ map: tex(CS.col, { srgb: true, rep: [2, 3] }), normalMap: tex(CS.nor, { rep: [2, 3] }), roughness: 1, normalScale: new THREE.Vector2(1.4, 1.4) }))
  const darkMat = D(new THREE.MeshStandardMaterial({ color: '#0d0a10', roughness: 1 }))
  function column(x, z, h = 13, r = .85, mat = colMat) {
    const g = new THREE.Group(); g.position.set(x, ALTAR.FLOOR, z)
    const shaft = new THREE.Mesh(D(new THREE.CylinderGeometry(r, r * 1.04, h, 12, 1)), mat); shaft.position.y = h / 2; g.add(shaft)
    const base = new THREE.Mesh(D(new THREE.BoxGeometry(r * 2.7, .8, r * 2.7)), mat); base.position.y = .4; g.add(base)
    const base2 = new THREE.Mesh(D(new THREE.CylinderGeometry(r * 1.2, r * 1.3, .45, 12)), mat); base2.position.y = 1.0; g.add(base2)
    const cap = new THREE.Mesh(D(new THREE.BoxGeometry(r * 2.6, .6, r * 2.6)), mat); cap.position.y = 7.6; g.add(cap)
    for (const m of g.children) { m.castShadow = false; m.receiveShadow = true }
    grp.add(g); return g
  }
  // near pair frames the shot, far ones give depth; silhouettes per the style guide
  column(-9.2, -6.5); column(9.2, -6.5); column(-7.2, -12.5, 13, .75, darkMat); column(7.2, -12.5, 13, .75, darkMat)
  column(-12.5, -2, 13, 1.0); column(12.5, -2, 13, 1.0)
  // pointed arch spanning the far pair
  {
    const sh = new THREE.Shape(), w = 7.9, h0 = 6.6, th = .9
    sh.moveTo(-w - th, 0); sh.lineTo(-w - th, h0); sh.quadraticCurveTo(-w - th, h0 + 4.5, 0, h0 + 6.2); sh.quadraticCurveTo(w + th, h0 + 4.5, w + th, h0); sh.lineTo(w + th, 0); sh.lineTo(w, 0); sh.lineTo(w, h0)
    sh.quadraticCurveTo(w, h0 + 3.6, 0, h0 + 5.1); sh.quadraticCurveTo(-w, h0 + 3.6, -w, h0); sh.lineTo(-w, 0); sh.closePath()
    const ag = D(new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false, curveSegments: 16 }))
    const arch = new THREE.Mesh(ag, darkMat); arch.position.set(0, ALTAR.FLOOR, -13.1); grp.add(arch)
  }

  // ---------- backdrop painting ----------
  const bdTex = new THREE.TextureLoader().load('/art/ui3/b_top.webp'); bdTex.colorSpace = THREE.SRGBColorSpace; D(bdTex)
  const bdMat = D(new THREE.ShaderMaterial({
    uniforms: { uMap: { value: bdTex }, uTint: { value: new THREE.Color('#8a7a9a') }, fogColor: { value: new THREE.Color(C.fog) }, uFog: { value: .5 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D uMap; uniform vec3 uTint, fogColor; uniform float uFog; varying vec2 vUv;
      void main(){ vec3 c = texture2D(uMap, vUv).rgb * uTint; c = mix(c, fogColor, uFog * (1.0 - smoothstep(.0, .35, vUv.y)) + uFog * .35);
        float a = smoothstep(0.0, .25, vUv.y); gl_FragColor = vec4(c, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, fog: false,
  }))
  const backdrop = new THREE.Mesh(D(new THREE.PlaneGeometry(34, 21)), bdMat); backdrop.position.set(0, 7, -18); backdrop.renderOrder = -1; grp.add(backdrop)

  // ---------- chains ----------
  const chains = []
  {
    const link = D(new THREE.TorusGeometry(.12, .035, 5, 10)); link.scale(1, 1.6, 1)
    const cm = D(new THREE.MeshStandardMaterial({ color: '#3a3238', metalness: .8, roughness: .55 }))
    for (const [x, z, len] of [[-5.6, -4.5, 26], [-6.6, -8, 34], [5.8, -5, 24], [6.8, -9, 36]]) {
      const im = new THREE.InstancedMesh(link, cm, len), m = new THREE.Matrix4(), q = new THREE.Quaternion()
      for (let i = 0; i < len; i++) { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), i % 2 ? Math.PI / 2 : 0); m.compose(new THREE.Vector3(0, -i * .3, 0), q, new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m) }
      const piv = new THREE.Group(); piv.position.set(x, 12, z); piv.add(im); grp.add(piv); chains.push({ piv, ph: Math.random() * 6, per: 6 + Math.random() * 2 })
    }
  }

  // ---------- torches (violet fire on wall sconces) ----------
  const flames = []
  for (const [x, l] of [[-7, torchL], [7, torchR]]) {
    const sconce = new THREE.Mesh(D(new THREE.CylinderGeometry(.35, .12, .5, 8, 1, true)), D(new THREE.MeshStandardMaterial({ color: '#2a2228', metalness: .7, roughness: .5, side: THREE.DoubleSide })))
    sconce.position.set(x, 2.9, -12); grp.add(sconce)
    const fm = D(flameMaterial('#d9b8ff', '#8b4ddb', '#3d1d6b'))
    const fl = new THREE.Mesh(D(new THREE.PlaneGeometry(1, 1.9)), fm); fl.position.set(x, 3.75, -12); grp.add(fl)
    const halo = new THREE.Sprite(D(new THREE.SpriteMaterial({ map: D(softDot()), color: new THREE.Color('#8b4ddb').multiplyScalar(.5), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })))
    halo.scale.set(5, 5, 1); halo.position.set(x, 3.6, -12.1); grp.add(halo)
    flames.push({ fl, fm, l, base: 25 })
  }

  // ---------- fog layers ----------
  const fogTex = (() => {
    const F = fbm(256, 128, { cell: 64, oct: 5, seed: 211 }), c = floatsToCanvas(F, 256, 128, v => { const x = Math.max(0, (v - .3) * 1.8) * 255; return [x, x, x] })
    const t = D(new THREE.CanvasTexture(c)); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t
  })()
  const fogMat = (color, op) => D(new THREE.ShaderMaterial({
    uniforms: { uMap: { value: fogTex }, uT: { value: 0 }, uC: { value: new THREE.Color(color) }, uOp: { value: op }, uDir: { value: Math.random() < .5 ? -1 : 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D uMap; uniform float uT, uOp, uDir; uniform vec3 uC; varying vec2 vUv;
      void main(){ float n = texture2D(uMap, vec2(vUv.x * 2.0 + uT * .01 * uDir, vUv.y * .8 + uT * .006)).r * .7 + texture2D(uMap, vec2(vUv.x * 3.1 - uT * .013 * uDir, vUv.y * 1.3)).r * .5;
        float edge = smoothstep(0.0, .15, vUv.x) * smoothstep(1.0, .85, vUv.x) * smoothstep(1.0, .2, vUv.y) * smoothstep(0.0, .12, vUv.y);
        gl_FragColor = vec4(uC, clamp(n, 0.0, 1.0) * edge * uOp);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, fog: false,
  }))
  const fogs = []
  for (const [z, op, w] of [[-5, .18, 30], [-9, .12, 34], [-14, .10, 40]]) {
    const m = new THREE.Mesh(D(new THREE.PlaneGeometry(w, 3.2)), fogMat(C.fogLit, op)); m.position.set(0, ALTAR.FLOOR + 1.25, z); grp.add(m); fogs.push({ m, v: (Math.random() < .5 ? -1 : 1) * .08, x0: 0 })
  }
  // fog around the feet of the enemies
  for (const [z, x] of [[-6.2, -1.5], [-7.6, 1.8]]) { const m = new THREE.Mesh(D(new THREE.PlaneGeometry(16, 2.2)), fogMat('#1c1228', .35)); m.position.set(x, ALTAR.FLOOR + .8, z); grp.add(m); fogs.push({ m, v: (x < 0 ? 1 : -1) * .06, x0: x }) }

  // ---------- particles ----------
  const dot = D(softDot())
  const N = COUNTS[quality] || COUNTS.high
  const sys = { sparks: particles(COUNTS.high.sparks, 'sparks', dot), dust: particles(COUNTS.high.dust, 'dust', dot), souls: particles(COUNTS.high.souls, 'souls', dot) }
  for (const k in sys) { grp.add(sys[k]); disp.push(sys[k].geometry, sys[k].material) }
  function setQuality(q) {
    const n = COUNTS[q] || COUNTS.high
    for (const k in sys) sys[k].geometry.setDrawRange(0, n[k])
    sys.dust.visible = n.dust > 0
    key.castShadow = q !== 'low'; if (q !== 'low') { const s = q === 'high' ? 1024 : 512; if (key.shadow.mapSize.x !== s) { key.shadow.mapSize.set(s, s); key.shadow.map?.dispose(); key.shadow.map = null } }
    scene.fog.far = q === 'low' ? 46 : 52
  }
  setQuality(quality)

  // ---------- animation ----------
  const nKey = noise1(11), nT1 = noise1(23), nT2 = noise1(37)
  let flare = 0, flareK = 1, dim = 0, dimT = 0
  const keyBase = new THREE.Vector3(0, 4.5, 1.2), fireCol = new THREE.Color(C.fire), hotCol = new THREE.Color('#fff1c9')
  function update(dt, t, h = 720) {
    // key fire flicker ±10–12 %, slight position jitter ~2 Hz
    dim += (dimT - dim) * Math.min(1, dt / .4 * 2.5)
    flare = Math.max(0, flare - dt / .12)
    const fk = 1 + .06 * Math.sin(t * 7.3) + .04 * Math.sin(t * 13.1 + 1.7) + .05 * (nKey(t * 3) - .5)
    key.intensity = KEY_I * fk * (1 - .3 * dim) * (1 + (flareK - 1) * flare)
    key.color.copy(fireCol).lerp(hotCol, flareK > 2 ? flare * .6 : 0)
    key.position.set(keyBase.x + (nKey(t * 2 + 40) - .5) * .08, keyBase.y, keyBase.z + (nKey(t * 2 + 80) - .5) * .08)
    hemi.intensity = .35 * (1 + .3 * dim)
    flames.forEach((f, i) => {
      const nn = i ? nT2 : nT1, k = 1 + .045 * Math.sin(t * 5.1 + i * 2) + .035 * Math.sin(t * 9.7 + i * 3) + .04 * (nn(t * 3) - .5)
      f.l.intensity = f.base * k; f.fm.uniforms.uT.value = t
    })
    fogs.forEach(f => { f.m.material.uniforms.uT.value = t; f.m.position.x = f.x0 + Math.sin(t * f.v) * 2 })
    for (const k in sys) { sys[k].material.uniforms.uT.value = t; sys[k].material.uniforms.uScale.value = h / 720 }
    chains.forEach(c => { c.piv.rotation.z = Math.sin(t * Math.PI * 2 / c.per + c.ph) * .026 })
  }
  function setFlare(k) { flare = 1; flareK = k }
  function setDim(on) { dimT = on ? 1 : 0 }
  function dispose() { scene.remove(grp); disp.forEach(o => { o.dispose && o.dispose(); for (const k of ['map', 'normalMap', 'roughnessMap']) o[k]?.dispose?.() }); scene.fog = null }
  return { group: grp, update, setQuality, setFlare, setDim, dispose, lights: { key, hemi, rim, chest, torchL, torchR, fill } }
}
