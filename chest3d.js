// 3D chest for the chest opening (model, materials and animations made in Blender, exported as GLB).
// Clips in the file: Idle, Shake, Unlock, Open, LootReveal. The lid's origin is on the hinge axis.
import * as THREE from './lib/three.module.min.js';
import { GLTFLoader } from './lib/GLTFLoader.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';

const cache = {};
function loadGLB(url) {
  if (!cache[url]) cache[url] = new Promise((res, rej) => new GLTFLoader().load(url, res, undefined, rej));
  return cache[url];
}
export function preloadChest(url) { return loadGLB(url).catch(() => null); }

export class Chest3D {
  static async create(host, url) {
    const g = await loadGLB(url); const c = new Chest3D(host, g); return c;
  }
  constructor(host, gltf) {
    this.host = host;
    const cv = this.cv = document.createElement('canvas'); cv.className = 'op-3d'; host.appendChild(cv);
    const r = this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25; r.setClearColor(0, 0);
    const s = this.s = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 0.35; pm.dispose();
    s.add(new THREE.HemisphereLight(0xe0d4c8, 0x2a1208, 0.9));
    const key = new THREE.DirectionalLight(0xfff0dc, 3.6); key.position.set(-2.2, 3.4, 3.0); s.add(key);
    const rim = new THREE.DirectionalLight(0xff7a30, 2.6); rim.position.set(2.6, 2.2, -2.4); s.add(rim);
    this.inner = new THREE.PointLight(0xffa040, 0, 3.2, 1.6); this.inner.position.set(0, 0.95, 0); s.add(this.inner);
    this.cam = new THREE.PerspectiveCamera(28, 1, 0.1, 40); this.cam.position.set(1.9, 1.75, 4.6); this.cam.lookAt(0, 0.62, 0);
    this.root = new THREE.Group(); s.add(this.root);
    // the gltf scene is shared through the cache: work on a deep copy so a second opening starts closed
    const scene = gltf.scene.clone(true); this.root.add(scene); this.model = scene;
    this.mixer = new THREE.AnimationMixer(scene); this.clips = {};
    for (const a of gltf.animations) this.clips[a.name] = a;
    // glowing parts (runes, seam, eyes): their emissive intensity breathes, and flares on opening
    // baked glow is near-white where it is strong: tint it hell-orange here
    this.glow = []; scene.traverse((o) => { if (o.isMesh && o.material && o.material.emissiveMap) { o.material.emissive = new THREE.Color(1.0, 0.27, 0.06); this.glow.push(o.material); } });
    this.glowK = 1.2; this.t = 0; this.live = true; this.last = performance.now();
    // the open chest's outline (lid thrown back), measured once: the reward floating above is placed clear of it
    { const a = this._act('Open', false); if (a) { a.play(); this.mixer.setTime(a.getClip().duration); scene.updateMatrixWorld(true); this.openBox = new THREE.Box3().setFromObject(scene, true); a.stop(); this.mixer.setTime(0); } }
    this.idle = this._act('Idle', true); this.idle && this.idle.play();
    this.resize(); this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(host);
    this._loop = this._loop.bind(this); requestAnimationFrame(this._loop);
  }
  _act(name, loop) { const c = this.clips[name]; if (!c) return null; const a = this.mixer.clipAction(c); a.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce); a.clampWhenFinished = !loop; return a; }
  _play(name) { const a = this._act(name, false); if (!a) return 0; a.reset().play(); return a.getClip().duration; }
  resize() { const w = this.host.clientWidth, h = this.host.clientHeight; if (!w || !h) return; this.r.setSize(w, h, false); this.cv.style.width = w + 'px'; this.cv.style.height = h + 'px'; this.cam.aspect = w / h;
    // the chest (about 1.75 units wide with the rings) fills ~78% of the width on a phone, and at most ~62% of the height
    const vf = 28 * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * this.cam.aspect);
    const dW = (1.75 / 2) / (0.78 * Math.tan(hf / 2)), dH = (1.6 / 2) / (0.62 * Math.tan(vf / 2)), dist = Math.max(dW, dH);
    const dir = new THREE.Vector3(1.9, 1.75 - 0.62, 4.6).normalize(); this.cam.fov = 28;
    this.cam.position.copy(dir.multiplyScalar(dist)).add(new THREE.Vector3(0, 0.95, 0)); this.cam.lookAt(0, 0.95, 0); this.cam.updateProjectionMatrix(); }
  // falls in from above and lands with a little squash
  drop() {
    const t0 = this.t; this._drop = (t) => { const k = Math.min(1, (t - t0) / 0.55); const e = k * k; this.root.position.y = (1 - e) * 2.6;
      const land = Math.max(0, Math.min(1, (t - t0 - 0.55) / 0.3)); const sq = land > 0 ? Math.sin(land * Math.PI) * 0.09 : 0; this.root.scale.set(1 + sq * 0.6, 1 - sq, 1 + sq * 0.6);
      if (t - t0 > 0.9) { this.root.position.y = 0; this.root.scale.set(1, 1, 1); this._drop = null; } };
  }
  shake() { this._play('Shake'); }
  // screen y (px from the top of the host) of the highest point of the open chest
  openTopPx() { const b = this.openBox; if (!b) return null; this.cam.updateMatrixWorld(); let top = Infinity; const v = new THREE.Vector3();
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { v.set(x, y, z).project(this.cam); top = Math.min(top, (1 - v.y) / 2 * this.host.clientHeight); }
    return top; }
  // a grown chest appears in place with a bounce
  pop() { const t0 = this.t; this._drop = (t) => { const k = Math.min(1, (t - t0) / 0.45); const e = 1 + Math.sin(k * Math.PI) * 0.18 * (1 - k) - (1 - k) * 0.35; this.root.scale.setScalar(Math.max(0.01, e)); if (k >= 1) { this.root.scale.setScalar(1); this._drop = null; } }; }
  // the hasp flips up, the lid bursts open, light pours out, the gold rises
  async open() {
    const d = this._play('Unlock'); this.idle && this.idle.fadeOut(0.2);
    await new Promise((r) => setTimeout(r, d * 1000 * 0.55));
    this._play('Open'); this._play('LootReveal');
    const t0 = this.t; this._flare = (t) => { const k = Math.min(1, (t - t0) / 0.5); this.inner.intensity = 7 * k; this.glowK = 1.2 + 2.0 * (1 - k); };
    return new Promise((r) => setTimeout(r, 420));
  }
  _loop(now) {
    if (!this.live) return; requestAnimationFrame(this._loop);
    const dt = Math.min(0.1, (now - this.last) / 1000); this.last = now; this.t += dt;
    this._drop && this._drop(this.t); this._flare && this._flare(this.t);
    const pulse = 0.85 + 0.15 * Math.sin(this.t * 2.6);
    for (const m of this.glow) m.emissiveIntensity = this.glowK * pulse;
    this.mixer.update(dt); this.r.render(this.s, this.cam);
  }
  dispose() { this.live = false; this._ro.disconnect(); this.mixer.stopAllAction(); this.r.dispose(); this.cv.remove(); }
}
