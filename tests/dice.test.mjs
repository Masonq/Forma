// node tests/dice.test.mjs — 100+ throws through the same simulation the battle uses; fails on any bad layout
import * as CANNON from '../lib/cannon-es.js';
import { makeSim, rng, NOTCH_X, CX, PZ, HALF } from '../dicesim.js';
const sim = makeSim(CANNON), N = +(process.argv[2] || 100);
let fail = 0, retry = 0, helped = 0, tmax = 0, ttot = 0, steps = 0;
for (let seed = 1; seed <= N; seed++) {
  const R = rng(seed * 7919), kept = Math.floor(R() * 5), free = 5 - kept;
  // kept dice sit on the leftmost seals (the battle keeps them in order)
  const cols = NOTCH_X.slice(0, kept);
  const auto = R() < 0.3, dir = R() < 0.5 ? -1 : 1, hp = CX + (auto ? -dir * 2.4 : (R() - 0.5) * 5);
  const start = Array.from({ length: free }, (_, i) => {
    const a = R() * 6.283, b = R() * 6.283, c = R() * 6.283;
    const q = { x: Math.sin(a) * Math.sin(b / 2), y: Math.cos(a) * Math.sin(b / 2), z: 0, w: Math.cos(b / 2) }, l = Math.hypot(q.x, q.y, q.z, q.w);
    const an = i / Math.max(1, free) * 6.283 + c * 0.1; return { p: { x: hp + Math.cos(an) * 1.1 * (free > 1 ? 1 : 0), y: 4 + Math.sin(an) * 1.1 + R() * 0.3, z: PZ + (R() - 0.5) * 0.3 }, q: { x: q.x / l, y: q.y / l, z: q.z / l, w: q.w / l }, w: { x: (R() - .5) * 40, y: (R() - .5) * 40, z: (R() - .5) * 40 } };
  });
  const g = auto ? { hx: Math.max(-8, Math.min(8, -dir * 6 * 0.45)), down: 4 * 0.3, pw: 1 } : { hx: (R() - 0.5) * 16, down: R() * 6, pw: R() };
  const t0 = performance.now(), r = sim.throwDice(start, { cols, seed: seed * 1000, ...g, ms: 1e9 }), dt = performance.now() - t0;
  tmax = Math.max(tmax, dt); ttot += dt; steps = Math.max(steps, r.steps);
  if (r.tries > 1) retry++; if (r.helped) helped++;
  if (r.bad.length) { fail++; console.log(`seed ${seed}: free ${free} kept ${kept} tries ${r.tries}: ${r.bad.join('; ')}`); }
}
// a die put back from the keep strip (or moved out of a kept die's way) always finds a free spot that passes the check
let spotFail = 0, moved = 0;
for (let k = 1; k <= 100; k++) {
  const R = rng(k * 104729), kept = Math.floor(R() * 4), cols = NOTCH_X.slice(0, kept), free = Math.min(5 - kept, 1 + Math.floor(R() * (5 - kept)));
  const start = Array.from({ length: free }, (_, i) => ({ p: { x: CX + (i - free / 2) * 1.2, y: 4 + R(), z: PZ }, q: { x: 0, y: 0, z: 0, w: 1 }, w: { x: 0, y: 0, z: 0 } }));
  const r = sim.throwDice(start, { cols, seed: k, ms: 1e9 }); if (r.bad.length) { spotFail++; continue; }
  const a = R() * 6.283, die = { p: { x: CX + (R() - 0.5) * 6, y: HALF, z: PZ }, q: { x: 0, y: Math.sin(a / 2), z: 0, w: Math.cos(a / 2) } };
  if (free >= 5 - kept) { r.final.pop(); }
  const sp = sim.findSpot(die, r.final, cols); if (!sp) { spotFail++; console.log(`spot ${k}: no free spot (free ${free}, kept ${kept})`); continue; }
  if (sp.moves) { moved++; sp.moves.forEach((x, i) => (r.final[i].p.x = x)); }
  const bad = sim.checkLayout([{ p: sp.p, q: die.q }, ...r.final], cols); if (bad.length) { spotFail++; console.log(`spot ${k}: ${bad.join('; ')}`); }
}
if (spotFail) fail++;
console.log(`spots: ${100 - spotFail}/100 ok (${moved} needed the row shifted)`);
console.log(`${N - fail}/${N} ok · retried ${retry} · helped ${helped} · longest throw ${steps} steps (${(steps / 120).toFixed(2)} s) · sim time max ${tmax.toFixed(0)} ms, avg ${(ttot / N).toFixed(0)} ms`);
process.exit(fail ? 1 : 0);
