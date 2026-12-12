// Dice throw physics for the tray, without DOM or three.js (the battle and the node test both use it).
// A throw is simulated with a fixed step, every frame is recorded, the final layout is checked; a throw that fails the check
// is thrown again with the next seed. The battle then plays the recorded frames back, so the player sees exactly the checked throw.

// ---- tray geometry (hall image coordinates, 864 px wide) ----
export const IMG = { w: 864, h: 290, cx: 432.5, cy: 931.5 - 760, a: 407.5 };
export const HW = 4.4, PPU = IMG.a / HW, ELEV = Math.PI / 6, VIEW = IMG.w / PPU;
export const CX = (IMG.cx - IMG.w / 2) / PPU, CZ = 0;
export const HD = 63.5 / (Math.sin(ELEV) * PPU), WB = 337.5 / PPU, WF = 407.5 / PPU, FA = WF, FB = HD;
// half width of the velvet at depth z (the velvet is a trapezoid: narrow at the back, wide at the front)
export const xLim = (z) => WB + (Math.max(-HD, Math.min(HD, z - CZ)) + HD) / (2 * HD) * (WF - WB);
export const DIE = 0.92, HALF = DIE / 2;
export const KEEP_D = 1.0, DIV_Z = CZ - HD + KEEP_D, PZ = (DIV_Z + CZ + HD) / 2, PD = (CZ + HD - DIV_Z) / 2;
export const NOTCH_X = [-2, -1, 0, 1, 2].map((k) => CX + k * 1.36), NOTCH_Z = CZ - HD + KEEP_D / 2;
export const COL_W = DIE * 1.08;      // a free die whose centre is this close (in x) to a kept die hides it
export const GAP = 0.2;               // least gap between two dice on the screen (≈ 8 css px)
export const EDGE = 0.08;             // least distance from any corner to the edge of the velvet
const WALL_IN = 0.1;                  // the physical walls stand this far inside the velvet edge
const G = 78, MU = 0.75, STEP = 1 / 120, MAX_STEPS = 180, VMAX = 25;

// seeded random numbers: any throw can be repeated from its seed
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const CORNERS = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) CORNERS.push([x * HALF, y * HALF, z * HALF]);
const LOCAL_AX = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const rot = (q, v) => { // rotate v by quaternion q {x,y,z,w}
  const [vx, vy, vz] = v, { x, y, z, w } = q;
  const ix = w * vx + y * vz - z * vy, iy = w * vy + z * vx - x * vz, iz = w * vz + x * vy - y * vx, iw = -x * vx - y * vy - z * vz;
  return [ix * w + iw * -x + iy * -z - iz * -y, iy * w + iw * -y + iz * -x - ix * -z, iz * w + iw * -z + ix * -y - iy * -x];
};
// which local axis looks up (index into the six faces) and how far from vertical it leans (degrees)
export function upFace(q) { let best = 0, by = -2; LOCAL_AX.forEach((a, i) => { const y = rot(q, a)[1]; if (y > by) { by = y; best = i; } }); return { face: best, tilt: Math.acos(Math.min(1, by)) * 180 / Math.PI }; }
export const corners = (p, q) => CORNERS.map((c) => { const r = rot(q, c); return [p.x + r[0], p.y + r[1], p.z + r[2]]; });
// on the screen (orthographic camera, 30° down): x stays x, up is y·cos − z·sin
const scr = (v) => [v[0], v[1] * Math.cos(ELEV) - v[2] * Math.sin(ELEV)];
function hull(P) {
  const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = []; for (const v of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], v) <= 0) lo.pop(); lo.push(v); }
  for (const v of p.reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], v) <= 0) up.pop(); up.push(v); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
// gap between two convex outlines (largest separation along any edge normal; ≤ 0 means they overlap). Never more than the real gap.
function gap2d(A, B) {
  let best = -1e9;
  for (const H of [A, B]) for (let i = 0; i < H.length; i++) {
    const a = H[i], b = H[(i + 1) % H.length]; let nx = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const v of A) { const d = v[0] * nx + v[1] * ny; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }
    for (const v of B) { const d = v[0] * nx + v[1] * ny; b0 = Math.min(b0, d); b1 = Math.max(b1, d); }
    best = Math.max(best, b0 - a1, a0 - b1);
  }
  return best;
}
// The resting layout must pass all of this. dice: [{p:{x,y,z}, q:{x,y,z,w}}], cols: x of kept dice.
export function checkLayout(dice, cols = []) {
  const bad = [], outl = dice.map((d) => hull(corners(d.p, d.q).map(scr)));
  dice.forEach((d, i) => {
    const { tilt } = upFace(d.q);
    if (Math.abs(d.p.y - HALF) > 0.02 || tilt > 2) bad.push(`die ${i} not flat (y ${d.p.y.toFixed(3)}, tilt ${tilt.toFixed(1)}°)`);
    for (const c of corners(d.p, d.q)) {
      if (c[2] < DIV_Z + EDGE - 1e-3 || c[2] > CZ + HD - EDGE + 1e-3 || Math.abs(c[0] - CX) > xLim(c[2]) - EDGE + 1e-3) { bad.push(`die ${i} off the velvet`); break; }
    }
    if (cols.some((c) => Math.abs(d.p.x - c) < COL_W)) bad.push(`die ${i} in front of a kept die`);
    for (let j = i + 1; j < dice.length; j++) { const g = gap2d(outl[i], outl[j]); if (g < GAP) bad.push(`dice ${i}/${j} gap ${g.toFixed(2)}`); }
  });
  return bad;
}

// x for every die so that the row has no die over another, none in front of a kept die and all on the velvet (1-D, along x)
export function packRow(D, cols) {

    const B = D.map((d) => ({ position: d.p, quaternion: d.q }));
    const n = B.length, ext = B.map((b) => { const c = corners(b.position, b.quaternion); let x0 = 1e9, x1 = -1e9, z0 = 1e9; for (const v of c) { x0 = Math.min(x0, v[0] - b.position.x); x1 = Math.max(x1, v[0] - b.position.x); z0 = Math.min(z0, v[2]); } return { rx: Math.max(-x0, x1), zb: z0 }; });
    const t = B.map((b) => b.position.x), lo = ext.map((e) => CX - (xLim(e.zb) - EDGE - 0.06 - e.rx)), hi = ext.map((e) => CX + (xLim(e.zb) - EDGE - 0.06 - e.rx));
    const cw = COL_W + 0.04, bans = [];
    for (const c of cols.slice().sort((a, b) => a - b)) { const l = c - cw, r = c + cw, z = bans[bans.length - 1]; if (z && l <= z[1]) z[1] = r; else bans.push([l, r]); }
    const need = (i, j) => ext[i].rx + ext[j].rx + GAP + 0.06;
    for (let it = 0; it < 80; it++) {
      let moved = false;
      for (let i = 0; i < n; i++) {
        for (const [l, r] of bans) if (t[i] > l && t[i] < r) { t[i] = (t[i] - l < r - t[i] && l >= lo[i]) || r > hi[i] ? l : r; moved = true; }
        if (t[i] < lo[i]) { t[i] = lo[i]; moved = true; } if (t[i] > hi[i]) { t[i] = hi[i]; moved = true; }
      }
      const o = [...Array(n).keys()].sort((a, b) => t[a] - t[b]);
      for (let k = 0; k + 1 < n; k++) {
        const i = o[k], j = o[k + 1], d = t[j] - t[i], g = need(i, j); if (d >= g) continue;
        const s = g - d, li = t[i] - s / 2 < lo[i], rj = t[j] + s / 2 > hi[j];
        if (li && !rj) t[j] += s; else if (rj && !li) t[i] -= s; else { t[i] -= s / 2; t[j] += s / 2; } moved = true;
      }
      if (!moved) break;
    }
    return t;
}

// ---- the simulation world ----
export function makeSim(CANNON) {
  const w = new CANNON.World({ gravity: new CANNON.Vec3(0, -G, 0) });
  w.solver.iterations = 14; w.allowSleep = false;
  const mDie = new CANNON.Material('die'), mWall = new CANNON.Material('wall'), mFloor = new CANNON.Material('floor');
  w.addContactMaterial(new CANNON.ContactMaterial(mDie, mDie, { friction: 0.05, restitution: 0.1 }));
  w.addContactMaterial(new CANNON.ContactMaterial(mDie, mWall, { friction: 0, restitution: 0.4 }));
  w.addContactMaterial(new CANNON.ContactMaterial(mDie, mFloor, { friction: MU, restitution: 0.3 }));
  const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane(), material: mFloor }); ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0); w.addBody(ground);
  const box = (x, y, z, hx, hy, hz, ry = 0) => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(hx, hy, hz)), material: mWall }); b.position.set(x, y, z); if (ry) b.quaternion.setFromEuler(0, ry, 0); w.addBody(b); };
  // walls follow the edge of the velvet, a little inside it, so no corner can rest on the rim
  const T = 1.5, wb = WB - WALL_IN, wf = WF - WALL_IN, ang = Math.atan2(wf - wb, 2 * HD), mid = (wb + wf) / 2, len = Math.hypot(2 * HD, wf - wb) / 2 + 1.2;
  box(CX - mid - T / Math.cos(ang), 6, CZ, T, 6, len, -ang); box(CX + mid + T / Math.cos(ang), 6, CZ, T, 6, len, ang);
  box(CX, 6, DIV_Z + WALL_IN - T, WF + 1, 6, T);           // divider: thrown dice never reach the kept strip
  box(CX, 6, CZ + HD - WALL_IN + T, WF + 1, 6, T);         // front rim
  const lid = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(FA + 3, 0.5, FB + 3)) }); lid.position.set(CX, 12.5, CZ); w.addBody(lid);
  const bodies = [];
  const getBody = (i) => {
    while (bodies.length <= i) {
      const k = bodies.length, b = new CANNON.Body({ mass: 1, material: mDie, shape: new CANNON.Box(new CANNON.Vec3(HALF, HALF, HALF)), linearDamping: 0.12, angularDamping: 0.3 });
      b.addEventListener('collide', (e) => { if (e.body === ground) b.landed = true; if (!sim.rec) return; const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 4) sim.rec.push({ s: sim.step, i: k, v, ground: e.body === ground, x: b.position.x, z: b.position.z }); });
      bodies.push(b);
    }
    return bodies[i];
  };
  const sim = { step: 0, rec: null, assist: null }, PUSH = new CANNON.Vec3(), LOW = new CANNON.Vec3(0, -HALF * 0.7, 0);
  w.addEventListener('postStep', () => { for (const b of sim.live || []) { const v = b.velocity.length(); if (v > VMAX) b.velocity.scale(VMAX / v, b.velocity); } });
  w.addEventListener('preStep', () => { if (sim.air) sim.air(); if (sim.assist) sim.assist(); });

  // where the centres of the dice should be in the row so nobody covers anybody (1-D, along x)
  function rowTargets(B, cols) { return packRow(B.map((b) => ({ p: b.position, q: b.quaternion })), cols); }

  // one throw. start: [{p,q,v,w}] of the free dice as they leave the hand; cols: x of kept dice; hx, down, pw: the gesture.
  function attempt(start, cols, seed, g) {
    const R = rng(seed), n = start.length, B = start.map((_, i) => getBody(i));
    for (const b of bodies) if (b.world) w.removeBody(b);
    sim.live = B;
    // a handful spreads out: every die gets its own target spot on the free part of the velvet, its own speed and spin
    const segs = freeSegments(cols), span = segs.reduce((s, q) => s + q[1] - q[0], 0);
    const atX = (r) => { for (const [a, b] of segs) { if (r <= b - a) return a + r; r -= b - a; } return CX; };
    // spread the handful: each die aims at its own share of the free velvet (dice keep their left-to-right order from the hand)
    const ord = start.map((_, i) => i).sort((a, c) => start[a].p.x - start[c].p.x), share = [];
    ord.forEach((i, k) => (share[i] = atX(span * (k + 0.5 + (R() - 0.5) * 0.5) / n)));
    start.forEach((s, i) => {
      const b = B[i]; b.position.set(s.p.x, s.p.y, s.p.z); b.quaternion.set(s.q.x, s.q.y, s.q.z, s.q.w); b.velocity.setZero(); b.angularVelocity.setZero(); b.force.setZero(); b.torque.setZero(); w.addBody(b);
      const tx = share[i], T = 0.24 + R() * 0.1, tz = PZ + (R() - 0.5) * PD * 0.8;
      b.velocity.set((tx - b.position.x) / T + g.hx * 0.3 + (R() - 0.5) * 1.5, -7 - g.down * 0.5 - R() * 2, (tz - b.position.z) / T);
      const sg = () => (R() < 0.5 ? -1 : 1), S = 9 + g.pw * 6, w0 = s.w || { x: 0, y: 0, z: 0 };
      b.angularVelocity.set(w0.x * 0.4 + sg() * (S * 0.6 + R() * 4), w0.y * 0.3 + sg() * (1 + R() * 3), w0.z * 0.4 + sg() * (S * 0.6 + R() * 4));
    });
    // settling help: once a die rests on the velvet and dice still cover each other (or a kept die), it is rolled along the
    // velvet to the nearest free spot of the row by a force (never moved by hand), so physics still decides how it comes to rest
    let tgt = null, helped = false; const gain = B.map(() => 1);
    B.forEach((b, i) => { b.landed = false; b.tx = g.tx ? g.tx[i] : share[i]; b.tz = PZ + (R() - 0.5) * PD * 0.5; });
    // in the air the dice are steered toward their own share of the velvet (a gentle pull, unseen in a fast throw);
    // from the first touch of the velvet only real physics acts
    sim.air = () => { for (const b of B) { if (b.landed) continue;
      const k = 0.18; b.velocity.x += ((b.tx - b.position.x) * 6 - b.velocity.x) * k; b.velocity.z += ((b.tz - b.position.z) * 6 - b.velocity.z) * k; } };
    sim.assist = g.free ? null : () => {
      if (sim.step < 34) return;
      const slow = B.every((b) => b.velocity.length() < 3.5);
      if (!slow) return;
      if (!tgt || sim.step % 6 === 0) {
        const now = B.map((b) => ({ p: b.position, q: b.quaternion }));
        tgt = checkLayout(now.map((d) => ({ p: { x: d.p.x, y: HALF, z: d.p.z }, q: d.q })), cols).some((r) => !r.includes('flat')) || B.some((b) => b.position.y > HALF + 0.1) ? rowTargets(B, cols) : B.map((b) => b.position.x);
      }
      B.forEach((b, i) => {
        const dx = tgt[i] - b.position.x; if (Math.abs(dx) < 0.02) { gain[i] = 1; return; }
        helped = true;
        // a die pinned under another one needs more push: the push grows while the die does not follow it
        if (Math.abs(b.velocity.x) < 0.3) gain[i] = Math.min(2.4, gain[i] + 0.04); else gain[i] = Math.max(1, gain[i] - 0.02);
        const up = b.position.y > HALF + 0.08, vd = Math.max(-5, Math.min(5, dx * 6));
        // pushed low on the die, near the velvet, so it slides instead of tipping over
        PUSH.set((vd - b.velocity.x) * 20 + Math.sign(vd) * (up ? 0.35 : MU * 0.92) * G * gain[i], 0, 0); b.applyForce(PUSH, LOW); b.angularVelocity.y *= 0.85;
      });
    };
    const frames = [], rec = (sim.rec = []);
    let quiet = 0, s = 0;
    for (s = 0; s < MAX_STEPS; s++) {
      sim.step = s; w.step(STEP);
      const f = new Float32Array(n * 7); B.forEach((b, i) => { f.set([b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w], i * 7); }); frames.push(f);
      const still = B.every((b) => b.velocity.length() < 0.15 && b.angularVelocity.length() < 0.25 && b.position.y < HALF + 0.03);
      quiet = still ? quiet + 1 : 0; if (s > 40 && quiet >= 6) break;
    }
    sim.assist = null; sim.air = null; sim.rec = null; sim.live = null;
    const final = B.map((b) => ({ p: { x: b.position.x, y: b.position.y, z: b.position.z }, q: { x: b.quaternion.x, y: b.quaternion.y, z: b.quaternion.z, w: b.quaternion.w } }));
    const bad = checkLayout(final, cols); if (s >= MAX_STEPS) bad.push('did not stop in 1.5 s');
    if (n >= 3) { const xs = final.map((d) => d.p.x); if (Math.max(...xs) - Math.min(...xs) < 2) bad.push('dice in one heap'); }
    for (const b of B) w.removeBody(b);
    return { seed, frames, events: rec, final, bad, steps: frames.length, helped, tx: B.map((b) => b.tx) };
  }
  // x ranges (for centres) of the play area that are not in front of a kept die
  function freeSegments(cols) {
    const L = xLim(PZ) - EDGE - 0.6; let segs = [[CX - L, CX + L]];
    for (const c of cols) segs = segs.flatMap(([a, b]) => [[a, Math.min(b, c - COL_W - 0.05)], [Math.max(a, c + COL_W + 0.05), b]]).filter(([a, b]) => b - a > 0.05);
    return segs.length ? segs : [[CX - L, CX + L]];
  }
  // A throw is pure physics from the first touch of the velvet: nothing moves the dice after they land.
  // The layout is found by aiming, not by pushing: if dice end up covering each other, the same throw is re-aimed
  // (each die's target corrected by how far it missed its spot in the row) and simulated again; then a new seed.
  // Only if nothing passes within the time budget, the old settling help is used as a last resort.
  function throwDice(start, { cols = [], seed = 1, hx = 0, down = 0, pw = 1, ms = 220, aims = 5 } = {}) {
    const t0 = (globalThis.performance || Date).now(), now = () => (globalThis.performance || Date).now(); let best = null, tries = 0;
    for (let k = 0; k < 40; k++) {
      let g = { hx, down, pw, free: 1 };
      for (let a = 0; a < aims; a++) {
        const r = attempt(start, cols, seed + k, g); r.tries = ++tries;
        if (!r.bad.length) return r;
        if (!best || r.bad.length < best.bad.length) best = r;
        if (now() - t0 > ms) break;
        const want = packRow(r.final.map((d) => ({ p: { x: d.p.x, y: HALF, z: d.p.z }, q: d.q })), cols);
        g = { hx, down, pw, free: 1, tx: r.tx.map((x, i) => x + (want[i] - r.final[i].p.x) * 0.9) };
      }
      if (now() - t0 > ms) break;
    }
    for (let k = 0; k < 4; k++) { const r = attempt(start, cols, seed + 500 + k, { hx, down, pw }); r.tries = ++tries; if (!r.bad.length) return r; if (r.bad.length < best.bad.length) best = r; }
    return best;
  }
  // a free spot in the row for one more resting die (kept die put back, or a die standing in front of a newly kept one):
  // the nearest x to `x0` where `die` (p, q) passes the layout check next to the others; if the row is full, `moves` gives new x for the others
  function findSpot(die, others, cols, x0 = die.p.x) {
    const cand = [];
    for (let dz = 0; dz <= 0.3; dz += 0.15) for (const sz of [1, -1]) { const z = Math.max(DIV_Z + 0.75, Math.min(CZ + HD - 0.75, die.p.z + sz * dz));
      const L = xLim(z) - 0.2; for (let x = CX - L; x <= CX + L; x += 0.05) cand.push([x, z]); }
    cand.sort((a, b) => Math.abs(a[0] - x0) + Math.abs(a[1] - die.p.z) * 0.5 - Math.abs(b[0] - x0) - Math.abs(b[1] - die.p.z) * 0.5);
    for (const [x, z] of cand) { const me = { p: { x, y: HALF, z }, q: die.q }; if (!checkLayout([me, ...others], cols).length) return { p: me.p, moves: null }; }
    // the row is too full for a gap: the dice shift along the row to make room (the fewest moves the packing gives)
    const all = [{ p: { x: x0, y: HALF, z: Math.max(DIV_Z + 0.75, Math.min(CZ + HD - 0.75, die.p.z)) }, q: die.q }, ...others.map((o) => ({ p: { ...o.p }, q: o.q }))];
    const xs = packRow(all, cols); xs.forEach((x, i) => (all[i].p.x = x));
    if (checkLayout(all, cols).length) return null;
    return { p: all[0].p, moves: xs.slice(1) };
  }
  return { throwDice, attempt, checkLayout, findSpot };
}
