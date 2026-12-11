// Ritual bowl with physical 3D dice. Dice are shaken by dragging a finger and thrown on release.
import * as THREE from './lib/three.module.min.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';
import * as CANNON from './lib/cannon-es.js';

export const FACES = ['blade', 'blade', 'fire', 'fire', 'seal', 'eye']; // +x -x +y -y +z -z
const AXES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((v) => new THREE.Vector3(...v));
// Table image table.webp (1536x540): velvet floor centre (770,260) px, half-width 570 px; notches at y=366
const IMG = { w: 1536, h: 770, cx: 770, cy: 262, a: 570, notchY: 366, notchX: [384, 582, 766, 950, 1144] };
const HW = 4.0, HD = 1.22;   // floor half-width / half-depth (world)
const PPU = IMG.a / HW;
const ELEV = Math.PI / 6;    // 30 degrees
const VIEW = IMG.w / PPU;
const CX = (IMG.cx - IMG.w / 2) / PPU, CZ = 0;
const DIE = 0.92, HALF = DIE / 2;
const KEEP_S = 0.82;
const NOTCH = IMG.notchX.map((x) => { const yc = 0.12 + HALF * KEEP_S; return new THREE.Vector3((x - IMG.w / 2) / PPU, yc, ((IMG.notchY - IMG.cy) / PPU + yc * Math.cos(ELEV)) / Math.sin(ELEV)); });
const EX = 0.95;            // canvas extends this fraction of the bowl height above it, so flying dice are never cut
const UP = new THREE.Vector3(0, 1, 0);

export class Bowl {
  constructor(el, { faceUrl, onClack } = {}) {
    this.el = el; this.onClack = onClack || (() => {});
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.setClearColor(0, 0);
    el.appendChild(r.domElement); el.style.touchAction = 'none'; r.domElement.style.pointerEvents = 'none';
    this.scene = new THREE.Scene();
    const D = 20;
    this.camera = new THREE.OrthographicCamera(-VIEW / 2 - CX, VIEW / 2 - CX, (IMG.cy + EX * IMG.h) / PPU, -(IMG.h - IMG.cy) / PPU, 0.1, 80);
    this.camera.position.set(CX, D * Math.sin(ELEV), D * Math.cos(ELEV)); this.camera.lookAt(CX, 0, 0);
    this.scene.add(new THREE.HemisphereLight(0xd8dde4, 0x2a1208, 1.1));
    const key = new THREE.DirectionalLight(0xfff0d8, 2.0); key.position.set(-4, 14, 10); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 40 }); key.shadow.bias = -0.0008; this.scene.add(key);
    this.warm = new THREE.PointLight(0xff9a4a, 18, 14, 1.6); this.warm.position.set(-3.5, 3, 6); this.scene.add(this.warm);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), new THREE.ShadowMaterial({ opacity: 0.45 }));
    sc.rotation.x = -Math.PI / 2; sc.position.set(CX, 0.002, CZ); sc.receiveShadow = true; this.scene.add(sc);
    this._physics();
    const L = new THREE.TextureLoader();
    this.tex = {}; for (const s of ['blade', 'fire', 'seal', 'eye']) { const t = L.load(`${faceUrl}face_${s}.webp`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; this.tex[s] = t; }
    this.geo = new RoundedBoxGeometry(DIE, DIE, DIE, 4, 0.15);
    this.dice = []; this.tweens = []; this.time = 0; this.last = performance.now();
    this.ray = new THREE.Raycaster();
    this.resize(); new ResizeObserver(() => this.resize()).observe(el);
    this._gesture();
    this._loop = this._loop.bind(this); requestAnimationFrame(this._loop);
  }
  _physics() {
    const w = this.world = new CANNON.World({ gravity: new CANNON.Vec3(0, -34, 0) });
    w.solver.iterations = 14; w.allowSleep = true;
    w.defaultContactMaterial.friction = 0.2; w.defaultContactMaterial.restitution = 0.5;
    const g = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() }); g.quaternion.setFromEuler(-Math.PI / 2, 0, 0); w.addBody(g);
    const box = (x, y, z, hx, hy, hz) => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(hx, hy, hz)) }); b.position.set(x, y, z); w.addBody(b); };
    box(CX - HW - 0.5, 3, CZ, 0.5, 4, HD + 1); box(CX + HW + 0.5, 3, CZ, 0.5, 4, HD + 1);
    box(CX, 3, CZ - HD - 0.5, HW + 1, 4, 0.5); box(CX, 3, CZ + HD + 0.5, HW + 1, 4, 0.5);
    const lid = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(HW + 2, 0.5, HD + 2)) }); lid.position.set(CX, 5.2, CZ); w.addBody(lid);
  }
  setCount(n) {
    this.dice.forEach((d) => { this.scene.remove(d.mesh); this._out(d); });
    this.dice = [];
    for (let i = 0; i < n; i++) {
      const mats = FACES.map((s) => new THREE.MeshStandardMaterial({ map: this.tex[s], roughness: 0.45, metalness: 0.05, emissive: new THREE.Color(0xffb040), emissiveIntensity: 0 }));
      const mesh = new THREE.Mesh(this.geo, mats); mesh.castShadow = true; mesh.userData.id = i; mesh.visible = false; this.scene.add(mesh);
      const body = new CANNON.Body({ mass: 1, shape: new CANNON.Box(new CANNON.Vec3(HALF, HALF, HALF)), linearDamping: 0.03, angularDamping: 0.04, sleepSpeedLimit: 0.3, sleepTimeLimit: 0.25 });
      body.addEventListener('collide', (e) => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 2.5) this.onClack(Math.min(1, v / 16)); });
      this.dice.push({ id: i, mesh, body, mats, inWorld: false, state: 'hidden', value: null });
    }
  }
  _in(d) { if (!d.inWorld) { this.world.addBody(d.body); d.inWorld = true; } }
  _out(d) { if (d.inWorld) { this.world.removeBody(d.body); d.inWorld = false; } }
  free() { return this.dice.filter((d) => d.state === 'bowl'); }
  // put dice that are not kept/used into the bowl (start of a turn)
  fill(ids) {
    ids.forEach((id, k) => {
      const d = this.dice[id]; d.state = 'bowl'; d.value = null; d.mesh.visible = true; d.mesh.scale.setScalar(1);
      const x = CX + (k - (ids.length - 1) / 2) * (DIE * 1.45);
      d.body.position.set(x, HALF + 0.01, CZ + (Math.random() - 0.5) * 0.3); d.body.velocity.setZero(); d.body.angularVelocity.setZero();
      d.body.quaternion.setFromEuler(0, Math.random() * 6.28, 0); this._in(d); d.body.wakeUp();
      d.mesh.position.copy(d.body.position); d.mesh.quaternion.copy(d.body.quaternion);
    });
  }
  hideAll() { this.dice.forEach((d) => { this._out(d); d.mesh.visible = false; d.state = 'hidden'; d.slot = -1; d.mesh.scale.setScalar(1); }); this.tweens = []; }
  // --- gesture: drag to shake, release to throw ---
  _gesture() {
    const c = this.el; let last = null, path = 0, moved = false;
    const pos = (e) => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }; };
    c.addEventListener('pointerdown', (e) => {
      if (!this.canShake || !this.canShake()) { this._tap(e); return; }
      c.setPointerCapture(e.pointerId); last = pos(e); path = 0; moved = false; this.shaking = true; this.lastV = { x: 0, y: 0 };
    });
    c.addEventListener('pointermove', (e) => {
      if (!this.shaking) return; const p = pos(e), dt = Math.max(8, p.t - last.t);
      const dx = p.x - last.x, dy = p.y - last.y; path += Math.hypot(dx, dy);
      if (!moved && path > 14) { moved = true; this._startShake(); }
      if (moved) { const k = VIEW / c.clientWidth; this._push(dx * k / dt * 1000, dy * k / dt * 1000 * 0.5); this.lastV = { x: dx / dt, y: dy / dt * 0.4 }; }
      last = p;
    });
    const up = (e) => { if (!this.shaking) return; this.shaking = false; if (moved) this._throw(this.lastV); else this._tap(e); };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }
  _tap(e) { const r = this.renderer.domElement.getBoundingClientRect(); const id = this.pick(e.clientX - r.left, e.clientY - r.top); if (id != null && this.onTapDie) this.onTapDie(id, this.dice[id].state); }
  _startShake() { this.rolling = 'shake'; this.onShakeStart && this.onShakeStart(); for (const d of this.free()) { d.value = null; d.body.wakeUp(); d.body.velocity.y += 10; d.body.angularVelocity.set((Math.random() - .5) * 30, (Math.random() - .5) * 30, (Math.random() - .5) * 30); } }
  _push(vx, vz) {
    const cap = 30; vx = Math.max(-cap, Math.min(cap, vx)); vz = Math.max(-cap, Math.min(cap, vz));
    for (const d of this.free()) { const b = d.body; b.wakeUp(); b.velocity.x = b.velocity.x * 0.55 + vx * 0.55; b.velocity.z = b.velocity.z * 0.55 + vz * 0.55; if (b.position.y < 1.4) b.velocity.y += 5 + Math.random() * 5; b.angularVelocity.x += (Math.random() - .5) * 18 + vz * 0.4; b.angularVelocity.z += (Math.random() - .5) * 18 - vx * 0.4; b.angularVelocity.y += (Math.random() - .5) * 10; }
  }
  _throw(v) {
    // fling along the swipe: always fast enough to tumble the whole length of the tray
    let vx = (v.x || 0) * 30, vz = (v.y || 0) * 30; const sp = Math.hypot(vx, vz);
    if (sp < 12) { const a = sp > 0.5 ? Math.atan2(vz, vx) : (Math.random() < 0.5 ? 0 : Math.PI); vx = Math.cos(a) * 14; vz = Math.sin(a) * 4; }
    vx = Math.max(-24, Math.min(24, vx)); vz = Math.max(-8, Math.min(8, vz));
    for (const d of this.free()) { const b = d.body; b.wakeUp(); b.velocity.set(vx * (0.8 + Math.random() * 0.4), 7 + Math.random() * 6, vz + (Math.random() - .5) * 4); b.angularVelocity.set((Math.random() - .5) * 60, (Math.random() - .5) * 40, (Math.random() - .5) * 60); }
    this.rolling = 'settle'; this.rollStart = this.time;
  }
  // button roll: scoop the dice up on one side and toss them across the tray
  autoRoll() {
    this.rolling = 'shake'; this.onShakeStart && this.onShakeStart();
    const fr = this.free(), dir = Math.random() < 0.5 ? 1 : -1;
    fr.forEach((d, k) => { const b = d.body; d.value = null; b.wakeUp(); b.position.set(CX - dir * (HW - 1.2) + (Math.random() - .5) * 0.8, 1.6 + k * 0.55, CZ + (k / Math.max(1, fr.length - 1) - 0.5) * (HD * 1.4)); b.quaternion.setFromEuler(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28); this._out(d); this._in(d); });
    this._throw({ x: dir * (0.55 + Math.random() * 0.25), y: (Math.random() - .5) * 0.2 });
  }
  _face(d) { let best = 0, by = -2; AXES.forEach((a, i) => { const y = a.clone().applyQuaternion(d.mesh.quaternion).y; if (y > by) { by = y; best = i; } }); return best; }
  _settle() {
    if (this.rolling !== 'settle') return;
    const el = this.time - this.rollStart, fr = this.free();
    const still = fr.every((d) => d.body.sleepState === CANNON.Body.SLEEPING || (d.body.velocity.length() < 0.12 && d.body.angularVelocity.length() < 0.2));
    if (!((still && el > 0.6) || el > 3.2)) return;
    const res = {};
    for (const d of fr) {
      const fi = this._face(d), cur = AXES[fi].clone().applyQuaternion(d.mesh.quaternion);
      const p = d.mesh.position.clone(); p.y = HALF;
      p.x = Math.max(CX - HW + HALF * 1.45, Math.min(CX + HW - HALF * 1.45, p.x)); p.z = Math.max(CZ - HD + HALF * 1.2, Math.min(CZ + HD - HALF * 1.2, p.z));
      if (cur.y < 0.985 || d.mesh.position.y > HALF + 0.05) { const q = new THREE.Quaternion().setFromUnitVectors(cur, UP).multiply(d.mesh.quaternion.clone()); this._out(d); this.tween(d.mesh, p, q, 0.22, () => this._resync(d)); }
      d.value = FACES[fi]; res[d.id] = d.value;
    }
    this.rolling = false; this.onSettle && this.onSettle(res);
  }
  _resync(d) { d.body.position.copy(d.mesh.position); d.body.quaternion.copy(d.mesh.quaternion); d.body.velocity.setZero(); d.body.angularVelocity.setZero(); if (d.state === 'bowl') this._in(d); }
  upQuat(d) { const fi = this._face(d); return new THREE.Quaternion().setFromUnitVectors(AXES[fi], UP); }
  take(id, slot) { const d = this.dice[id]; this._out(d); d.state = 'kept'; d.slot = slot; this.tween(d.mesh, NOTCH[slot], this.upQuat(d), 0.28, null, 0.9, KEEP_S); }
  reslot(order) { order.forEach((id, i) => { const d = this.dice[id]; if (d.slot !== i) { d.slot = i; this.tween(d.mesh, NOTCH[i], d.mesh.quaternion.clone(), 0.2, null, 0.3); } }); }
  give(id) {
    const d = this.dice[id]; d.state = 'bowl'; d.mesh.visible = true;
    let p; for (let t = 0; t < 40; t++) { p = new THREE.Vector3(CX + (Math.random() * 2 - 1) * (HW - DIE), HALF, CZ + (Math.random() * 2 - 1) * (HD - HALF * 1.3)); if (this.free().every((o) => o === d || o.mesh.position.distanceTo(p) > DIE * 1.3)) break; }
    const fi = FACES.indexOf(d.value); const q = new THREE.Quaternion().setFromAxisAngle(UP, Math.random() * 6.28).multiply(new THREE.Quaternion().setFromUnitVectors(AXES[fi >= 0 ? fi : 2], UP));
    d.slot = -1; this.tween(d.mesh, p, q, 0.3, () => this._resync(d), 0.9, 1);
  }
  spend(id) { const d = this.dice[id]; { this._out(d); const p = d.mesh.position.clone(); p.y += 2; this.tween(d.mesh, p, d.mesh.quaternion.clone(), 0.3, () => { d.mesh.visible = false; }, 0, 0.05); } d.state = 'used'; }
  setGlow(ids) { this.glow = new Set(ids); }
  tween(obj, pos, quat, dur, done, arc = 0, s1 = null) { this.tweens = this.tweens.filter((t) => t.obj !== obj); this.tweens.push({ obj, p0: obj.position.clone(), p1: pos.clone(), q0: obj.quaternion.clone(), q1: quat.clone(), s0: obj.scale.x, s1: s1 ?? obj.scale.x, t: 0, dur, done, arc }); }
  pick(x, y) {
    const w = this.renderer.domElement.clientWidth, h = this.renderer.domElement.clientHeight; this.ray.setFromCamera(new THREE.Vector2(x / w * 2 - 1, -(y / h) * 2 + 1), this.camera);
    const live = this.dice.filter((d) => d.state === 'bowl' || d.state === 'kept'); const hit = this.ray.intersectObjects(live.map((d) => d.mesh)); if (hit.length) return hit[0].object.userData.id;
    let best = null, bd = 34; for (const d of live) { const v = d.mesh.position.clone().project(this.camera), sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h, dd = Math.hypot(sx - x, sy - y); if (dd < bd) { bd = dd; best = d.id; } } return best;
  }
  resize() { const w = this.el.clientWidth, h0 = this.el.clientHeight; if (!w || !h0) return; const h = Math.round(h0 * (1 + EX)); this.renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); this.renderer.setSize(w, h, false); const cs = this.renderer.domElement.style; cs.width = w + 'px'; cs.height = h + 'px'; cs.top = -(h - h0) + 'px'; this.camera.updateProjectionMatrix(); }
  _loop(now) {
    requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.time += dt;
    if (document.hidden || !this.el.offsetParent) return;
    this.world.step(1 / 120, dt, 8);
    for (const d of this.dice) if (d.inWorld && !this.tweens.some((t) => t.obj === d.mesh)) { d.mesh.position.copy(d.body.position); d.mesh.quaternion.copy(d.body.quaternion); }
    this.tweens = this.tweens.filter((tw) => { tw.t += dt / tw.dur; const k = Math.min(1, tw.t), e = 1 - Math.pow(1 - k, 3); tw.obj.position.lerpVectors(tw.p0, tw.p1, e); tw.obj.position.y += Math.sin(k * Math.PI) * tw.arc; tw.obj.quaternion.slerpQuaternions(tw.q0, tw.q1, e); tw.obj.scale.setScalar(tw.s0 + (tw.s1 - tw.s0) * e); if (k >= 1) { tw.done && tw.done(); return false; } return true; });
    this._settle();
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 5);
    for (const d of this.dice) { const g = this.glow && this.glow.has(d.id); for (const m of d.mats) m.emissiveIntensity = g ? 0.18 + pulse * 0.22 : 0; }
    this.warm.intensity = 17 + Math.sin(this.time * 6.3) * 1.5;
    this.renderer.render(this.scene, this.camera);
  }
}
