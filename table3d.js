// Ritual bowl with physical 3D dice. Dice are shaken by dragging a finger and thrown on release.
import * as THREE from './lib/three.module.min.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';
import * as CANNON from './lib/cannon-es.js';

export const FACES = ['blade', 'blade', 'fire', 'fire', 'seal', 'eye']; // +x -x +y -y +z -z
const AXES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((v) => new THREE.Vector3(...v));
// The altar (shared by every hall) as seen in hall coordinates (864 px wide). The dice canvas covers its band y 760..1050.
// Velvet floor (trapezoid in perspective): back edge y=868, x 95..770; front edge y=995, x 25..840.
const IMG = { w: 864, h: 290, cx: 432.5, cy: 931.5 - 760, a: 407.5 };
const HW = 4.4;
const PPU = IMG.a / HW;
const ELEV = Math.PI / 6;    // 30 degrees
const VIEW = IMG.w / PPU;
const CX = (IMG.cx - IMG.w / 2) / PPU, CZ = 0, CZ_ = 0;
const HD = 63.5 / (Math.sin(ELEV) * PPU), WB = 337.5 / PPU, WF = 407.5 / PPU, FA = WF, FB = HD;
const xLim = (z) => WB + (Math.max(-HD, Math.min(HD, z - CZ_)) + HD) / (2 * HD) * (WF - WB);
const DIE = 0.92, HALF = DIE / 2;
// The velvet is split in two: a back strip where kept dice rest on golden seals, and the play area in front where the throw lands.
const KEEP_D = 1.0, DIV_Z = CZ - HD + KEEP_D, PZ = (DIV_Z + CZ + HD) / 2, PD = (CZ + HD - DIV_Z) / 2;   // play area: centre PZ, half-depth PD
const KEEP_S = 1;
const NOTCH = [-2, -1, 0, 1, 2].map((k) => new THREE.Vector3(CX + k * 1.36, HALF * KEEP_S + 0.01, CZ - HD + KEEP_D / 2));
const RIM_Y = 0;
const EX = 1.9;             // canvas extends this fraction of the bowl height above it, so flying dice are never cut
const UP = new THREE.Vector3(0, 1, 0);
const HOLD_Y = 3.0;        // height the dice hover at while held in the hand

const w_steps = (t) => t.world.stepnumber;
export class Bowl {
  constructor(el, { faceUrl, onClack } = {}) {
    this.el = el; this.onClack = onClack || (() => {});
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true; r.localClippingEnabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.setClearColor(0, 0);
    el.appendChild(r.domElement); el.style.touchAction = 'none'; r.domElement.style.pointerEvents = 'none';
    this.scene = new THREE.Scene();
    const D = 20;
    this.camera = new THREE.OrthographicCamera(-VIEW / 2 - CX, VIEW / 2 - CX, (IMG.cy + EX * IMG.h) / PPU, -(IMG.h - IMG.cy) / PPU, 0.1, 80);
    this.camera.position.set(CX, D * Math.sin(ELEV), D * Math.cos(ELEV)); this.camera.lookAt(CX, 0, 0);
    this.scene.add(new THREE.HemisphereLight(0xd8dde4, 0x2a1208, 1.1));
    const key = new THREE.DirectionalLight(0xfff0d8, 2.0); key.position.set(-4, 14, 10); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 40 }); key.shadow.bias = -0.0008; this.scene.add(key);
    this.warm = new THREE.PointLight(0xff9a4a, 18, 14, 1.6); this.warm.position.set(-3.5, 3, 6); this.scene.add(this.warm);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(FA * 2 + 1, FB * 2 + 1), new THREE.ShadowMaterial({ opacity: 0.45 }));
    sc.rotation.x = -Math.PI / 2; sc.position.set(CX, 0.002, CZ); sc.receiveShadow = true; this.scene.add(sc);
    this._physics();
    // golden seals for the kept dice
    { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.translate(128, 128);
      x.strokeStyle = '#ffd27a'; x.shadowColor = '#ffb040'; x.shadowBlur = 10;
      x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 112, 0, 6.283); x.stroke(); x.lineWidth = 2.5; x.beginPath(); x.arc(0, 0, 96, 0, 6.283); x.stroke();
      for (let k = 0; k < 24; k++) { x.save(); x.rotate(k / 24 * 6.283); x.lineWidth = k % 3 ? 2 : 4; x.beginPath(); x.moveTo(0, -96); x.lineTo(0, k % 3 ? -104 : -110); x.stroke(); x.restore(); }
      x.lineWidth = 2; x.beginPath(); for (let k = 0; k <= 5; k++) { const a = -Math.PI / 2 + k * 4 * Math.PI / 5; x.lineTo(Math.cos(a) * 84, Math.sin(a) * 84); } x.stroke();
      x.globalAlpha = 0.35; x.fillStyle = '#ff9a30'; x.beginPath(); x.arc(0, 0, 60, 0, 6.283); x.fill();
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      this.seals = NOTCH.map((p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(p.x, 0.012, p.z); this.scene.add(m); return m; });
      const cord = new THREE.Mesh(new THREE.BoxGeometry(xLim(DIV_Z) * 2 - 0.1, 0.05, 0.06), new THREE.MeshStandardMaterial({ color: 0xc9953f, metalness: 0.9, roughness: 0.35, emissive: 0x3a2205 })); cord.position.set(CX, 0.025, DIV_Z); cord.castShadow = true; cord.visible = false; this.scene.add(cord); }
    const L = new THREE.TextureLoader();
    this.tex = {}; this.mask = {};
    // glow masks: only the carved symbol lights up, not the whole bone face
    const mkMask = (s, img) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); const D = x.getImageData(0, 0, c.width, c.height), a = D.data;
      for (let i = 0; i < a.length; i += 4) { const r = a[i], g = a[i + 1], b = a[i + 2], sat = (Math.max(r, g, b) - Math.min(r, g, b)) / 255, lum = (r * 0.3 + g * 0.59 + b * 0.11) / 255; const k = Math.max(0, Math.min(1, (sat - 0.22) * 3.2 + (0.78 - lum) * 1.6)); a[i] = a[i + 1] = a[i + 2] = Math.round(k * 255); a[i + 3] = 255; }
      x.putImageData(D, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; this.mask[s] = t;
      for (const d of this.dice) for (const m of d.mats) if (m.userData.sym === s) { m.emissiveMap = t; m.needsUpdate = true; } };
    for (const s of ['blade', 'fire', 'seal', 'eye']) { const t = L.load(`${faceUrl}face_${s}.webp`, (tt) => mkMask(s, tt.image)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; this.tex[s] = t; }
    this.hiGeo = new THREE.RingGeometry(0.62, 0.78, 48);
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
    this.mDie = new CANNON.Material('die'); this.mWall = new CANNON.Material('wall'); this.mFloor = new CANNON.Material('floor');
    w.addContactMaterial(new CANNON.ContactMaterial(this.mDie, this.mDie, { friction: 0.2, restitution: 0.3 }));
    w.addContactMaterial(new CANNON.ContactMaterial(this.mDie, this.mWall, { friction: 0.15, restitution: 0.55 }));
    w.addContactMaterial(new CANNON.ContactMaterial(this.mDie, this.mFloor, { friction: 0.75, restitution: 0.32 }));
    const g = this.ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane(), material: this.mFloor }); g.quaternion.setFromEuler(-Math.PI / 2, 0, 0); w.addBody(g);
    const box = (x, y, z, hx, hy, hz, ry = 0) => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(hx, hy, hz)), material: this.mWall }); b.position.set(x, y, z); if (ry) b.quaternion.setFromEuler(0, ry, 0); w.addBody(b); };
    const T = 1.5, ang = Math.atan2(WF - WB, 2 * HD), mid = (WB + WF) / 2, len = Math.hypot(2 * HD, WF - WB) / 2 + 1.2;
    box(CX - mid - T * Math.cos(ang), 6, CZ, T, 6, len, -ang); box(CX + mid + T * Math.cos(ang), 6, CZ, T, 6, len, ang);
    box(CX, 6, DIV_Z - T, WF + 1, 6, T);   // the divider: thrown dice never reach the kept strip
    box(CX, 6, CZ + HD + T, WF + 1, 6, T);
    const lid = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(FA + 3, 0.5, FB + 3)) }); lid.position.set(CX, 12.5, CZ); w.addBody(lid);
    // hand: spring-damper forces every physics sub-step, so contacts between dice are always resolved (no dice merging)
    w.addEventListener('preStep', () => this._holdForces());
    w.addEventListener('preStep', () => this._unstack());
  }
  setCount(n) {
    this.dice.forEach((d) => { this.scene.remove(d.mesh); this.scene.remove(d.hi); this._out(d); });
    this.dice = [];
    for (let i = 0; i < n; i++) {
      const mats = FACES.map((s) => { const m = new THREE.MeshStandardMaterial({ map: this.tex[s], roughness: 0.45, metalness: 0.05, emissive: new THREE.Color(0xffc050), emissiveIntensity: 0, emissiveMap: this.mask[s] || null }); m.userData.sym = s; return m; });
      const hi = new THREE.Mesh(this.hiGeo, new THREE.MeshBasicMaterial({ color: 0xffc860, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); hi.rotation.x = -Math.PI / 2; hi.visible = false; this.scene.add(hi);
      const mesh = new THREE.Mesh(this.geo, mats); mesh.castShadow = true; mesh.userData.id = i; mesh.visible = false; this.scene.add(mesh);
      const body = new CANNON.Body({ mass: 1, material: this.mDie, shape: new CANNON.Box(new CANNON.Vec3(HALF, HALF, HALF)), linearDamping: 0.12, angularDamping: 0.3, sleepSpeedLimit: 0.3, sleepTimeLimit: 0.25 });
      body.addEventListener('collide', (e) => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (this._sim) return; if (v > 4) this.onClack(Math.min(1, v / 26)); const d = this.dice[i]; if (e.body === this.ground && v > 4 && this.rolling === 'settle' && this.time - (d.ring || 0) > 0.18) { d.ring = this.time; this._ring(body.position.x, body.position.z, Math.min(1.25, v / 20), 0.03, i % 2 ? 0x8fe6ff : 0xffc860); } });
      this.dice.push({ id: i, mesh, body, mats, hi, faces: FACES.slice(), inWorld: false, state: 'hidden', value: null });
    }
  }
  _in(d) { if (!d.inWorld) { this.world.addBody(d.body); d.inWorld = true; } }
  _out(d) { if (d.inWorld) { this.world.removeBody(d.body); d.inWorld = false; } }
  free() { return this.dice.filter((d) => d.state === 'bowl'); }
  // put dice that are not kept/used into the bowl (start of a turn)
  fill(ids) {
    this.frozen = false;
    ids.forEach((id, k) => {
      const d = this.dice[id]; d.state = 'bowl'; d.value = null; d.mesh.visible = true; d.mesh.scale.setScalar(1); this._clip(d, false);
      const x = CX + (k - (ids.length - 1) / 2) * (DIE * 1.5);
      d.body.position.set(x, HALF + 0.01, PZ + (Math.random() - 0.5) * 0.2); d.body.velocity.setZero(); d.body.angularVelocity.setZero();
      const fu = Math.floor(Math.random() * 6); const q = new THREE.Quaternion().setFromAxisAngle(UP, Math.random() * 6.28).multiply(new THREE.Quaternion().setFromUnitVectors(AXES[fu], UP)); d.body.quaternion.set(q.x, q.y, q.z, q.w); this._in(d); d.body.wakeUp();
      d.mesh.position.copy(d.body.position); d.mesh.quaternion.copy(d.body.quaternion);
    });
  }
  hideAll() { this._hold = null; this._auto = null; this.rolling = false; this.dice.forEach((d) => { this._out(d); d.mesh.visible = false; d.state = 'hidden'; d.slot = -1; d.mesh.scale.setScalar(1); }); this.tweens = []; }   // a throw still in the air (left battle) is dropped
  // --- gesture: press the table and the dice jump into the hand, they hover and tumble under the finger, release throws them ---
  // Gesture: press the table -> the dice jump into the hand at once. Lift them UP (at least ~a finger's width above the tray),
  // shake, release -> throw. Released without lifting -> nothing happens: the dice go back exactly as they were, no roll is used.
  _gesture() {
    const c = this.el; let st = null;
    c.addEventListener('pointerdown', (e) => {
      if (!this.canShake || !this.canShake()) { this._tap(e); return; }
      c.setPointerCapture(e.pointerId);
      const r = this.renderer.domElement.getBoundingClientRect(), die = this.pick(e.clientX - r.left, e.clientY - r.top);
      st = { x: e.clientX, y: e.clientY, t: performance.now(), held: false, die, far: 0 };
      // a press on or next to a die may be a tap to keep it: lift only after the finger clearly moves; anywhere else lift at once
      if (die == null) { st.held = true; this._grab(e.clientX, e.clientY); }
      else { const me = st; setTimeout(() => { if (st === me && !me.held) { me.held = true; me.long = true; this._grab(me.lx ?? me.x, me.ly ?? me.y); } }, 260); }
    });
    c.addEventListener('pointermove', (e) => {
      if (!st) return;
      st.far = Math.max(st.far, Math.hypot(e.clientX - st.x, e.clientY - st.y)); st.lx = e.clientX; st.ly = e.clientY;
      if (!st.held && st.far > 22) { st.held = true; this._grab(e.clientX, e.clientY); }
      if (st.held) this._aim(e.clientX, e.clientY);
    });
    const up = (e) => {
      if (!st) return; const s = st; st = null;
      if (!s.held) return this._tapId(s.die);
      // a quick short press on a die that slipped a little is still a tap, never a throw
      if (s.die != null && performance.now() - s.t < 320 && s.far < 45) { this._cancel(); return this._tapId(s.die); }
      if (this._hold && this._hold.lifted && e.type === 'pointerup') this._release(); else this._cancel();
    };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }
  pickExact(e) {
    const r = this.renderer.domElement.getBoundingClientRect(); this.ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), this.camera);
    const live = this.dice.filter((d) => (d.state === 'bowl' || d.state === 'kept') && d.value); const hit = this.ray.intersectObjects(live.map((d) => d.mesh)); return hit.length ? hit[0].object.userData.id : null;
  }
  _tapId(id) { const d = id != null && this.dice[id]; if (d && this.onTapDie && d.state !== 'hidden') this.onTapDie(id, d.state === 'kept' ? 'kept' : 'bowl'); }
  _tap(e) { const r = this.renderer.domElement.getBoundingClientRect(); const id = this.pick(e.clientX - r.left, e.clientY - r.top); if (id != null && this.onTapDie) this.onTapDie(id, this.dice[id].state); }
  // finger -> point on the upright plane through the middle of the tray: left/right moves along the tray, up/down lifts the dice
  // above it (up to the demon's chest). Dice always stay above the velvet, so they can only fall into the tray.
  _worldAt(cx, cy) {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.ray.setFromCamera(new THREE.Vector2((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), this.camera);
    const o = this.ray.ray.origin, d = this.ray.ray.direction, t = (PZ - o.z) / d.z;
    return new THREE.Vector3(Math.max(CX - WB + 1.0, Math.min(CX + WB - 1.0, o.x + d.x * t)), Math.max(1.5, Math.min(this.yMax || 7, o.y + d.y * t)), PZ);
  }
  _grab(cx, cy, target) {
    this.rolling = 'hold'; this.frozen = false; this.onHoldStart && this.onHoldStart();
    const fr = this.free(), n = fr.length;
    fr.forEach((d, k) => {
      d.home = { p: d.mesh.position.clone(), q: d.mesh.quaternion.clone() }; d.ring = 0;
      this.tweens = this.tweens.filter((t) => t.obj !== d.mesh); this._resync(d); this._in(d); d.body.wakeUp();
      d.body.velocity.set((Math.random() - .5) * 3, 9 + Math.random() * 3, (Math.random() - .5) * 2);
      d.orb = { r: k === 0 ? 0 : 0.62, ph: k / Math.max(1, n - 1) * 6.283, w: 1.6 + Math.random() * 1.2, h: (k % 3) * 0.32, bw: 5 + Math.random() * 3 };
      d.spin = new THREE.Vector3((Math.random() - .5) * 2, (Math.random() - .5) * 2, (Math.random() - .5) * 2).normalize().multiplyScalar(30 + Math.random() * 10);
    });
    const p = target || this._worldAt(cx, cy); p.y = Math.max(p.y, 2.2);
    this._hold = { p, s: [{ p: p.clone(), t: performance.now() }], lifted: !!target, y0: p.y };
  }
  // released without lifting: put the dice back exactly as they lay, nothing is thrown
  _cancel() {
    const h = this._hold; if (!h) return; this._hold = null; this._auto = null;
    for (const d of this.free()) { this._out(d); if (d.home) this.tween(d.mesh, d.home.p, d.home.q, 0.25, () => this._resync(d), 0.3); }
    this.frozen = true; this.rolling = false; this.onHoldCancel && this.onHoldCancel();
    setTimeout(() => this._declump(), 380);
  }
  // safety net: two resting dice must never share a spot (a die inside another one looks like a die that vanished)
  _declump() {
    if (this.rolling) return;
    const fr = this.free().filter((d) => d.mesh.visible && !this.tweens.some((t) => t.obj === d.mesh));
    // a die that ended up over the rim (outside the velvet) is put back inside
    for (const d of fr) {
      const P = d.mesh.position, q = P.clone(); q.y = HALF; q.z = Math.max(PZ - PD + HALF * 1.05, Math.min(PZ + PD - HALF * 1.4, q.z)); const L = xLim(q.z) - HALF * 1.35; q.x = Math.max(CX - L, Math.min(CX + L, q.x));
      if (Math.hypot(q.x - P.x, q.z - P.z) > 0.04 || Math.abs(P.y - HALF) > 0.15) { if (d.home) d.home.p.copy(q); this.tween(d.mesh, q, this.upQuat(d), 0.25, () => this._resync(d), 0.3); }
    }
    for (let i = 0; i < fr.length; i++) for (let j = i + 1; j < fr.length; j++) {
      const A = fr[i].mesh.position, B = fr[j].mesh.position;
      if (Math.hypot(A.x - B.x, A.z - B.z) >= DIE * 1.05) continue;
      const d = fr[j]; let p = null;
      for (let t = 0; t < 60 && !p; t++) {
        const z = PZ + (Math.random() * 2 - 1) * (PD - HALF * 1.4), q = new THREE.Vector3(CX + (Math.random() * 2 - 1) * (xLim(z) - DIE), HALF, z);
        if (fr.every((o) => o === d || o.mesh.position.distanceTo(q) > DIE * 1.45) && !this._cols().some((c) => Math.abs(q.x - c) < DIE * 1.08)) p = q;
      }
      if (p) { if (d.home) d.home.p.copy(p); d.mesh.position.copy(p).setY(HALF + 0.5); this.tween(d.mesh, p, d.mesh.quaternion.clone(), 0.22, () => this._resync(d), 0.3); }
    }
  }
  _aim(cx, cy) {
    if (!this._hold) return; const p = this._worldAt(cx, cy), t = performance.now();
    { const H = this._hold, q0 = H.p, l = H.s[H.s.length - 1], dt = Math.max(0.008, (t - l.t) / 1000); H.v = H.v || new THREE.Vector3(); H.v.lerp(new THREE.Vector3((p.x - q0.x) / dt, (p.y - q0.y) / dt, 0), 0.5); }
    const q = this._hold.p; this._hold.power = (this._hold.power || 0) + Math.hypot(p.x - q.x, p.y - q.y) * 90; if (this._hold.power > 900 && !this._hold.full) { this._hold.full = true; this.onPower && this.onPower(); }
    this._hold.p = p; if (p.y > Math.max(3.3, this._hold.y0 + 1.2)) this._hold.lifted = true; this._hold.s.push({ p: p.clone(), t }); while (this._hold.s.length > 2 && t - this._hold.s[0].t > 110) this._hold.s.shift();
  }
  // every frame while held: pull each die towards its spot in the hand and keep it tumbling
  _holdStep() {}
  // Real cubes do not balance on each other: a die that comes to rest on another one, or cocked against a neighbour or
  // the wall, gets ONE small knock — it tumbles off by itself like a real die (no gliding, no slow sliding).
  // Deterministic, so the throw preview gives the same result.
  _unstack() {
    if (this.rolling === 'hold') return;
    const B = this.dice.filter((d) => d.inWorld).map((d) => d.body);
    for (const a of B) {
      if (a.velocity.length() > 0.45 || a.angularVelocity.length() > 1.2) continue;
      const q = new THREE.Quaternion(a.quaternion.x, a.quaternion.y, a.quaternion.z, a.quaternion.w); let best = null, by = -2;
      for (const ax of AXES) { const v = ax.clone().applyQuaternion(q); if (v.y > by) { by = v.y; best = v; } }
      const high = a.position.y > HALF * 1.6, cocked = by < 0.96;
      if (!high && !cocked) { a.knocks = 0; continue; }
      if ((a.knocks || 0) >= 4 || (a.knockT || 0) > w_steps(this)) continue;
      a.knocks = (a.knocks || 0) + 1; a.knockT = w_steps(this) + 18;
      if (high) {
        const under = B.find((b) => b !== a && b.position.y < a.position.y - HALF * 0.6 && Math.hypot(a.position.x - b.position.x, a.position.z - b.position.z) < DIE * 1.3);
        let dx = under ? a.position.x - under.position.x : 1, dz = under ? a.position.z - under.position.z : 0; const dd = Math.hypot(dx, dz) || 1;
        if (Math.abs(dx / dd) < 0.35) { dx = a.position.x < CX ? 1 : -1; dz = 0; }
        a.velocity.set(dx / Math.hypot(dx, dz) * 3.4, 2.6, dz / Math.hypot(dx, dz) * 1.2 + (PZ - a.position.z) * 1.5);
        a.angularVelocity.set(-dz * 6, 0, dx * 6);
      } else {
        // cocked: fall away from what it leans on (the nearest die, or the wall)
        let nb = null, nd = 9; for (const o of B) { if (o === a) continue; const dd = Math.hypot(a.position.x - o.position.x, a.position.z - o.position.z); if (dd < nd) { nd = dd; nb = o; } }
        let dx, dz;
        if (nb && nd < DIE * 1.5) { dx = a.position.x - nb.position.x; dz = a.position.z - nb.position.z; } else { dx = CX - a.position.x; dz = PZ - a.position.z; }
        const dd = Math.hypot(dx, dz) || 1; dx /= dd; dz /= dd;
        a.velocity.set(dx * 2.2, 1.8, dz * 2.2); a.angularVelocity.set(dz * 8, 0, -dx * 8);
      }
      a.wakeUp();
    }
  }
  _holdForces() {
    const h = this._hold; if (!h) return; const t = this.time, g = -this.world.gravity.y;
    for (const d of this.free()) {
      const b = d.body, o = d.orb, an = o.ph + t * o.w;
      const tz = Math.max(PZ - PD + HALF + 0.03, Math.min(PZ + PD - HALF - 0.03, h.p.z + Math.sin(an) * o.r * 0.45)), lx = xLim(tz) - HALF - 0.08, tx = Math.max(CX - lx, Math.min(CX + lx, h.p.x + Math.cos(an) * o.r)), ty = h.p.y + o.h + Math.sin(t * o.bw + o.ph) * 0.1;
      b.force.x += (tx - b.position.x) * 160 - b.velocity.x * 16;
      b.force.y += (ty - b.position.y) * 160 - b.velocity.y * 16 + g;
      b.force.z += (tz - b.position.z) * 160 - b.velocity.z * 16;
      // "blender": every die spins hard all the time; moving the finger sets the direction it rolls (sideways -> roll around z, up/down -> around x)
      const hv = h.v || { x: 0, y: 0 }, mv = Math.min(1, Math.hypot(hv.x, hv.y) / 12);
      let sx = d.spin.x - hv.y * 4.5, sy = d.spin.y, sz = d.spin.z - hv.x * 4.5; const m = Math.hypot(sx, sy, sz), cap = 38 + mv * 30; if (m > cap) { sx *= cap / m; sy *= cap / m; sz *= cap / m; }
      b.torque.x += (sx - b.angularVelocity.x) * 14; b.torque.y += (sy - b.angularVelocity.y) * 14; b.torque.z += (sz - b.angularVelocity.z) * 14;
    }
  }
  // release: the dice drop out of the hand almost where they are, keeping some of the swing, and land in the tray
  _release(force) {
    const h = this._hold; if (!h) return; this._hold = null;
    let v;
    if (force) v = force;
    else { const s = h.s, a = s[0], z = s[s.length - 1], dt = Math.max(0.03, (z.t - a.t) / 1000); v = new THREE.Vector3((z.p.x - a.p.x) / dt, (z.p.y - a.p.y) / dt, 0); if (performance.now() - z.t > 140) v.set(0, 0, 0); }
    this.onShakeStart && this.onShakeStart();
    const fr = this.free(), pw = Math.min(1, (h.power || 0) / 900);
    const hx = Math.max(-8, Math.min(8, v.x * 0.45)), down = Math.max(0, -v.y * 0.3);
    const order = [...fr].sort((a, b) => a.body.position.x - b.body.position.x);
    // a handful thrown on a table spreads out: every die heads for its own spot across the tray, so they land side by side
    // (not in a heap), bounce once or twice and stop — like real dice
    const L = xLim(PZ) - HALF * 1.7, n = fr.length;
    for (const d of fr) {
      d.value = null; const b = d.body; b.wakeUp(); const k = order.indexOf(d);
      const lane = CX - L + (2 * L) * (k + 0.5) / n;
      const T = 0.42, tz = PZ + (k % 2 ? 1 : -1) * PD * 0.28 + (Math.random() - 0.5) * PD * 0.2;   // neighbours land a little in front / behind each other
      b.velocity.set((lane - b.position.x) / T + hx * 0.18 + (Math.random() - 0.5) * 0.8, -7 - down * 0.5 - Math.random() * 2, (tz - b.position.z) / T);
      const sg = () => (Math.random() < 0.5 ? -1 : 1), S = 9 + pw * 6;
      const w0 = b.angularVelocity; b.angularVelocity.set(w0.x * 0.4 + sg() * (S * 0.6 + Math.random() * 4), w0.y * 0.3 + sg() * (1 + Math.random() * 3), w0.z * 0.4 + sg() * (S * 0.6 + Math.random() * 4));  // keeps a little of the spin it had in the hand
    }
    // flash of rings around the falling dice, like in the reference
    fr.slice(0, 3).forEach((d, k) => setTimeout(() => this._ring(d.body.position.x, d.body.position.z, 0.9, d.body.position.y, k % 2 ? 0x8fe6ff : 0xffc860), k * 40));
    this.rolling = 'settle'; this.rollStart = this.time;
    this._decide();
  }
  // The result is chosen by chance first; the throw only shows it. Like other dice games we simulate this exact throw ahead
  // (the physics is deterministic), see which side of every die will land up, and swap that side's picture with the chosen one
  // while the die is still spinning in the air. So every throw is fair and random, however weak or strong the gesture.
  _decide() {
    const fr = this.free(), w = this.world, B = fr.map((d) => d.body);
    const snap = B.map((b) => ({ p: b.position.clone(), q: b.quaternion.clone(), v: b.velocity.clone(), a: b.angularVelocity.clone(), s: b.sleepState, t: b.timeLastSleepy }));
    const t0 = w.time, n0 = w.stepnumber; this._sim = true; B.forEach((b) => { b.knocks = 0; b.knockT = 0; });
    // the dice count as stopped only when they all lie on the velvet: one resting on another keeps sliding off first
    const still = () => B.every((b) => (b.sleepState === CANNON.Body.SLEEPING || (b.velocity.length() < 0.18 && b.angularVelocity.length() < 0.3)) && b.position.y < HALF + 0.12);
    let n = 0; while (n < 600) { w.step(1 / 120); n++; if (n > 42 && still()) break; }
    const up = B.map((b) => { const q = new THREE.Quaternion(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w); let best = 0, by = -2; AXES.forEach((ax, i) => { const y = ax.clone().applyQuaternion(q).y; if (y > by) { by = y; best = i; } }); return best; });
    B.forEach((b, i) => { const o = snap[i]; b.knocks = 0; b.knockT = 0; b.position.copy(o.p); b.quaternion.copy(o.q); b.velocity.copy(o.v); b.angularVelocity.copy(o.a); b.sleepState = o.s; b.timeLastSleepy = o.t; b.force.setZero(); b.torque.setZero(); });
    w.time = t0; w.stepnumber = n0; this._sim = false;
    this.settleAt = n0 + n;
    fr.forEach((d, i) => {
      const want = FACES[Math.floor(Math.random() * FACES.length)], u = up[i]; d.want = want; d.upIdx = u;
      if (d.faces[u] !== want) { const j = d.faces.findIndex((f, k) => f === want && k !== u); [d.faces[u], d.faces[j]] = [d.faces[j], d.faces[u]]; [d.mats[u], d.mats[j]] = [d.mats[j], d.mats[u]]; d.mesh.material = d.mats.slice(); }
    });
  }
  // button roll: the dice jump into the hand on one side, shake for a moment and are thrown across the tray
  autoRoll() {
    const dir = Math.random() < 0.5 ? 1 : -1;
    this._grab(0, 0, new THREE.Vector3(CX + dir * 2.4, 2.2, PZ));
    this._auto = { t0: this.time, dir };
  }
  _autoStep() {
    const A = this._auto; if (!A || !this._hold) { this._auto = null; return; } const el = this.time - A.t0, up = Math.min(1, el / 0.18);
    // like a hand: up, a wide swing across the tray and back, then let go above the middle
    const sw = Math.sin(el / 0.9 * Math.PI * 1.5);
    const np = new THREE.Vector3(CX + A.dir * 2.4 * sw, 2.2 + up * 2.2 + Math.abs(Math.sin(el * 9)) * 0.35, PZ); this._hold.v = np.clone().sub(this._hold.p).multiplyScalar(60); this._hold.p.copy(np);
    if (el > 0.45 && !this._hold.full) { this._hold.full = true; this._hold.power = 900; this.onPower && this.onPower(); }
    if (el > 0.9) { this._auto = null; this._release(new THREE.Vector3(-A.dir * 6, -4, 0)); }
  }
  _ring(x, z, k, y = 0.03, col = 0xffc860) {
    const m = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); this.scene.add(m); this.rings.push({ m, t: 0, k });
  }
  _face(d) { let best = 0, by = -2; AXES.forEach((a, i) => { const y = a.clone().applyQuaternion(d.mesh.quaternion).y; if (y > by) { by = y; best = i; } }); return best; }
  _settle() {
    if (this.rolling !== 'settle') return;
    const fr = this.free();
    if (this.world.stepnumber < this.settleAt) return;
    // Upright every die where it lies. The tray is one die deep, so dice resting on or against each other are spread
    // left/right by the smallest amount that frees them (no jumping across the tray).
    const res = {}, GAP = DIE * 1.16;   // the physics already keeps them apart: only nudge dice that touch
    // the side that is really up counts: a die is never turned over after it stops
    const it = fr.map((d) => { const fi = this._face(d), p = d.mesh.position.clone(); p.y = HALF; p.z = Math.max(PZ - PD + HALF * 1.05, Math.min(PZ + PD - HALF * 1.4, p.z)); return { d, fi, p, x0: p.x, z0: p.z }; });
    const inside = (p) => { p.z = Math.max(PZ - PD + HALF * 1.05, Math.min(PZ + PD - HALF * 1.4, p.z)); const L = xLim(p.z) - HALF * 1.35; p.x = Math.max(CX - L, Math.min(CX + L, p.x)); };
    for (let pass = 0; pass < 60; pass++) {
      let moved = false;
      for (let a = 0; a < it.length; a++) for (let b = a + 1; b < it.length; b++) {
        const A = it[a].p, B = it[b].p; let dx = B.x - A.x, dz = B.z - A.z, dd = Math.hypot(dx, dz);
        if (dd < GAP) { if (dd < 1e-4) { dx = 1; dz = 0; dd = 1; } const k = (GAP - dd) / 2 / dd; A.x -= dx * k; A.z -= dz * k; B.x += dx * k; B.z += dz * k; moved = true; }
      }
      for (const o of it) { inside(o.p); if (this._unblock(o.p)) moved = true; inside(o.p); }
      if (!moved) break;
    }
    this._finalize(it);
    for (const o of it) {
      const { d, fi, p } = o, cur = AXES[fi].clone().applyQuaternion(d.mesh.quaternion);
      this.lastMove = Math.max(this.lastMove || 0, Math.hypot(p.x - o.x0, p.z - o.z0));
      if (cur.y < 0.985 || d.mesh.position.distanceTo(p) > 0.05) { const q = new THREE.Quaternion().setFromUnitVectors(cur, UP).multiply(d.mesh.quaternion.clone()); this._out(d); const far = Math.hypot(p.x - d.mesh.position.x, p.z - d.mesh.position.z) > 0.45; this.tween(d.mesh, p, q, far ? 0.45 : 0.24, () => this._resync(d), d.mesh.position.y > HALF + 0.3 ? 0.35 : 0); }
      d.value = d.faces[fi]; res[d.id] = d.value;
    }
    // resting dice leave the physics until the next throw: nothing can nudge them out of place afterwards
    this.frozen = true; for (const d of fr) if (!this.tweens.some((t) => t.obj === d.mesh)) this._out(d);
    this.rolling = false; this.onSettle && this.onSettle(res);
    setTimeout(() => this._declump(), 700);
  }
  // last resort: put any die still standing in front of a kept one on the nearest spot that is free of kept columns and other dice
  _finalize(it) {
    const cols = this._cols(), W = DIE * 1.08; if (!cols.length) return;
    for (const o of it) {
      if (!cols.some((c) => Math.abs(o.p.x - c) < W)) continue;
      let best = null, bd = 1e9;
      for (let z = PZ - PD + HALF * 1.05; z <= PZ + PD - HALF * 1.4 + 1e-6; z += 0.1) { const L = xLim(z) - HALF * 1.35;
        for (let x = CX - L; x <= CX + L; x += 0.08) {
          if (cols.some((c) => Math.abs(x - c) < W)) continue;
          if (it.some((q) => q !== o && Math.hypot(q.p.x - x, q.p.z - z) < DIE * 1.42)) continue;
          const dd = Math.hypot(x - o.p.x, z - o.p.z); if (dd < bd) { bd = dd; best = [x, z]; } } }
      if (best) { o.p.x = best[0]; o.p.z = best[1]; } else o.p.z = PZ + PD - HALF * 1.4;
    }
  }
  // x-ranges in front of kept dice: a thrown die standing there would hide the kept one
  _cols() { return this.dice.filter((d) => d.state === 'kept' && d.slot >= 0).map((d) => NOTCH[d.slot].x); }
  // move a resting spot out of those ranges (to the nearest free x); if there is none, to the front of the tray. true if moved
  _unblock(p) {
    const cols = this._cols(), W = DIE * 1.08; if (!cols.some((c) => Math.abs(p.x - c) < W)) return false;
    const L = xLim(p.z) - HALF * 1.35, cand = [];
    for (const c of cols) cand.push(c - W - 0.01, c + W + 0.01);
    let best = null; for (const x of cand) if (Math.abs(x - CX) <= L && !cols.some((c) => Math.abs(x - c) < W - 0.001)) if (best == null || Math.abs(x - p.x) < Math.abs(best - p.x)) best = x;
    if (best != null) p.x = best; else p.z = PZ + PD - HALF * 1.4;
    return true;
  }
  // after a die is kept or returned: free dice standing in front of a kept one roll aside
  _clearView() {
    const fr = this.free().filter((d) => d.value && !this.tweens.some((t) => t.obj === d.mesh)); if (!fr.length) return;
    const it = fr.map((d) => ({ d, p: new THREE.Vector3(d.mesh.position.x, HALF, d.mesh.position.z) }));
    for (let pass = 0; pass < 40; pass++) {
      let moved = false;
      for (let a = 0; a < it.length; a++) for (let b = a + 1; b < it.length; b++) { const A = it[a].p, B = it[b].p; let dx = B.x - A.x, dz = B.z - A.z, dd = Math.hypot(dx, dz); if (dd < DIE * 1.42) { if (dd < 1e-4) { dx = 1; dz = 0; dd = 1; } const k = (DIE * 1.42 - dd) / 2 / dd; A.x -= dx * k; A.z -= dz * k; B.x += dx * k; B.z += dz * k; moved = true; } }
      for (const o of it) { if (this._unblock(o.p)) moved = true; const L = xLim(o.p.z) - HALF * 1.35; o.p.x = Math.max(CX - L, Math.min(CX + L, o.p.x)); }
      if (!moved) break;
    }
    this._finalize(it);
    for (const { d, p } of it) if (d.mesh.position.distanceTo(p) > 0.05) { this._out(d); this.tween(d.mesh, p, d.mesh.quaternion.clone(), 0.45, () => this._resync(d)); }
  }
  _resync(d) { d.body.position.copy(d.mesh.position); d.body.quaternion.copy(d.mesh.quaternion); d.body.velocity.setZero(); d.body.angularVelocity.setZero(); if (d.state === 'bowl' && !this.frozen) this._in(d); }
  // keeps the die's turn on the table, only levels it: a kept die shows the same sides as before, it does not flip
  upQuat(d) { const fi = this._face(d), cur = AXES[fi].clone().applyQuaternion(d.mesh.quaternion); return new THREE.Quaternion().setFromUnitVectors(cur, UP).multiply(d.mesh.quaternion.clone()); }
  take(id, slot) { const d = this.dice[id]; this._out(d); d.state = 'kept'; d.slot = slot; this.tween(d.mesh, NOTCH[slot], this.upQuat(d), 0.28, () => { d.kq = d.mesh.quaternion.clone(); }, 0.9, KEEP_S); }
  reslot(order) { order.forEach((id, i) => { const d = this.dice[id]; if (d.slot !== i) { d.slot = i; this.tween(d.mesh, NOTCH[i], d.kq || d.mesh.quaternion.clone(), 0.2, null, 0.3); } }); }
  _clip() {}
  give(id) {
    const d = this.dice[id]; d.state = 'bowl'; d.mesh.visible = true; this._clip(d, false);
    let p; for (let t = 0; t < 40; t++) { const z = PZ + (Math.random() * 2 - 1) * (PD - HALF * 1.4); p = new THREE.Vector3(CX + (Math.random() * 2 - 1) * (xLim(z) - DIE), HALF, z); if (this.free().every((o) => o === d || o.mesh.position.distanceTo(p) > DIE * 1.45) && !this._cols().some((c) => Math.abs(p.x - c) < DIE * 1.08)) break; }
    const fi = d.faces.indexOf(d.value); const q = new THREE.Quaternion().setFromAxisAngle(UP, Math.random() * 6.28).multiply(new THREE.Quaternion().setFromUnitVectors(AXES[fi >= 0 ? fi : 2], UP));
    d.slot = -1; this.tween(d.mesh, p, q, 0.3, () => this._resync(d), 0.9, 1);
  }
  spend(id) { const d = this.dice[id]; { this._out(d); this._clip(d, false); const p = d.mesh.position.clone(); p.y += 2; this.tween(d.mesh, p, d.mesh.quaternion.clone(), 0.3, () => { d.mesh.visible = false; }, 0, 0.05); } d.state = 'used'; }
  setGlow(ids) { this.glow = new Set(ids); }
  // «Оковы»: an iron chain wrapped twice around one die (it cannot be kept or spent this turn), the bone darkened; null takes it off.
  // The chain is a child of the die mesh, so it tumbles with the die in a throw.
  setChained(id) {
    if (!this.chainGeo) {
      this.chainGeo = new THREE.TorusGeometry(0.07, 0.025, 6, 14);
      this.chainMat = new THREE.MeshStandardMaterial({ color: 0x9a948e, metalness: 0.85, roughness: 0.32, emissive: 0x1a0805 });
    }
    const N = 22, R = HALF + 0.05, sq = (a) => [Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.25 * R, Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.25 * R];
    for (const d of this.dice) {
      const on = d.id === id;
      if (on && !d.chain) {
        const g = new THREE.Group();
        for (const ax of [0, 1]) for (let k = 0; k < N; k++) {
          const a = (k + 0.5) / N * Math.PI * 2, [u, v] = sq(a), [u2, v2] = sq(a + 0.01);
          const P = ax ? new THREE.Vector3(u, v, 0) : new THREE.Vector3(0, u, v);
          const P2 = ax ? new THREE.Vector3(u2, v2, 0) : new THREE.Vector3(0, u2, v2);
          const t = P2.sub(P).normalize(), axis = ax ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
          const side = k % 2 ? axis : new THREE.Vector3().crossVectors(axis, t).normalize();   // links alternate: flat on the die, then upright
          const m = new THREE.Mesh(this.chainGeo, this.chainMat); m.castShadow = true;
          m.matrix.makeBasis(t, side, new THREE.Vector3().crossVectors(t, side)); m.matrix.setPosition(P.multiplyScalar(ax ? 1.03 : 1)); m.matrix.decompose(m.position, m.quaternion, m.scale);
          m.scale.set(1.6, 1, 1); g.add(m);
        }
        d.mesh.add(g); d.chain = g;
      }
      if (!on && d.chain) { d.mesh.remove(d.chain); d.chain = null; }
      d.mats.forEach((m) => m.color.setHex(on ? 0x6a625e : 0xffffff));
    }
  }
  // where a die is on the page (viewport px), for effects that start from it
  screenPos(id) { const d = this.dice[id]; if (!d) return null; const r = this.renderer.domElement.getBoundingClientRect(), v = d.mesh.position.clone().project(this.camera); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; }
  tween(obj, pos, quat, dur, done, arc = 0, s1 = null) { this.tweens = this.tweens.filter((t) => t.obj !== obj); const mv = pos.clone().sub(obj.position); mv.y = 0; const roll = mv.length() > 0.45 && arc === 0 ? new THREE.Vector3(mv.z, 0, -mv.x).normalize() : null;
    this.tweens.push({ obj, p0: obj.position.clone(), p1: pos.clone(), q0: obj.quaternion.clone(), q1: quat.clone(), s0: obj.scale.x, s1: s1 ?? obj.scale.x, t: 0, dur, done, arc, roll }); }
  pick(x, y) {
    const w = this.renderer.domElement.clientWidth, h = this.renderer.domElement.clientHeight; this.ray.setFromCamera(new THREE.Vector2(x / w * 2 - 1, -(y / h) * 2 + 1), this.camera);
    const live = this.dice.filter((d) => d.state === 'bowl' || d.state === 'kept'); const hit = this.ray.intersectObjects(live.map((d) => d.mesh)); if (hit.length) return hit[0].object.userData.id;
    let best = null, bd = 34; for (const d of live) { const v = d.mesh.position.clone().project(this.camera), sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h, dd = Math.hypot(sx - x, sy - y); if (dd < bd) { bd = dd; best = d.id; } } return best;
  }
  resize() { const w = this.el.clientWidth, h0 = this.el.clientHeight; if (!w || !h0) return; const h = Math.round(h0 * (1 + EX)); this.renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); this.renderer.setSize(w, h, false); const cs = this.renderer.domElement.style; cs.width = w + 'px'; cs.height = h + 'px'; cs.top = -(h - h0) + 'px'; this.camera.updateProjectionMatrix(); this.yMax = Math.max(4, ((IMG.cy + 1.38 * IMG.h) / PPU - 0.6) / Math.cos(ELEV)); }
  _loop(now) {
    requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.time += dt;
    if (document.hidden || !this.el.offsetParent) return;
    this._autoStep(); this._holdStep();
    this.world.step(1 / 120, dt, 8);
    for (const d of this.dice) if (d.inWorld && !this.tweens.some((t) => t.obj === d.mesh)) { d.mesh.position.copy(d.body.position); d.mesh.quaternion.copy(d.body.quaternion); }
    this.tweens = this.tweens.filter((tw) => { tw.t += dt / tw.dur; const k = Math.min(1, tw.t), e = 1 - Math.pow(1 - k, 3); tw.obj.position.lerpVectors(tw.p0, tw.p1, e); tw.obj.position.y += Math.sin(k * Math.PI) * tw.arc; tw.obj.quaternion.slerpQuaternions(tw.q0, tw.q1, e); if (tw.roll) tw.obj.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(tw.roll, e * Math.PI * 2)), tw.obj.position.y += Math.sin(k * Math.PI) * 0.25; tw.obj.scale.setScalar(tw.s0 + (tw.s1 - tw.s0) * e); if (k >= 1) { tw.done && tw.done(); return false; } return true; });
    this._settle();
    // kept dice: gentle hover and sway over their seals; a seal glows only under a die
    const busySlot = new Set();
    for (const d of this.dice) if (d.state === 'kept' && d.slot >= 0) {
      busySlot.add(d.slot);
      if (!this.tweens.some((t) => t.obj === d.mesh) && d.kq) {
        const p = NOTCH[d.slot]; d.mesh.position.copy(p);
        d.mesh.quaternion.copy(new THREE.Quaternion().setFromAxisAngle(UP, 0).multiply(d.kq));
      }
    }
    this.seals && this.seals.forEach((m, i) => { const on = busySlot.has(i); m.material.opacity += ((on ? 0.85 + Math.sin(this.time * 3 + i) * 0.15 : 0.4) - m.material.opacity) * 0.15; m.rotation.z = this.time * 0.5 + i; m.visible = m.material.opacity > 0.01; });
    this.rings = this.rings.filter((r) => { r.t += dt / 0.5; const e = 1 - Math.pow(1 - Math.min(1, r.t), 2); r.m.scale.setScalar((0.7 + e * 1.9) * r.k); r.m.material.opacity = 0.9 * (1 - Math.min(1, r.t)); if (r.t >= 1) { this.scene.remove(r.m); r.m.material.dispose(); return false; } return true; });
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 5);
    // highlight: the symbol on the top face glows and a gold ring pulses under the die
    for (const d of this.dice) {
      const g = !!(this.glow && this.glow.has(d.id) && d.mesh.visible && !this.rolling), top = g ? this._face(d) : -1;
      // the face that counts is the top one: once the dice rest, the side faces dim so the top symbols read first
      const rest = !this.rolling && d.mesh.visible && (d.state === 'bowl' || d.state === 'kept') && d.value && !this.tweens.some((t) => t.obj === d.mesh), tf = rest ? this._face(d) : -1;
      d.mats.forEach((m, i) => { m.emissiveIntensity = i === top ? 1.1 + pulse * 1.4 : 0; const c = tf < 0 ? 1 : i === tf ? 1.15 : 0.42; if (Math.abs(m.color.r - c) > 0.005) m.color.setScalar(m.color.r + (c - m.color.r) * 0.2); });
      d.hi.visible = g; if (g) { const sc = d.mesh.scale.x; d.hi.position.set(d.mesh.position.x, d.mesh.position.y - HALF * sc + 0.03, d.mesh.position.z); d.hi.scale.setScalar(sc * (1 + pulse * 0.08)); d.hi.material.opacity = 0.45 + pulse * 0.4; }
    }
    this.warm.intensity = 17 + Math.sin(this.time * 6.3) * 1.5;
    this.renderer.render(this.scene, this.camera);
  }
}
