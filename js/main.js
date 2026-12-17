import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { Water } from 'three/addons/objects/Water.js';
import * as TX from './textures.js';
import { buildCity, PLAY } from './city.js';
import { PROPS, mat } from './props.js';
import { clamp, lerp, smooth, nextFrame } from './util.js';
import { startGame } from './game.js';

const qs = new URLSearchParams(location.search);
const canvas = document.getElementById('c');
const loadEl = document.getElementById('load'), loadBar = document.getElementById('loadbar'), loadTxt = document.getElementById('loadtxt');
const step = async (p, txt) => { loadBar.style.width = p + '%'; loadTxt.textContent = txt; await nextFrame(); await nextFrame(); };

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.86;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, 2, 9000);
const E = { renderer, scene, camera, PROPS, PLAY, quality: 2 };
E.fx = new THREE.Group(); scene.add(E.fx);

// ---------- sky + light ----------
const SUN = new THREE.Vector3(-0.62, 0.0, 0.58).normalize().multiplyScalar(Math.cos(0.36)).setY(Math.sin(0.36)).normalize();
const HOR = [0.46, 0.63, 0.86];
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { sunDir: { value: SUN }, tCloud: { value: null }, time: { value: 0 } },
  vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
  fragmentShader: `
    uniform vec3 sunDir; uniform sampler2D tCloud; uniform float time; varying vec3 vDir;
    void main(){
      vec3 d = normalize(vDir); float h = max(d.y, 0.0);
      vec3 zen = vec3(0.045, 0.14, 0.44), mid = vec3(0.14, 0.34, 0.74), hor = vec3(0.46, 0.63, 0.86);
      vec3 col = mix(hor, mid, smoothstep(0.0, 0.17, h)); col = mix(col, zen, smoothstep(0.15, 0.95, h));
      float sd = max(dot(d, sunDir), 0.0);
      col += vec3(1.0, 0.78, 0.48) * (pow(sd, 4.0) * 0.16 + pow(sd, 16.0) * 0.45 + pow(sd, 90.0) * 1.4);
      col += vec3(1.0, 0.94, 0.82) * smoothstep(0.9992, 0.9997, sd) * 40.0;
      col = mix(col, hor * 0.9, smoothstep(0.0, -0.06, d.y));
      vec2 uv = d.xz / (h + 0.16) * 0.15;
      float c1 = texture2D(tCloud, uv + vec2(time * 0.0016, 0.0)).r;
      float c2 = texture2D(tCloud, uv * 2.7 + vec2(0.0, time * 0.0024)).r;
      float c3 = texture2D(tCloud, uv * 7.1 + vec2(time * 0.003, 0.3)).r;
      float n = c1 * 0.62 + c2 * 0.28 + c3 * 0.1;
      float c = smoothstep(0.5, 0.72, n) * smoothstep(0.02, 0.18, d.y);
      vec3 lit = vec3(1.22, 1.17, 1.08) + vec3(0.5, 0.36, 0.2) * pow(sd, 6.0);
      vec3 cc = mix(vec3(0.66, 0.72, 0.82), lit, smoothstep(0.5, 0.8, c1 * 0.6 + c2 * 0.4 + 0.12));
      col = mix(col, cc, c * 0.92);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), skyMat); sky.scale.setScalar(5000); sky.frustumCulled = false; sky.renderOrder = -10; E.fx.add(sky);
const sun = new THREE.DirectionalLight(0xffe2b8, 4.6);
sun.castShadow = true; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.05; sun.shadow.radius = 2.2;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0xb4cdf5, 0x9a8468, 0.85); scene.add(hemi);
scene.fog = new THREE.FogExp2(0xffffff, 0.00021); scene.fog.color.setRGB(HOR[0] * 1.05, HOR[1] * 1.03, HOR[2]);

function makeEnv() {
  const pm = new THREE.PMREMGenerator(renderer), s2 = new THREE.Scene();
  const sk = new THREE.Mesh(sky.geometry, skyMat); sk.scale.setScalar(5000); s2.add(sk);
  scene.environment = pm.fromScene(s2, 0, 1, 9000).texture; scene.environmentIntensity = 0.7;
  pm.dispose();
}

// ---------- drone camera ----------
const D = { x: 0, z: 26, dist: 185, yaw: 2.62, vx: 0, vz: 0, minD: 30, maxD: 240, fly: null, orbit: false, enabled: true };
E.drone = D;
const elev = (d) => Math.max(Math.asin(Math.min(1, 17 / d)), lerp(0.4, 0.56, smooth(40, 240, d)));
const TILT = 0.2;
function placeCamera() {
  const el = elev(D.dist), ch = Math.cos(el) * D.dist;
  camera.position.set(D.x + Math.sin(D.yaw) * ch, Math.sin(el) * D.dist, D.z + Math.cos(D.yaw) * ch);
  camera.lookAt(D.x, 1.5, D.z); camera.rotateX(TILT);
}
function clampDrone() { D.x = clamp(D.x, PLAY.x0 + 4, PLAY.x1 - 4); D.z = clamp(D.z, PLAY.z0 + 4, PLAY.z1 - 2); D.dist = clamp(D.dist, D.minD, D.maxD); }
E.flyTo = (x, z, dist, yaw, ms = 1100) => new Promise((res) => {
  let dy = yaw === undefined ? 0 : ((yaw - D.yaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  D.fly = { t: 0, ms, x0: D.x, z0: D.z, d0: D.dist, y0: D.yaw, x, z, dist: dist || D.dist, dy, res }; D.vx = D.vz = 0;
});
const pts = new Map(); let tapStart = null, pinch = null;
const W = () => canvas.clientWidth, H = () => canvas.clientHeight;
function panBy(dx, dy) {
  const k = (2 * D.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / H(), el = elev(D.dist);
  const rx = Math.cos(D.yaw), rz = -Math.sin(D.yaw), fx = Math.sin(D.yaw), fz = Math.cos(D.yaw);
  const mx = -dx * k, mz = -dy * k / Math.sin(el);
  D.x += rx * mx + fx * mz; D.z += rz * mx + fz * mz;
  return [rx * mx + fx * mz, rz * mx + fz * mz];
}
canvas.addEventListener('pointerdown', (e) => {
  if (!D.enabled) return;
  canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button });
  D.fly = null; D.orbit = false; D.vx = D.vz = 0;
  if (pts.size === 1) tapStart = { x: e.clientX, y: e.clientY, t: performance.now(), ok: true }; else if (tapStart) tapStart.ok = false;
  if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), a: Math.atan2(b.y - a.y, b.x - a.x), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
});
canvas.addEventListener('pointermove', (e) => {
  const p = pts.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (tapStart && Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) > 9) tapStart.ok = false;
  if (pts.size === 1) {
    if (p.b === 2 || e.shiftKey) { D.yaw -= dx * 0.006; }
    else { const m = panBy(dx, dy); D.vx = m[0] * 60; D.vz = m[1] * 60; }
  } else if (pts.size === 2 && pinch) {
    const [a, b] = [...pts.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y), an = Math.atan2(b.y - a.y, b.x - a.x), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    D.dist *= pinch.d / Math.max(1, d);
    let da = an - pinch.a; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
    D.yaw += da; panBy(mx - pinch.mx, my - pinch.my);
    pinch = { d, a: an, mx, my };
  }
  clampDrone();
});
const up = (e) => {
  const had = pts.delete(e.pointerId); if (!had) return;
  if (pts.size < 2) pinch = null;
  if (pts.size === 0 && tapStart && tapStart.ok && performance.now() - tapStart.t < 450 && E.onTap) E.onTap(e.clientX, e.clientY);
  if (pts.size === 0) tapStart = null;
};
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', (e) => { if (!D.enabled) return; e.preventDefault(); D.fly = null; D.orbit = false; D.dist *= Math.exp(e.deltaY * 0.0012); clampDrone(); }, { passive: false });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('keydown', (e) => { if (e.key === 'q') D.yaw += 0.12; if (e.key === 'e') D.yaw -= 0.12; });

// ---------- picking ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), v3 = new THREE.Vector3(), m4 = new THREE.Matrix4();
const toNdc = (sx, sy) => { const r = canvas.getBoundingClientRect(); ndc.set(((sx - r.left) / r.width) * 2 - 1, -((sy - r.top) / r.height) * 2 + 1); };
E.groundPoint = (sx, sy) => {
  toNdc(sx, sy); ray.setFromCamera(ndc, camera);
  const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -0.01) return null;
  const t = -o.y / d.y; return new THREE.Vector3(o.x + d.x * t, 0, o.z + d.z * t);
};
E.visible = (x, y, z) => {
  v3.set(x, y, z); const dist = v3.distanceTo(camera.position);
  ray.set(camera.position, v3.clone().sub(camera.position).normalize()); ray.far = dist - 0.6;
  const hit = ray.intersectObjects(E.city.occluders, false); ray.far = Infinity;
  return hit.length === 0;
};
E.pickProp = (type, sx, sy) => {
  const mesh = E.city.propMeshes[type], r = canvas.getBoundingClientRect(), cand = [];
  for (let k = 0; k < mesh.count; k++) {
    mesh.getMatrixAt(k, m4); v3.setFromMatrixPosition(m4); const wx = v3.x, wz = v3.z, hy = PROPS[type].h * 0.55;
    v3.y = hy; const wp = v3.clone(); v3.project(camera); if (v3.z > 1) continue;
    const px = r.left + (v3.x * 0.5 + 0.5) * r.width, py = r.top + (-v3.y * 0.5 + 0.5) * r.height;
    const pxPerM = r.height / (2 * wp.distanceTo(camera.position) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    const rad = Math.max(26, PROPS[type].h * 0.7 * pxPerM + 12), d = Math.hypot(px - sx, py - sy);
    if (d < rad) cand.push({ k, d, wx, wz, hy });
  }
  cand.sort((a, b) => a.d - b.d);
  for (const c of cand.slice(0, 4)) if (E.visible(c.wx, c.hy, c.wz) || E.visible(c.wx, PROPS[type].h, c.wz)) return c.k;
  return -1;
};
E.propPos = (type, k) => { E.city.propMeshes[type].getMatrixAt(k, m4); return new THREE.Vector3().setFromMatrixPosition(m4); };

// hidden prop = one extra instance of its type
let hidden = null;
const white = new THREE.Color(0.95, 0.95, 0.95);
E.setHidden = (type, x, z, ry) => {
  E.clearHidden(); const mesh = E.city.propMeshes[type], k = mesh.count;
  mesh.setMatrixAt(k, mat(x, 0, z, 0, ry, 0)); mesh.setColorAt(k, white); mesh.count = k + 1;
  mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
  hidden = { type, x, z, ry, k, twitch: false, next: 4 }; return hidden;
};
E.clearHidden = () => { if (!hidden) return; const mesh = E.city.propMeshes[hidden.type]; mesh.count = hidden.k; hidden = null; };
E.getHidden = () => hidden;

// selection ring + wrong marks
const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffc04a, transparent: true, opacity: 0.95, depthWrite: false, fog: false }));
ring.visible = false; ring.renderOrder = 5; E.fx.add(ring);
E.mark = (x, z, r, color = 0xffc04a) => { ring.visible = true; ring.position.set(x, 0.09, z); ring.userData.r = r; ring.material.color.set(color); };
E.unmark = () => { ring.visible = false; };
const crosses = [];
const crossGeo = new THREE.RingGeometry(0.55, 0.7, 28).rotateX(-Math.PI / 2);
E.addWrong = (x, z, r) => { const m = new THREE.Mesh(crossGeo, new THREE.MeshBasicMaterial({ color: 0xd9534a, transparent: true, opacity: 0.85, depthWrite: false, fog: false })); m.position.set(x, 0.08, z); m.scale.setScalar(Math.max(1, r * 1.5)); E.fx.add(m); crosses.push(m); };
E.clearWrong = () => { crosses.forEach((m) => E.fx.remove(m)); crosses.length = 0; };

// ---------- thumbnails ----------
E.thumbs = [];
function makeThumbs() {
  const S = 176, rt = new THREE.WebGLRenderTarget(S, S, { samples: 4 });
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  sc.environment = scene.environment; sc.environmentIntensity = 1.2;
  const l = new THREE.DirectionalLight(0xfff0d8, 3); l.position.set(-2, 4, 3); sc.add(l, new THREE.AmbientLight(0xffffff, 0.5));
  const buf = new Uint8Array(S * S * 4), prev = renderer.getClearColor(new THREE.Color()), pa = renderer.getClearAlpha();
  renderer.setClearColor(0x000000, 0);
  PROPS.forEach((p, k) => {
    const m = new THREE.Mesh(E.city.propGeos[k], E.city.mProp); sc.add(m);
    const size = Math.max(p.h, p.r * 2), d = size / (2 * Math.tan(THREE.MathUtils.degToRad(15))) * 1.25;
    cam.position.set(d * 0.62, p.h * 0.5 + d * 0.42, d * 0.68); cam.lookAt(0, p.h * 0.48, 0);
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(sc, cam); renderer.readRenderTargetPixels(rt, 0, 0, S, S, buf); renderer.setRenderTarget(null);
    const c = document.createElement('canvas'); c.width = c.height = S; const ctx = c.getContext('2d'), im = ctx.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = ((S - 1 - y) * S + x) * 4, o = (y * S + x) * 4, a = buf[i + 3] / 255;
      for (let ch = 0; ch < 3; ch++) { const lin = a > 0 ? buf[i + ch] / 255 / a : 0; const t = lin * 0.9; im.data[o + ch] = Math.pow(Math.min(1, t / (t * 0.6 + 0.4)), 1 / 2.2) * 255; }
      im.data[o + 3] = buf[i + 3];
    }
    ctx.putImageData(im, 0, 0); E.thumbs[k] = c.toDataURL('image/png'); sc.remove(m);
  });
  renderer.setClearColor(prev, pa); rt.dispose();
}

// ---------- quality / resize ----------
let composer = null, gtao = null;
function setupComposer() {
  const w = canvas.width, h = canvas.height;
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt); composer.setPixelRatio(1); composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, camera));
  gtao = new GTAOPass(scene, camera, w, h);
  gtao.updateGtaoMaterial({ radius: 2.4, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 12, distanceFallOff: 1, screenSpaceRadius: false });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
  gtao.blendIntensity = 0.9;
  const gr = gtao.render.bind(gtao);
  gtao.render = (...a) => { E.fx.visible = false; gr(...a); E.fx.visible = true; };
  composer.addPass(gtao);
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), 0.3, 0.75, 2.2));
  composer.addPass(new OutputPass());
}
function resize() {
  const cap = E.quality === 0 ? 1.5 : 2, dpr = Math.min(window.devicePixelRatio || 1, cap);
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  camera.aspect = w / h; camera.fov = w > h ? 34 : 42; camera.updateProjectionMatrix();
  if (E.quality === 2) { try { setupComposer(); } catch (err) { console.warn('ao off', err); composer = null; E.quality = 1; } } else composer = null;
  const sm = E.quality === 0 ? 1024 : 2048;
  if (sun.shadow.mapSize.x !== sm) { sun.shadow.mapSize.set(sm, sm); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
}
window.addEventListener('resize', resize);

function updateShadow() {
  const half = clamp(D.dist * 0.8, 48, 170), texel = (half * 2) / sun.shadow.mapSize.x * 4;
  const cx = Math.round((D.x - Math.sin(D.yaw) * half * 0.25) / texel) * texel, cz = Math.round((D.z - Math.cos(D.yaw) * half * 0.25) / texel) * texel;
  sun.target.position.set(cx, 0, cz); sun.position.set(cx + SUN.x * 420, SUN.y * 420, cz + SUN.z * 420);
  const c = sun.shadow.camera;
  if (c.right !== half) { c.left = -half; c.right = half; c.top = half; c.bottom = -half; c.near = 50; c.far = 900; c.updateProjectionMatrix(); }
}

// ---------- loop ----------
let last = performance.now(), slow = 0, fast = 0, frames = 0;
const fixedQ = qs.has('q');
const tmpM = new THREE.Matrix4();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = now / 1000;
  if (D.fly) {
    const f = D.fly; f.t += dt * 1000; const k = smooth(0, 1, Math.min(1, f.t / f.ms));
    D.x = lerp(f.x0, f.x, k); D.z = lerp(f.z0, f.z, k); D.dist = lerp(f.d0, f.dist, k); D.yaw = f.y0 + f.dy * k;
    if (f.t >= f.ms) { D.fly = null; f.res(); }
  } else if (pts.size === 0) {
    if (Math.abs(D.vx) + Math.abs(D.vz) > 0.05) { D.x += D.vx * dt; D.z += D.vz * dt; const dm = Math.exp(-dt * 5); D.vx *= dm; D.vz *= dm; clampDrone(); }
    if (D.orbit) D.yaw += dt * 0.045;
  }
  placeCamera(); updateShadow();
  E.city.update(t);
  if (ring.visible) { const s = ring.userData.r * (1 + 0.06 * Math.sin(t * 4)); ring.scale.set(s, 1, s); }
  if (hidden && hidden.twitch) {
    hidden.next -= dt;
    if (hidden.next < 0.4) {
      const u = 1 - Math.max(0, hidden.next) / 0.4, w = Math.sin(u * Math.PI);
      tmpM.copy(mat(hidden.x, w * 0.07, hidden.z, 0, hidden.ry + Math.sin(u * Math.PI * 4) * 0.13 * w, 0));
      E.city.propMeshes[hidden.type].setMatrixAt(hidden.k, tmpM); E.city.propMeshes[hidden.type].instanceMatrix.needsUpdate = true;
      if (hidden.next <= 0) hidden.next = 4.5 + Math.random() * 3.5;
    }
  }
  if (E.onFrame) E.onFrame(dt, t);
  if (composer) composer.render(); else renderer.render(scene, camera);
  // adaptive quality
  if (!fixedQ && ++frames > 90) {
    if (dt > 0.03) slow++; else slow = Math.max(0, slow - 1);
    if (slow > 70 && E.quality > 0) { E.quality--; slow = 0; frames = 0; resize(); }
  }
}

// ---------- boot ----------
(async function boot() {
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg && tg.platform && tg.platform !== 'unknown') { try { tg.ready(); tg.expand(); if (tg.requestFullscreen && tg.isVersionAtLeast && tg.isVersionAtLeast('8.0')) tg.requestFullscreen(); if (tg.disableVerticalSwipes) tg.disableVerticalSwipes(); if (tg.setHeaderColor) tg.setHeaderColor('#1c2024'); } catch (e) { /* not in Telegram */ } }
  if (qs.has('q')) E.quality = clamp(parseInt(qs.get('q'), 10) || 0, 0, 2);
  else if ((navigator.hardwareConcurrency || 4) <= 4 && (navigator.deviceMemory || 4) <= 3) E.quality = 1;
  resize();
  await step(8, 'Обжигаем черепицу');
  const an = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const T = {};
  T.roof = TX.makeRoof(512, an); await step(20, 'Штукатурим стены');
  T.plaster = TX.makePlaster(512, an); T.stone = TX.makeStone(512, an); await step(36, 'Мостим улицы');
  T.cobble = TX.makeCobble(512, an); T.slabs = TX.makeSlabs(512, an); await step(52, 'Сажаем деревья');
  T.grass = TX.makeGrass(256, an); T.leaf = TX.makeLeaf(256, an); T.wood = TX.makeWood(256, an); T.waterN = TX.makeWaterNormal(256, an); T.dot = TX.makeSoftDot();
  await step(64, 'Строим город');
  skyMat.uniforms.tCloud.value = TX.makeNoiseTex(256);
  makeEnv();
  E.city = buildCity(scene, T, E.fx);
  // lake with real reflections of sky, mountains and islands (the town itself is skipped in the mirror pass)
  T.waterN.repeat.set(1, 1);
  const water = new Water(new THREE.PlaneGeometry(16000, 9000), { textureWidth: 512, textureHeight: 512, waterNormals: T.waterN, sunDirection: SUN.clone(), sunColor: 0xffe6c0, waterColor: 0x052c3d, distortionScale: 2.4, fog: true });
  water.rotation.x = -Math.PI / 2; water.position.set(0, -1.9, 97 + 4500); water.material.uniforms.size.value = 0.55; water.frustumCulled = false;
  const wb = water.onBeforeRender;
  water.onBeforeRender = function (r, s, c) { E.city.root.visible = false; wb.call(this, r, s, c); E.city.root.visible = true; };
  scene.add(water); E.water = water;
  await step(88, 'Зажигаем солнце');
  const cu = E.city.update; E.city.update = (t) => { cu(t); skyMat.uniforms.time.value = t; water.material.uniforms.time.value = t * 0.5; };
  makeThumbs();
  placeCamera(); updateShadow();
  renderer.compile(scene, camera);
  await step(100, 'Готово');
  requestAnimationFrame(frame);
  await nextFrame(); await nextFrame();
  loadEl.classList.add('gone'); setTimeout(() => loadEl.remove(), 700);
  startGame(E);
  window.__E = E;
})().catch((err) => { console.error(err); loadTxt.textContent = 'Не удалось загрузить игру. Обнови страницу.'; });
