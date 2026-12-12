// A demon as a live 3D model in battle (Blender GLB with Idle / Attack / Hit / Death clips).
// The canvas takes the place of the demon picture: same box, same fade into the altar.
import * as THREE from './lib/three.module.min.js';
import { GLTFLoader } from './lib/GLTFLoader.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';

const cache = new Map();
export const preloadBoss = (url) => { if (!cache.has(url)) cache.set(url, new GLTFLoader().loadAsync(url)); return cache.get(url); };

export class Boss3D {
  static async create(host, before, url) { const g = await preloadBoss(url); return new Boss3D(host, before, g); }
  constructor(host, before, gltf) {
    this.host = host;
    const cv = this.cv = document.createElement('canvas'); cv.className = 'demon3d'; before.after(cv);
    const r = this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15; r.setClearColor(0, 0);
    const s = this.s = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 0.45; pm.dispose();
    s.add(new THREE.HemisphereLight(0xf0dcc8, 0x2a0c06, 1.0));
    const key = new THREE.DirectionalLight(0xffe2b8, 3.0); key.position.set(-1.6, 3.2, 3.0); s.add(key);   // warm candle light from the front
    const rim = new THREE.DirectionalLight(0xff4a20, 3.2); rim.position.set(2.2, 2.4, -2.6); s.add(rim);     // hellfire behind him
    const rim2 = new THREE.DirectionalLight(0xff8a40, 1.6); rim2.position.set(-2.4, 1.6, -2.0); s.add(rim2);
    this.cam = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
    const scene = this.model = gltf.scene.clone ? cloneSkinned(gltf.scene) : gltf.scene; s.add(scene);
    scene.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; if (o.material) o.material.side = THREE.DoubleSide; } });
    this.mixer = new THREE.AnimationMixer(scene); this.clips = {};
    for (const a of gltf.animations) this.clips[a.name] = a;
    this.idle = this._act('Idle', true); if (this.idle) this.idle.play();
    this.mixer.addEventListener('finished', (e) => { if (e.action !== this.dead && this.idle) { this.idle.reset().fadeIn(0.25).play(); e.action.fadeOut(0.25); } });
    this.live = true; this.last = performance.now();
    this._loop = this._loop.bind(this); requestAnimationFrame(this._loop);
  }
  _act(n, loop) { const c = this.clips[n]; if (!c) return null; const a = this.mixer.clipAction(c); a.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce); a.clampWhenFinished = !loop; return a; }
  _play(n) { if (this.dead) return 0; const a = this._act(n, false); if (!a) return 0; this.mixer.stopAllAction(); if (this.idle) { this.idle.play(); this.idle.weight = 1; this.idle.fadeOut(0.12); } a.reset().fadeIn(0.08).play(); return a.getClip().duration; }
  attack() { return this._play('Attack'); }
  hit() { if (this.busyAttack) return 0; return this._play('Hit'); }
  // falls; resolves when he lies still, then fades away
  die() {
    const a = this._act('Death', false); if (!a) return Promise.resolve();
    this.mixer.stopAllAction(); a.reset().play(); this.dead = a;
    const d = a.getClip().duration * 1000;
    return new Promise((res) => setTimeout(() => { this.cv.animate([{ opacity: 1, filter: 'brightness(1)' }, { opacity: 0, filter: 'brightness(2.2) sepia(1)' }], { duration: 700, fill: 'forwards' }); setTimeout(res, 650); }, d));
  }
  // same box as the demon picture: top/height from the hall layout, full screen width
  place(top, h, W) {
    Object.assign(this.cv.style, { top: top + 'px', height: h + 'px', width: W + 'px', left: '0px' });
    this.r.setSize(W, h, false); this.cam.aspect = W / h;
    // the model is 2 units tall; it fills ~93% of the box height, feet at the bottom (hidden by the altar like the picture)
    const vf = THREE.MathUtils.degToRad(this.cam.fov), dist = (2.05 / 0.93) / (2 * Math.tan(vf / 2));
    this.cam.position.set(0, 1.02, dist); this.cam.lookAt(0, 1.02, 0); this.cam.updateProjectionMatrix();
  }
  _loop(now) {
    if (!this.live) return; requestAnimationFrame(this._loop);
    const dt = Math.min(0.1, (now - this.last) / 1000); this.last = now;
    this.mixer.update(dt); this.r.render(this.s, this.cam);
  }
  dispose() {
    this.live = false; this.mixer.stopAllAction();
    this.s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); } });
    this.r.dispose(); this.cv.remove();
  }
}
// a skinned model needs its skeleton cloned with it, or two battles would share one pose
function cloneSkinned(src) {
  const map = new Map(), clone = src.clone(true);
  const a = [], b = []; src.traverse((o) => a.push(o)); clone.traverse((o) => b.push(o)); a.forEach((o, i) => map.set(o, b[i]));
  clone.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    const so = [...map.entries()].find(([, v]) => v === o)[0];
    const bones = so.skeleton.bones.map((bn) => map.get(bn));
    o.bind(new THREE.Skeleton(bones, so.skeleton.boneInverses), so.bindMatrix);
  });
  return clone;
}
