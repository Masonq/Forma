// Ritual bowl with physical 3D dice. Dice are shaken by dragging a finger and thrown on release.
import * as THREE from './lib/three.module.min.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';
import * as CANNON from './lib/cannon-es.js';

export const FACES = ['blade', 'blade', 'fire', 'fire', 'seal', 'eye']; // +x -x +y -y +z -z
const AXES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((v) => new THREE.Vector3(...v));
// Table image table.webp (1536x540): velvet floor centre (770,260) px, half-width 570 px; notches at y=366
const IMG = { w: 1536, h: 770, cx: 770, cy: 258, a: 570, notchY: 366, notchX: [384, 582, 766, 950, 1144] };
const HW = 4.0, HD = 1.06;   // floor half-width / half-depth (world)
const PPU = IMG.a / HW;
const ELEV = Math.PI / 6;    // 30 degrees
const VIEW = IMG.w / PPU;
const CX = (IMG.cx - IMG.w / 2) / PPU, CZ = 0;
const DIE = 0.92, HALF = DIE / 2;
const KEEP_S = 0.82;
const NOTCH = IMG.notchX.map((x) => { const yc = 0.12 + HALF * KEEP_S; return new THREE.Vector3((x - IMG.w / 2) / PPU, yc, ((IMG.notchY - IMG.cy) / PPU + yc * Math.cos(ELEV)) / Math.sin(ELEV)); });
const EX = 0.95;            // canvas extends this fraction of the bowl height above it, so flying dice are never cut
const UP = new THREE.Vector3(0, 1, 0);
const HOLD_Y = 3.0;        // height the dice hover at while held in the hand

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
    this.dice = []; this.tweens = []; this.rings = []; this.time = 0;
    this.ringGeo = new THREE.RingGeometry(0.4, 0.5, 48); this.last = performance.now();
    this.ray = new THREE.Raycaster();
    this.resize(); new ResizeObserver(() => this.resize()).observe(el);
    this._gesture();
    this._loop = this._loop.bind(this); requestAnimationFrame(this._loop);
  }
  _physics() {
    const w = this.world = new CANNON.World({ gravity: new CANNON.Vec3(0, -78, 0) });
    w.solver.iterations = 14; w.allowSleep = true;
    w.defaultContactMaterial.friction = 0.38; w.defaultContactMaterial.restitution = 0.42;
    const g = this.ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() }); g.quaternion.setFromEuler(-Math.PI / 2, 0, 0); w.addBody(g);
    const box = (x, y, z, hx, hy, hz) => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(hx, hy, hz)) }); b.position.set(x, y, z); w.addBody(b); };
    box(CX - HW - 0.5, 1.1, CZ, 0.5, 1.1, HD + 1); box(CX + HW + 0.5, 1.1, CZ, 0.5, 1.1, HD + 1);
    box(CX, 1.1, CZ - HD - 0.5, HW + 1, 1.1, 0.5); box(CX, 1.1, CZ + HD + 0.5, HW + 1, 1.1, 0.5);
    const lid = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(HW + 2, 0.5, HD + 2)) }); lid.position.set(CX, 5.2, CZ); w.addBody(lid);
  }
  setCount(n) {
    this.dice.forEach((d) => { this.scene.remove(d.mesh); this._out(d); });
    this.dice = [];
    for (let i = 0; i < n; i++) {
      const mats = FACES.map((s) => new THREE.MeshStandardMaterial({ map: this.tex[s], roughness: 0.45, metalness: 0.05, emissive: new THREE.Color(0xffb040), emissiveIntensity: 0 }));
      const mesh = new THREE.Mesh(this.geo, mats); mesh.castShadow = true; mesh.userData.id = i; mesh.visible = false; this.scene.add(mesh);
      const body = new CANNON.Body({ mass: 1, shape: new CANNON.Box(new CANNON.Vec3(HALF, HALF, HALF)), linearDamping: 0.04, angularDamping: 0.06, sleepSpeedLimit: 0.3, sleepTimeLimit: 0.25 });
      body.addEventListener('collide', (e) => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 4) this.onClack(Math.min(1, v / 26)); const d = this.dice[i]; if (e.body === this.ground && v > 4 && this.rolling === 'settle' && this.time - (d.ring || 0) > 0.18) { d.ring = this.time; this._ring(body.position.x, body.position.z, Math.min(1.25, v / 20), 0.03, i % 2 ? 0x8fe6ff : 0xffc860); } });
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
  // --- gesture: press the table and the dice jump into the hand, they hover and tumble under the finger, release throws them ---
  _gesture() {
    const c = this.el; let st = null;
    c.addEventListener('pointerdown', (e) => {
      if (!this.canShake || !this.canShake()) { this._tap(e); return; }
      c.setPointerCapture(e.pointerId);
      st = { x: e.clientX, y: e.clientY, held: false, cx: e.clientX, cy: e.clientY };
      st.timer = setTimeout(() => { if (st && !st.held) { st.held = true; this._grab(st.cx, st.cy); } }, 210);
    });
    c.addEventListener('pointermove', (e) => {
      if (!st) return; st.cx = e.clientX; st.cy = e.clientY;
      if (!st.held && Math.hypot(e.clientX - st.x, e.clientY - st.y) > 10) { st.held = true; clearTimeout(st.timer); this._grab(e.clientX, e.clientY); }
      if (st.held) this._aim(e.clientX, e.clientY);
    });
    const up = (e) => { if (!st) return; clearTimeout(st.timer); const s = st; st = null; if (s.held) this._release(); else this._tap(e); };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }
  _tap(e) { const r = this.renderer.domElement.getBoundingClientRect(); const id = this.pick(e.clientX - r.left, e.clientY - r.top); if (id != null && this.onTapDie) this.onTapDie(id, this.dice[id].state); }
  // screen point -> point on the horizontal plane at height h
  _worldAt(cx, cy, h) {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.ray.setFromCamera(new THREE.Vector2((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), this.camera);
    const o = this.ray.ray.origin, d = this.ray.ray.direction, t = (h - o.y) / d.y;
    return new THREE.Vector3(Math.max(CX - HW - 0.3, Math.min(CX + HW + 0.3, o.x + d.x * t)), h, Math.max(CZ - HD - 1.5, Math.min(CZ + HD + 0.4, o.z + d.z * t)));
  }
  _grab(cx, cy, target) {
    this.rolling = 'hold'; this.onShakeStart && this.onShakeStart();
    const fr = this.free(), n = fr.length;
    fr.forEach((d, k) => { d.value = null; d.ring = 0; this.tweens = this.tweens.filter((t) => t.obj !== d.mesh); this._in(d); d.body.wakeUp(); d.orb = { r: k === 0 ? 0 : 0.62, ph: k / Math.max(1, n - 1) * 6.283, w: 1.2 + Math.random() * 0.8, h: (k % 3) * 0.32, bw: 4 + Math.random() * 3 }; d.spin = new THREE.Vector3((Math.random() - .5) * 2, (Math.random() - .5) * 2, (Math.random() - .5) * 2).normalize().multiplyScalar(5 + Math.random() * 4); });
    const p = target || this._worldAt(cx, cy, HOLD_Y);
    this._hold = { p, s: [{ p: p.clone(), t: performance.now() }] };
  }
  _aim(cx, cy) {
    if (!this._hold) return; const p = this._worldAt(cx, cy, HOLD_Y), t = performance.now();
    this._hold.p = p; this._hold.s.push({ p: p.clone(), t }); while (this._hold.s.length > 2 && t - this._hold.s[0].t > 110) this._hold.s.shift();
  }
  // every frame while held: pull each die towards its spot in the hand and keep it tumbling
  _holdStep() {
    const h = this._hold; if (!h) return; const fr = this.free(), t = this.time;
    for (const d of fr) {
      const b = d.body, o = d.orb, an = o.ph + t * o.w;
      const tx = h.p.x + Math.cos(an) * o.r, tz = h.p.z + Math.sin(an) * o.r * 0.8, ty = h.p.y + o.h + Math.sin(t * o.bw + o.ph) * 0.1;
      // soft spring: the cluster lags and swings behind the finger, dice knock into each other and tumble
      const vx = (tx - b.position.x) * 9, vy = (ty - b.position.y) * 9, vz = (tz - b.position.z) * 9, m = Math.hypot(vx, vy, vz), k = m > 36 ? 36 / m : 1;
      b.velocity.x += (vx * k - b.velocity.x) * 0.35; b.velocity.y = vy * k; b.velocity.z += (vz * k - b.velocity.z) * 0.35;
      // spin follows the swing (rolling along the motion) plus a slow wobble
      const sx = b.velocity.z * 1.4 + d.spin.x, sz = -b.velocity.x * 1.4 + d.spin.z;
      b.angularVelocity.x += (sx - b.angularVelocity.x) * 0.12; b.angularVelocity.y += (d.spin.y - b.angularVelocity.y) * 0.12; b.angularVelocity.z += (sz - b.angularVelocity.z) * 0.12;
    }
  }
  // release: the dice drop out of the hand almost where they are, keeping some of the swing, and land in the tray
  _release(force) {
    const h = this._hold; if (!h) return; this._hold = null;
    let v;
    if (force) v = force;
    else { const s = h.s, a = s[0], z = s[s.length - 1], dt = Math.max(0.03, (z.t - a.t) / 1000); v = new THREE.Vector3((z.p.x - a.p.x) / dt, 0, (z.p.z - a.p.z) / dt); if (performance.now() - z.t > 140) v.set(0, 0, 0); }
    v.multiplyScalar(0.45); const sp = Math.hypot(v.x, v.z); if (sp > 11) v.multiplyScalar(11 / sp);
    const fr = this.free();
    for (const d of fr) {
      const b = d.body; b.wakeUp();
      // pull back towards the tray when released over the rim
      const ix = Math.max(CX - HW + 0.8, Math.min(CX + HW - 0.8, b.position.x)) - b.position.x, iz = Math.max(CZ - HD + 0.5, Math.min(CZ + HD - 0.5, b.position.z)) - b.position.z;
      b.velocity.set(v.x + ix * 3.2 + (Math.random() - .5) * 2, -1 - Math.random() * 2, v.z + iz * 3.2 + (Math.random() - .5) * 2);
      b.angularVelocity.set(b.angularVelocity.x * 0.6 + (Math.random() - .5) * 34, (Math.random() - .5) * 14, b.angularVelocity.z * 0.6 + (Math.random() - .5) * 34);
    }
    // flash of rings around the falling dice, like in the reference
    fr.slice(0, 3).forEach((d, k) => setTimeout(() => this._ring(d.body.position.x, d.body.position.z, 0.9, d.body.position.y, k % 2 ? 0x8fe6ff : 0xffc860), k * 40));
    this.rolling = 'settle'; this.rollStart = this.time;
  }
  // button roll: the dice jump into the hand on one side, shake for a moment and are thrown across the tray
  autoRoll() {
    const dir = Math.random() < 0.5 ? 1 : -1;
    this._grab(0, 0, new THREE.Vector3(CX + dir * (HW - 0.6), HOLD_Y, CZ - HD - 0.9));
    this._auto = { t0: this.time, dir };
  }
  _autoStep() {
    const A = this._auto; if (!A || !this._hold) { this._auto = null; return; } const el = this.time - A.t0, T = 0.85, k = Math.min(1, el / T), e = k * k * (3 - 2 * k);
    // arc from a back corner over the rim towards the middle of the tray
    const ang = Math.PI * (0.15 + e * 0.75);
    this._hold.p.set(CX + A.dir * Math.cos(ang) * (HW - 0.6), HOLD_Y + Math.sin(e * Math.PI) * 0.4, CZ - HD - 0.9 + Math.sin(ang) * (HD + 0.9) * 0.9);
    if (el > T) { this._auto = null; this._release(new THREE.Vector3(-A.dir * 12, 0, 3)); }
  }
  _ring(x, z, k, y = 0.03, col = 0xffc860) {
    const m = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); this.scene.add(m); this.rings.push({ m, t: 0, k });
  }
  _face(d) { let best = 0, by = -2; AXES.forEach((a, i) => { const y = a.clone().applyQuaternion(d.mesh.quaternion).y; if (y > by) { by = y; best = i; } }); return best; }
  _settle() {
    if (this.rolling !== 'settle') return;
    const el = this.time - this.rollStart, fr = this.free();
    const still = fr.every((d) => d.body.sleepState === CANNON.Body.SLEEPING || (d.body.velocity.length() < 0.18 && d.body.angularVelocity.length() < 0.3));
    if (!((still && el > 0.35) || el > 2.6)) return;
    const res = {}, placed = [];
    const ok = (p) => placed.every((q) => Math.hypot(q.x - p.x, q.z - p.z) > DIE * 1.12);
    const clampP = (p) => { p.x = Math.max(CX - HW + HALF * 1.45, Math.min(CX + HW - HALF * 1.45, p.x)); p.z = Math.max(CZ - HD + HALF * 1.2, Math.min(CZ + HD - HALF * 1.2, p.z)); return p; };
    [...fr].sort((a, b) => a.mesh.position.y - b.mesh.position.y).forEach((d) => {
      const fi = this._face(d), cur = AXES[fi].clone().applyQuaternion(d.mesh.quaternion);
      let p = clampP(d.mesh.position.clone()); p.y = HALF;
      if (!ok(p)) { const p0 = p.clone(); for (let r = 0.3; r < 5 && !ok(p); r += 0.15) for (let k = 0; k < 16; k++) { const c = clampP(new THREE.Vector3(p0.x + Math.cos(k / 16 * 6.283) * r, HALF, p0.z + Math.sin(k / 16 * 6.283) * r)); if (ok(c)) { p = c; break; } } }
      placed.push(p);
      if (cur.y < 0.985 || d.mesh.position.distanceTo(p) > 0.05) { const q = new THREE.Quaternion().setFromUnitVectors(cur, UP).multiply(d.mesh.quaternion.clone()); this._out(d); this.tween(d.mesh, p, q, 0.24, () => this._resync(d), d.mesh.position.y > HALF + 0.3 ? 0.35 : 0); }
      d.value = FACES[fi]; res[d.id] = d.value;
    });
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
    this._autoStep(); this._holdStep();
    this.world.step(1 / 120, dt, 8);
    for (const d of this.dice) if (d.inWorld && !this.tweens.some((t) => t.obj === d.mesh)) { d.mesh.position.copy(d.body.position); d.mesh.quaternion.copy(d.body.quaternion); }
    this.tweens = this.tweens.filter((tw) => { tw.t += dt / tw.dur; const k = Math.min(1, tw.t), e = 1 - Math.pow(1 - k, 3); tw.obj.position.lerpVectors(tw.p0, tw.p1, e); tw.obj.position.y += Math.sin(k * Math.PI) * tw.arc; tw.obj.quaternion.slerpQuaternions(tw.q0, tw.q1, e); tw.obj.scale.setScalar(tw.s0 + (tw.s1 - tw.s0) * e); if (k >= 1) { tw.done && tw.done(); return false; } return true; });
    this._settle();
    this.rings = this.rings.filter((r) => { r.t += dt / 0.5; const e = 1 - Math.pow(1 - Math.min(1, r.t), 2); r.m.scale.setScalar((0.7 + e * 1.9) * r.k); r.m.material.opacity = 0.9 * (1 - Math.min(1, r.t)); if (r.t >= 1) { this.scene.remove(r.m); r.m.material.dispose(); return false; } return true; });
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 5);
    for (const d of this.dice) { const g = this.glow && this.glow.has(d.id); for (const m of d.mats) m.emissiveIntensity = g ? 0.18 + pulse * 0.22 : 0; }
    this.warm.intensity = 17 + Math.sin(this.time * 6.3) * 1.5;
    this.renderer.render(this.scene, this.camera);
  }
}
