import * as THREE from 'three';
import { Geo, Inst, rng, hex, mul, mix, clamp } from './util.js';
import { PROPS, mat } from './props.js';
import { fbm } from './textures.js';

export const SEED = 20261217;
export const PLAY = { x0: -93, x1: 93, z0: -83, z1: 94 };

const PLASTER = ['#e9dcc0', '#e3c793', '#d9aa72', '#e5bda6', '#c98263', '#efe7d6', '#d8cbab', '#cdb98f', '#e4d5a6', '#bfac92', '#dcae90', '#d3d6c8', '#e8cf9a', '#c9a27c'].map(hex);
const ROOFS = ['#b9552f', '#a94b2c', '#c2653a', '#9d4731', '#b95c3b', '#92503a', '#a85a3d', '#b4623f'].map(hex);
const SHUT = ['#3f6b4f', '#4c6f8a', '#6b4630', '#7d2f2a', '#2f5560', '#506b3a', '#8a7a4a', '#39475c'].map(hex);
const DOORS = ['#5a3a22', '#3d5a45', '#6e2d27', '#2f4a66', '#7a5a34', '#2b2b2e'].map(hex);
const AWN = ['#b5342c', '#2f6a55', '#c98a2b', '#35557e', '#8a2f4a', '#3f7a3a'].map(hex);
const CREAM = hex('#efe6cf');

export function buildCity(scene, T, fx) {
  const R = rng(SEED);
  const rr = (a, b) => a + R() * (b - a);
  const pick = (arr) => arr[Math.floor(R() * arr.length)];

  const gWall = new Geo(); gWall.uvS = 3.2;
  const gRoof = new Geo(); gRoof.uvS = 2.0;
  const gStone = new Geo(); gStone.uvS = 3.0;
  const gMisc = new Geo();
  const gGrass = new Geo(); gGrass.uvS = 7;
  const iGlassL = new Inst(), iFrame = new Inst(), iGlass = new Inst(), iShut = new Inst(), iDoor = new Inst(), iFlower = new Inst();
  const iTrunk = new Inst(), iLeaf = new Inst(), iCyp = new Inst(), iLeafL = new Inst(), iBush = new Inst();
  const iProp = PROPS.map(() => new Inst());
  const decoys = PROPS.map(() => []);
  const blocks = [];        // obstacles [x0,x1,z0,z1]
  const smoke = [];
  const I4 = new THREE.Matrix4();

  const addProp = (t, x, z, ry, s = 1) => {
    const k = 0.86 + R() * 0.2;
    iProp[t].add(mat(x, 0, z, 0, ry, 0, s), [k, k, k]);
    decoys[t].push({ x, z, ry, s });
  };
  const blocked = (x, z, pad = 0) => {
    for (const b of blocks) if (x > b[0] - pad && x < b[1] + pad && z > b[2] - pad && z < b[3] + pad) return true;
    return false;
  };

  // ---------- house ----------
  function house(cx, cz, w, d, ang, o) {
    const Mh = new THREE.Matrix4().makeRotationY(ang).setPosition(cx, 0, cz);
    const hw = w / 2, hd = d / 2, lod = o.lod;
    const g0 = o.shed ? 2.4 : o.shop ? 3.5 : 3.2, gf = 2.9, floors = o.floors;
    const H = g0 + (floors - 1) * gf;
    const col = mul(pick(PLASTER), rr(0.92, 1.05)), dark = mul(col, 0.74);
    const cb = [dark, dark, col, col];
    const uo = R() * 5;
    gWall.setMatrix(Mh); gRoof.setMatrix(Mh); gMisc.setMatrix(Mh);
    gWall.quad([-hw, 0, hd], [hw, 0, hd], [hw, H, hd], [-hw, H, hd], cb, null, uo, 0);
    gWall.quad([hw, 0, -hd], [-hw, 0, -hd], [-hw, H, -hd], [hw, H, -hd], cb, null, uo + 1.3, 0);
    gWall.quad([hw, 0, hd], [hw, 0, -hd], [hw, H, -hd], [hw, H, hd], cb, null, uo + 2.1, 0);
    gWall.quad([-hw, 0, -hd], [-hw, 0, hd], [-hw, H, hd], [-hw, H, -hd], cb, null, uo + 3.4, 0);
    // roof
    const pitch = rr(0.66, 0.84), rise = hd * Math.tan(pitch), oh = 0.5, os = 0.14;
    const yE = H - oh * Math.tan(pitch) + 0.06, yR = H + rise + 0.06;
    const rc0 = mul(pick(ROOFS), rr(0.85, 1.1)), rl = rc0[0] * 0.4 + rc0[1] * 0.45 + rc0[2] * 0.15, rc = mix(rc0, [rl * 1.1, rl, rl * 0.92], rr(0.1, 0.45));
    gRoof.quad([-hw - os, yE, hd + oh], [hw + os, yE, hd + oh], [hw + os, yR, 0], [-hw - os, yR, 0], rc, null, R(), 0);
    gRoof.quad([hw + os, yE, -hd - oh], [-hw - os, yE, -hd - oh], [-hw - os, yR, 0], [hw + os, yR, 0], rc, null, R(), 0);
    gRoof.box(0, yR + 0.02, 0, w + 2 * os, 0.14, 0.3, mul(rc, 0.8));
    gWall.tri([hw, H, hd], [hw, H, -hd], [hw, H + rise, 0], col);
    gWall.tri([-hw, H, -hd], [-hw, H, hd], [-hw, H + rise, 0], col);
    const trim = mix(col, [0.93, 0.9, 0.84], 0.6);
    gWall.box(0, H - 0.13, 0, w + 0.14, 0.26, d + 0.3, trim, { noTop: true });
    gWall.box(0, 0.32, 0, w + 0.12, 0.64, d + 0.12, mul(mix(col, [0.5, 0.48, 0.45], 0.7), 0.8), {});
    if (!lod) gWall.box(0, g0 - 0.05, hd + 0.03, w, 0.13, 0.1, trim);
    // chimneys
    const nCh = lod ? 1 : 1 + (R() > 0.55 ? 1 : 0);
    for (let k = 0; k < nCh; k++) {
      const x = rr(-hw * 0.7, hw * 0.7), z = (R() > 0.5 ? 1 : -1) * hd * rr(0.3, 0.55);
      const yb = H + rise * (1 - Math.abs(z) / hd) - 0.3, top = H + rise + rr(0.5, 1.0);
      const cc = R() > 0.5 ? mul(col, 0.9) : hex('#9a5a44');
      gWall.box(x, (yb + top) / 2, z, 0.72, top - yb, 0.6, cc, { noTop: true });
      gWall.box(x, top + 0.06, z, 0.9, 0.12, 0.78, mul(cc, 0.6));
      if (!lod && o.smoke && R() < 0.3) { const p = new THREE.Vector3(x, top + 0.3, z).applyMatrix4(Mh); smoke.push(p); }
    }
    // windows
    const bays = Math.max(2, Math.floor(w / 2.55));
    const bx = (k) => -hw + (w * (k + 0.5)) / bays;
    const shut = R() < 0.72 ? mul(pick(SHUT), rr(0.8, 1.1)) : null;
    const fr = R() < 0.8 ? [0.92, 0.9, 0.84] : [0.38, 0.27, 0.18];
    const win = (x, y, front, sx = 1, sy = 1, shutters = true) => {
      const m = front ? Mh.clone().multiply(mat(x, y, hd + 0.012, 0, 0, 0, sx, sy, 1)) : Mh.clone().multiply(mat(x, y, -hd - 0.012, 0, Math.PI, 0, sx, sy, 1));
      const gk = rr(0.75, 1.15);
      if (lod) { iGlassL.add(m, [gk, gk, gk]); return; }
      iGlass.add(m, [gk, gk, gk]);
      iFrame.add(m, fr);
      if (front && shut && shutters) {
        iShut.add(Mh.clone().multiply(mat(x - 0.79 * sx, y, hd + 0.03, 0, 0, 0, 1, sy, 1)), shut);
        iShut.add(Mh.clone().multiply(mat(x + 0.79 * sx, y, hd + 0.03, 0, 0, 0, 1, sy, 1)), shut);
      }
    };
    for (let f = 1; f < floors; f++) {
      const y = g0 + (f - 1) * gf + 1.5;
      for (let k = 0; k < bays; k++) {
        win(bx(k), y, true);
        if (!lod && R() < 0.2) iFlower.add(Mh.clone().multiply(mat(bx(k), y - 0.86, hd + 0.2)), [1, 1, 1]);
        if (!(lod && k % 2)) win(bx(k), y, false);
      }
    }
    const doorBay = Math.floor(R() * bays);
    for (let k = 0; k < bays; k++) {
      const x = bx(k);
      if (k === doorBay) {
        if (lod) continue;
        gWall.box(x, 1.32, hd + 0.03, 1.5, 2.64, 0.1, trim);
        gWall.box(x, 0.08, hd + 0.4, 1.7, 0.16, 0.7, [0.55, 0.53, 0.5]);
        iDoor.add(Mh.clone().multiply(mat(x, 0.16, hd + 0.07)), mul(pick(DOORS), rr(0.8, 1.2)));
      } else if (o.shop) win(x, 1.72, true, 1.55, 1.3, false);
      else win(x, 1.9, true, 1, 0.92);
      if (!(lod && k % 2) && k !== 1) win(x, 1.9, false, 1, 0.92);
    }
    // shop awning
    if (o.shop && !lod) {
      const ac = pick(AWN), n = Math.round(w / 0.5), y0 = g0 - 0.25, y1 = y0 - 0.62, z0 = hd + 0.05, z1 = hd + 1.55;
      for (let k = 0; k < n; k++) {
        const xa = -hw + 0.2 + ((w - 0.4) * k) / n, xb = -hw + 0.2 + ((w - 0.4) * (k + 1)) / n, c = k % 2 ? ac : CREAM;
        gMisc.quad([xa, y1, z1], [xb, y1, z1], [xb, y0, z0], [xa, y0, z0], c);
        gMisc.quad([xa, y1 - 0.24, z1], [xb, y1 - 0.24, z1], [xb, y1, z1], [xa, y1, z1], mul(c, 0.92));
      }
    }
    // dormers
    if (!lod && floors <= 3 && R() < 0.45) {
      const nd = w > 9.5 ? 2 : 1;
      for (let k = 0; k < nd; k++) {
        const x = nd === 1 ? 0 : (k ? 1 : -1) * w * 0.22;
        const zf = hd * 0.62, yf = H + rise * (1 - zf / hd), ye = yf + 1.2, yr = ye + 0.5, k2 = hd / rise;
        const zb = zf - 1.2 * k2, zbE = zf - 1.15 * k2 - 0.05, zbR = zf - 1.7 * k2 - 0.05, zF = zf + 0.16, ex = 0.82, hx = 0.62;
        gWall.quad([x - hx, yf, zf], [x + hx, yf, zf], [x + hx, ye, zf], [x - hx, ye, zf], col);
        gWall.tri([x - hx, ye, zf], [x + hx, ye, zf], [x, yr - 0.1, zf], col);
        gWall.tri([x + hx, yf, zf], [x + hx, ye, zb], [x + hx, ye, zf], col);
        gWall.tri([x - hx, yf, zf], [x - hx, ye, zf], [x - hx, ye, zb], col);
        gRoof.quad([x + ex, ye - 0.05, zF], [x + ex, ye - 0.05, zbE], [x, yr, zbR], [x, yr, zF], rc);
        gRoof.quad([x - ex, ye - 0.05, zbE], [x - ex, ye - 0.05, zF], [x, yr, zF], [x, yr, zbR], rc);
        const m = Mh.clone().multiply(mat(x, yf + 0.64, zf + 0.012, 0, 0, 0, 0.78, 0.62, 1));
        iGlass.add(m, [1, 1, 1]); iFrame.add(m, fr);
      }
    }
    // obstacle + decoy spots
    const sw = Math.abs(Math.sin(ang)) > 0.5;
    const ex = (sw ? hd : hw) + 0.15, ez = (sw ? hw : hd) + 0.15;
    blocks.push([cx - ex, cx + ex, cz - ez, cz + ez]);
    if (!lod) {
      const P = (lx, lz) => new THREE.Vector3(lx, 0, lz).applyMatrix4(Mh);
      const side = R() > 0.5 ? 1 : -1, dx = bx(doorBay);
      if (R() < 0.6) { const p = P(dx + side * 1.05, hd + 0.45); addProp(2, p.x, p.z, R() * 6, rr(0.85, 1.1)); }
      if (R() < 0.22) { const p = P(dx - side * 1.05, hd + 0.45); addProp(2, p.x, p.z, R() * 6, rr(0.8, 1.0)); }
      const q = R(), lx = bx((doorBay + 1 + Math.floor(R() * (bays - 1))) % bays);
      if (q < 0.2) { const p = P(lx, hd + 0.55); addProp(0, p.x, p.z, R() * 6, rr(0.9, 1.08)); }
      else if (q < 0.36) { const p = P(lx, hd + 0.6); addProp(1, p.x, p.z, ang + rr(-0.3, 0.3), rr(0.85, 1.1)); }
      else if (q < 0.48 && !o.shop) { const p = P(lx, hd + 0.5); addProp(5, p.x, p.z, ang, 1); }
    }
  }

  function fillBlock(x0, x1, z0, z1, o = {}) {
    const D = 10.5, lod = !!o.lod, skip = o.skip || '';
    const seg = (a, b, fn) => {
      let p = a;
      while (p < b - 0.01) {
        const rem = b - p; let w = rr(7.2, 11.5);
        if (rem - w < 6.4) w = rem > 14 ? rem / 2 : rem;
        fn(p + w / 2, w); p += w;
      }
    };
    const opts = (side) => ({ lod, floors: o.tall && o.tall.includes(side) ? (R() < 0.6 ? 4 : 3) : (R() < 0.18 ? 4 : R() < 0.62 ? 3 : 2), shop: !lod && ((o.shops && o.shops.includes(side)) || R() < 0.14), smoke: true });
    if (!skip.includes('n')) seg(x0, x1, (c, w) => { const d = D - rr(0, 1.4); house(c, z0 + d / 2, w, d, Math.PI, opts('n')); });
    if (!skip.includes('s')) seg(x0, x1, (c, w) => { const d = D - rr(0, 1.4); house(c, z1 - d / 2, w, d, 0, opts('s')); });
    const za = z0 + (skip.includes('n') ? 0 : D), zb = z1 - (skip.includes('s') ? 0 : D);
    if (!skip.includes('w')) seg(za, zb, (c, w) => { const d = D - rr(0, 1.4); house(x0 + d / 2, c, w, d, -Math.PI / 2, opts('w')); });
    if (!skip.includes('e')) seg(za, zb, (c, w) => { const d = D - rr(0, 1.4); house(x1 - d / 2, c, w, d, Math.PI / 2, opts('e')); });
    // courtyard
    const cx0 = x0 + D + 0.8, cx1 = x1 - D - 0.8, cz0 = z0 + D + 0.8, cz1 = z1 - D - 0.8;
    if (cx1 - cx0 > 6 && cz1 - cz0 > 6 && !o.noYard) {
      gGrass.setMatrix(null);
      gGrass.quad([cx0, 0.035, cz1], [cx1, 0.035, cz1], [cx1, 0.035, cz0], [cx0, 0.035, cz0], [1, 1, 1], null, R() * 3, R() * 3);
      const nt = lod ? 3 : 5 + Math.floor(R() * 4);
      for (let k = 0; k < nt; k++) tree(rr(cx0 + 2, cx1 - 2), rr(cz0 + 2, cz1 - 2), rr(0.75, 1.25), R() < 0.22, lod);
      if (!lod) {
        const mx = (cx0 + cx1) / 2 + rr(-4, 4), mz = (cz0 + cz1) / 2 + rr(-4, 4), pc = [0.62, 0.58, 0.5];
        gMisc.setMatrix(null);
        gMisc.quad([cx0, 0.05, mz + 0.9], [cx1, 0.05, mz + 0.9], [cx1, 0.05, mz - 0.9], [cx0, 0.05, mz - 0.9], pc);
        gMisc.quad([mx - 0.9, 0.052, cz1], [mx + 0.9, 0.052, cz1], [mx + 0.9, 0.052, cz0], [mx - 0.9, 0.052, cz0], pc);
        for (let k = 0; k < 16; k++) { const s = rr(0.6, 1.1); iBush.add(mat(rr(cx0 + 1, cx1 - 1), 0, rr(cz0 + 1, cz1 - 1), 0, R() * 6, 0, s * 1.2, s, s * 1.2), [rr(0.7, 1), rr(0.8, 1.05), 0.8]); }
        // garden shed
        const sx2 = rr(cx0 + 4, cx1 - 4), sz2 = rr(cz0 + 4, cz1 - 4);
        if (!blocked(sx2, sz2, 3)) house(sx2, sz2, 4.2, 3.4, pick([0, Math.PI / 2, Math.PI, -Math.PI / 2]), { lod: true, floors: 1, shed: true });
      }
      if (!lod) for (let k = 0; k < 7; k++) {
        const x = rr(cx0 + 0.8, cx1 - 0.8), z = rr(cz0 + 0.8, cz1 - 0.8); if (blocked(x, z, 1.4)) continue;
        const t = [0, 1, 4, 0, 1, 5, 2][k];
        addProp(t, x, z, R() * 6, rr(0.9, 1.08));
      }
    }
  }

  function tree(x, z, s, cyp = false, lodT = false) {
    const k = rr(0.78, 1.12), g = rr(0.85, 1.15);
    iTrunk.add(mat(x, 0, z, 0, R() * 6, 0, s), [0.9 * k, 0.9 * k, 0.9 * k]);
    (cyp ? iCyp : lodT ? iLeafL : iLeaf).add(mat(x, 0, z, 0, R() * 6, 0, s * (cyp ? 1 : rr(0.9, 1.15)), s, s * (cyp ? 1 : rr(0.9, 1.15))), [k * (cyp ? 0.9 : 1.0), k * g, k * 0.9]);
    blocks.push([x - 0.5, x + 0.5, z - 0.5, z + 0.5]);
  }

  // ---------- layout ----------
  const XC = [[-227, -167], [-161, -101], [-95, -29], [-23, 23], [29, 95], [101, 161], [167, 227]];
  const ZR = [[-205, -151], [-145, -91], [-85, -25], [-19, 19], [25, 85]];
  for (let ci = 0; ci < XC.length; ci++) for (let ri = 0; ri < ZR.length; ri++) {
    if (ci === 3 && ri === 3) continue;
    const inner = ci >= 2 && ci <= 4 && ri >= 2;
    const o = { lod: !inner };
    if (ci === 3 && ri === 2) { o.skip = 's'; o.noYard = true; }
    if (ci === 2 && ri === 3) { o.shops = 'e'; o.tall = 'e'; }
    if (ci === 4 && ri === 3) { o.shops = 'w'; o.tall = 'w'; }
    if (ci === 3 && ri === 4) { o.shops = 'n'; o.tall = 'n'; }
    if (inner && ci !== 3 && ri !== 3) { o.tall = ''; }
    fillBlock(XC[ci][0], XC[ci][1], ZR[ri][0], ZR[ri][1], o);
  }

  // ---------- church ----------
  (function church() {
    const st = hex('#d9cfb8'), stD = mul(st, 0.78), slate = hex('#59606b'), copper = hex('#5f9483');
    gStone.setMatrix(null); gRoof.setMatrix(null); gMisc.setMatrix(null);
    const nx = 8, z0 = -72, z1 = -38, H = 13, rise = 9.5;
    gStone.box(0, H / 2, (z0 + z1) / 2, nx * 2, H, z1 - z0, st, { colBottom: stD, noTop: true });
    gStone.tri([-nx, H, z1], [nx, H, z1], [0, H + rise, z1], st);
    gStone.tri([nx, H, z0], [-nx, H, z0], [0, H + rise, z0], st);
    const o = 0.6, yE = H - o * rise / nx;
    gRoof.quad([nx + o, yE, z1 + 0.4], [nx + o, yE, z0 - 0.4], [0, H + rise, z0 - 0.4], [0, H + rise, z1 + 0.4], slate);
    gRoof.quad([-nx - o, yE, z0 - 0.4], [-nx - o, yE, z1 + 0.4], [0, H + rise, z1 + 0.4], [0, H + rise, z0 - 0.4], slate);
    for (let z = z0 + 3; z < z1; z += 5.6) for (const s of [-1, 1]) {
      gStone.box(s * (nx + 0.6), 4.5, z, 1.2, 9, 1.1, st, { colBottom: stD });
      iGlass.add(mat(s * (nx + 0.02), 7.2, z + 2.8, 0, s * Math.PI / 2, 0, 1.5, 3.6, 1), [0.7, 0.7, 0.8]);
    }
    // apse
    gStone.add(new THREE.CylinderGeometry(6, 6, 11, 10, 1, false, 0, Math.PI).rotateY(Math.PI / 2), st, mat(0, 5.5, z0));
    gRoof.add(new THREE.ConeGeometry(6.5, 5, 10, 1, true, 0, Math.PI).rotateY(Math.PI / 2), slate, mat(0, 13.5, z0));
    // tower
    const tz = -33.5, tw = 9, TH = 30;
    gStone.box(0, TH / 2, tz, tw, TH, tw, st, { colBottom: stD });
    gStone.box(0, TH + 0.3, tz, tw + 0.9, 0.6, tw + 0.9, mul(st, 1.05));
    gStone.box(0, 20, tz, tw + 0.4, 0.4, tw + 0.4, mul(st, 1.05));
    const b = tw / 2 + 0.2, ty = TH + 0.6, ap = [0, ty + 16, tz];
    const c4 = [[-b, ty, tz + b], [b, ty, tz + b], [b, ty, tz - b], [-b, ty, tz - b]];
    for (let k = 0; k < 4; k++) gRoof.tri(c4[k], c4[(k + 1) % 4], ap, copper);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2, dx = Math.sin(a), dz = Math.cos(a);
      for (const off of [-1.5, 1.5]) gMisc.add(new THREE.BoxGeometry(1.5, 4.2, 0.12), [0.06, 0.06, 0.07], mat(dx * (tw / 2 + 0.03) + dz * off, 25, tz + dz * (tw / 2 + 0.03) - dx * off, 0, a, 0));
      gMisc.add(new THREE.CylinderGeometry(1.5, 1.5, 0.1, 24).rotateX(Math.PI / 2), [0.92, 0.9, 0.82], mat(dx * (tw / 2 + 0.06), 16.5, tz + dz * (tw / 2 + 0.06), 0, a, 0));
      gMisc.add(new THREE.TorusGeometry(1.5, 0.09, 6, 24), [0.1, 0.1, 0.1], mat(dx * (tw / 2 + 0.1), 16.5, tz + dz * (tw / 2 + 0.1), 0, a, 0));
      gMisc.add(new THREE.BoxGeometry(0.1, 1.2, 0.04), [0.08, 0.08, 0.08], mat(dx * (tw / 2 + 0.13), 16.9, tz + dz * (tw / 2 + 0.13), 0, a, 0.5));
      gMisc.add(new THREE.BoxGeometry(0.1, 0.8, 0.04), [0.08, 0.08, 0.08], mat(dx * (tw / 2 + 0.13), 16.7, tz + dz * (tw / 2 + 0.13), 0, a, -1.3));
    }
    gMisc.add(new THREE.BoxGeometry(0.14, 2.2, 0.14), hex('#b9963a'), mat(0, ty + 17, tz));
    gMisc.add(new THREE.BoxGeometry(1.0, 0.14, 0.14), hex('#b9963a'), mat(0, ty + 17.4, tz));
    // portal
    gStone.box(0, 2.6, tz + tw / 2 + 0.15, 4.2, 5.2, 0.3, mul(st, 1.06));
    iDoor.add(mat(-0.72, 0, tz + tw / 2 + 0.32, 0, 0, 0, 1.2, 1.75, 1), hex('#4a2f1c'));
    iDoor.add(mat(0.72, 0, tz + tw / 2 + 0.32, 0, 0, 0, 1.2, 1.75, 1), hex('#4a2f1c'));
    iGlass.add(mat(0, 9.5, tz + tw / 2 + 0.03, 0, 0, 0, 1.6, 2.2, 1), [0.7, 0.7, 0.85]);
    gStone.box(0, 0.12, tz + tw / 2 + 1.6, 7, 0.24, 3, mul(st, 0.9));
    blocks.push([-nx - 1.4, nx + 1.4, z0 - 6.5, z1], [-tw / 2 - 0.5, tw / 2 + 0.5, tz - tw / 2, tz + tw / 2 + 3.2]);
    for (const s of [-1, 1]) { tree(s * 15.5, -31, 1.25, true); tree(s * 15.5, -44, 1.3, true); tree(s * 15, -58, 1.15, false); tree(s * 16, -68, 1.2, true); addProp(5, s * 11.5, -30.5, s * Math.PI / 2 + Math.PI, 1); addProp(3, s * 6.5, -27.2, 0, 1); }
    gGrass.setMatrix(null);
    for (const s of [-1, 1]) gGrass.quad([s > 0 ? 9.6 : -22, 0.035, -36], [s > 0 ? 22 : -9.6, 0.035, -36], [s > 0 ? 22 : -9.6, 0.035, -73.5], [s > 0 ? 9.6 : -22, 0.035, -73.5], [1, 1, 1]);
  })();

  // ---------- square ----------
  const waterDiscs = [];
  (function square() {
    gStone.setMatrix(null); gMisc.setMatrix(null);
    const st = hex('#cfc6b2'), fx = 0, fz = 2;
    const lathe = (pts, seg, col, y = 0) => { const g = new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg); g.computeVertexNormals(); gStone.add(g, col, mat(fx, y, fz)); };
    lathe([[4.6, 0], [4.6, 0.14], [4.2, 0.14], [4.2, 0.28], [0, 0.28]], 32, mul(st, 0.92));
    lathe([[3.25, 0.28], [3.35, 0.4], [3.35, 0.95], [3.2, 1.06], [2.95, 1.06], [2.95, 0.5], [0, 0.5]], 8, st);
    lathe([[0.62, 0.5], [0.55, 0.9], [0.34, 1.1], [0.3, 2.1], [0.5, 2.25], [1.3, 2.5], [1.36, 2.66], [1.2, 2.66], [0.34, 2.52], [0.24, 3.2], [0.34, 3.32], [0.16, 3.7], [0, 3.76]], 16, mul(st, 1.04));
    waterDiscs.push([fx, 0.9, fz, 2.95, 8], [fx, 2.6, fz, 1.2, 16]);
    blocks.push([fx - 4.3, fx + 4.3, fz - 4.3, fz + 4.3]);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; addProp(5, fx + Math.sin(a) * 6.6, fz + Math.cos(a) * 6.6, a + Math.PI, 1); }
    // market stalls
    const goods = [['#e8892b', '#d9452e', '#8fb63a'], ['#c9a24a', '#e9d9a8', '#a8642e'], ['#d9452e', '#f0c53a', '#6f9c3a'], ['#7a3f8a', '#8fb63a', '#e8892b']];
    const stall = (x, z, ry, ac) => {
      const Ms = mat(x, 0, z, 0, ry, 0); gMisc.setMatrix(Ms);
      const wd = hex('#7b5532');
      for (const sx of [-1.25, 1.25]) { gMisc.box(sx, 1.3, 0.85, 0.09, 2.6, 0.09, wd); gMisc.box(sx, 1.1, -0.85, 0.09, 2.2, 0.09, wd); }
      gMisc.box(0, 0.86, 0.05, 2.5, 0.08, 1.35, hex('#9a7044'));
      gMisc.box(0, 0.42, -0.5, 2.4, 0.8, 0.05, mul(ac, 0.8)); gMisc.box(0, 0.42, 0.6, 2.4, 0.8, 0.05, mul(ac, 0.8));
      const n = 6;
      for (let k = 0; k < n; k++) {
        const xa = -1.5 + (3 * k) / n, xb = -1.5 + (3 * (k + 1)) / n, c = k % 2 ? ac : CREAM;
        gMisc.quad([xa, 2.2, -1.25], [xb, 2.2, -1.25], [xb, 2.72, 1.1], [xa, 2.72, 1.1], c);
        gMisc.quad([xa, 1.98, -1.25], [xb, 1.98, -1.25], [xb, 2.2, -1.25], [xa, 2.2, -1.25], mul(c, 0.9));
      }
      const gs = pick(goods);
      for (let k = 0; k < 3; k++) {
        const bxp = -0.8 + k * 0.8; gMisc.box(bxp, 0.98, 0.05, 0.66, 0.16, 0.9, hex('#a9814f'));
        const gc = hex(gs[k]);
        for (let j = 0; j < 9; j++) gMisc.add(new THREE.SphereGeometry(0.1, 6, 4), mul(gc, rr(0.8, 1.15)), mat(bxp + rr(-0.24, 0.24), 1.1 + R() * 0.06, 0.05 + rr(-0.34, 0.34)));
      }
      const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry)), ex = 1.5 * c + 1.2 * s, ez = 1.5 * s + 1.2 * c;
      blocks.push([x - ex, x + ex, z - ez, z + ez]);
    };
    const sp = [[-17.5, -12], [-12.5, -12], [-7.5, -12], [-17.5, -5.5], [-12.5, -5.5], [-17.5, 10], [-12.5, 10], [10, 13.5], [15, 13.5]];
    sp.forEach((p, k) => stall(p[0], p[1], k >= 5 && k < 7 ? Math.PI : 0, AWN[k % AWN.length]));
    gMisc.setMatrix(null);
    addProp(0, -20.2, -12.4, 1, 1); addProp(0, -20.1, -11.3, 2, 0.95); addProp(1, -9.9, -5.2, 0.2, 1); addProp(1, -9.8, -6.2, 0.5, 0.9);
    addProp(1, -15, 10.9, 0.1, 1); addProp(4, -4.6, -10.6, 0.4, 1); addProp(4, -20.6, 6.4, 2.2, 1); addProp(4, 18.6, 11.4, -0.6, 1);
    addProp(0, 12.5, 15.4, 0, 1); addProp(1, 7.4, 13.2, 0.3, 1); addProp(0, -6.4, 9.2, 0, 1); addProp(2, -10, 12.2, 0, 1);
    for (const [x, z] of [[-21.5, -17.5], [21.5, -17.5], [-21.5, 17.5], [21.5, 17.5], [0, -17.6], [0, 17.8]]) addProp(3, x, z, 0, 1);
    // trees in planters on the east side
    for (const z of [-11, -3.5, 4]) {
      const x = 16.5;
      gStone.add(new THREE.CylinderGeometry(1.25, 1.35, 0.5, 12), st, mat(x, 0.25, z));
      gMisc.add(new THREE.CircleGeometry(1.1, 12).rotateX(-Math.PI / 2), [0.2, 0.15, 0.1], mat(x, 0.51, z));
      tree(x, z, 1.15); blocks.push([x - 1.4, x + 1.4, z - 1.4, z + 1.4]);
    }
    addProp(5, 13.4, -7.2, -Math.PI / 2, 1); addProp(5, 13.4, 0.3, -Math.PI / 2, 1); addProp(2, 19.2, -7.4, 0, 1.1); addProp(2, 19.3, 0.2, 2, 1.05);
  })();

  // ---------- streets: lanterns, bunting, carts ----------
  (function streets() {
    const sx = [-98, -26, 26, 98], sz = [-88, -22, 22, 88];
    for (const x of sx.slice(1, 3)) for (let z = -76; z <= 80; z += 26) { if (Math.abs(z) < 20) continue; addProp(3, x + (Math.round(z / 26) % 2 ? 2.5 : -2.5), z, 0, 1); }
    for (const z of sz.slice(1, 3)) for (let x = -84; x <= 84; x += 28) { if (Math.abs(x) < 24) continue; addProp(3, x, z + (Math.round(x / 28) % 2 ? 2.5 : -2.5), 0, 1); }
    for (let k = 0; k < 14; k++) {
      const onX = R() > 0.5, a = pick(onX ? sx.slice(1, 3) : sz.slice(1, 3)), b = rr(-78, 78), off = (R() > 0.5 ? 1 : -1) * rr(1.2, 2.0);
      const x = onX ? a + off : b, z = onX ? b : a + off;
      if (blocked(x, z, 1.2) || (Math.abs(x) < 24 && Math.abs(z) < 20)) continue;
      addProp(k % 3 === 0 ? 4 : k % 3 === 1 ? 0 : 1, x, z, R() * 6, rr(0.9, 1.05));
    }
    // bunting over the streets around the square
    gMisc.setMatrix(null);
    const flags = ['#d9452e', '#f0c53a', '#2f6a8a', '#efe6cf', '#3f8a4a', '#e8892b'].map(hex);
    const line = (ax, az, bx2, bz2, y) => {
      const n = 16, dx = bx2 - ax, dz = bz2 - az, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
      for (let k = 0; k < n; k++) {
        const t0 = (k + 0.15) / n, t1 = (k + 0.85) / n, tm = (t0 + t1) / 2, sag = (t) => y - 1.1 * Math.sin(Math.PI * t);
        gMisc.tri([ax + dx * t0, sag(t0), az + dz * t0], [ax + dx * t1, sag(t1), az + dz * t1], [ax + dx * tm + uz * 0.02, sag(tm) - 0.55, az + dz * tm - ux * 0.02], flags[k % flags.length]);
      }
      gMisc.add(new THREE.BoxGeometry(len, 0.02, 0.02), [0.1, 0.1, 0.1], mat((ax + bx2) / 2, y - 0.5, (az + bz2) / 2, 0, Math.atan2(-dz, dx), 0));
    };
    for (const z of [-60, -44, 40, 56, 72]) for (const x of [-26, 26]) line(x - 3, z, x + 3, z, 7.6);
    for (const x of [-72, -56, -40, 40, 56, 72]) for (const z of [-22, 22]) line(x, z - 3, x, z + 3, 7.6);
  })();

  // ---------- riverside ----------
  (function river() {
    gStone.setMatrix(null);
    const st = hex('#bdb4a2'), stD = mul(st, 0.6);
    gStone.box(-109, 0.45, 96.6, 262, 0.9, 0.5, st); gStone.box(135, 0.45, 96.6, 210, 0.9, 0.5, st);
    gStone.quad([-2600, -2.6, 97], [2600, -2.6, 97], [2600, 0, 97], [-2600, 0, 97], [stD, stD, st, st]);
    gStone.box(26, -0.2, 119, 7, 0.5, 44.6, st, { bottom: true });
    for (const x of [22.7, 29.3]) gStone.box(x, 0.5, 119, 0.4, 1.0, 44.6, st);
    for (const z of [109, 119, 129]) gStone.box(26, -1.6, z, 7.6, 2.6, 2.2, mul(st, 0.9));
    blocks.push([-3000, 3000, 96.2, 9000]);
    for (let x = -86; x <= 90; x += 11.5) {
      if (x > 16 && x < 36) continue;
      tree(x, 91.2, rr(0.95, 1.15));
      if (R() < 0.6) addProp(5, x + 5.6, 94.6, Math.PI, 1);
      if (R() < 0.35) addProp(2, x + 2.6, 95.2, 0, 1.1);
    }
    for (let x = -80; x <= 88; x += 23) addProp(3, x, 95.4, 0, 1);
    addProp(0, -40, 94.8, 0, 1); addProp(0, -39, 95, 1, 0.95); addProp(1, 52, 94.9, 0.3, 1); addProp(4, 8, 93.5, 0.2, 1); addProp(4, -66, 93.2, 2.9, 1); addProp(1, -12, 95, 0, 0.95);
  })();

  // outskirts: scattered farmhouses, hedgerows and woods
  const inTown = (x, z, pad = 0) => (Math.abs(x) < 236 + pad && z > -214 - pad) && z < 100 || z > 86 - pad;
  for (let k = 0; k < 90; k++) {
    const a = R() * Math.PI * 2, r = rr(260, 500), x = Math.sin(a) * r * 1.15, z = Math.cos(a) * r;
    if (inTown(x, z, 14)) continue;
    house(x, z, rr(8, 13), rr(7, 9), pick([0, Math.PI / 2, Math.PI, -Math.PI / 2]), { lod: true, floors: R() < 0.7 ? 2 : 1 });
    for (let j = 0; j < 4; j++) { const s = rr(1.0, 1.7), tx = x + rr(-16, 16), tz = z + rr(-16, 16); if (Math.hypot(tx - x, tz - z) < 9 || inTown(tx, tz, 3)) continue; iTrunk.add(mat(tx, 0, tz, 0, 0, 0, s), [0.8, 0.8, 0.8]); (R() < 0.25 ? iCyp : iLeafL).add(mat(tx, 0, tz, 0, R() * 6, 0, s), [rr(0.7, 1), rr(0.8, 1.05), 0.85]); }
  }
  const wood = (cx, cz, n, rad) => { for (let k = 0; k < n; k++) { const a = R() * 6.283, d = Math.sqrt(R()) * rad, x = cx + Math.sin(a) * d * 1.4, z = cz + Math.cos(a) * d; if (inTown(x, z, 6)) continue; const s = rr(1.1, 2.1); iTrunk.add(mat(x, 0, z, 0, 0, 0, s), [0.8, 0.8, 0.8]); (R() < 0.2 ? iCyp : iLeafL).add(mat(x, 0, z, 0, R() * 6, 0, s), [rr(0.65, 1), rr(0.78, 1.05), 0.82]); } };
  for (let k = 0; k < 26; k++) { const a = R() * 6.283, r = rr(280, 560); wood(Math.sin(a) * r * 1.2, Math.cos(a) * r, 22 + Math.floor(R() * 30), rr(18, 46)); }
  for (let k = 0; k < 30; k++) {     // hedgerows along field edges
    const hx = Math.round(rr(-560, 560) / 70) * 70, hz = Math.round(rr(-560, 560) / 70) * 70, along = R() > 0.5;
    for (let j = 0; j < 12; j++) { const x = hx + (along ? j * 6 + rr(-1, 1) : rr(-1, 1)), z = hz + (along ? rr(-1, 1) : j * 6 + rr(-1, 1)); if (inTown(x, z, 6)) continue; const s = rr(0.9, 1.5); iTrunk.add(mat(x, 0, z, 0, 0, 0, s), [0.8, 0.8, 0.8]); iLeafL.add(mat(x, 0, z, 0, R() * 6, 0, s), [rr(0.7, 1), rr(0.8, 1.05), 0.85]); }
  }

  // ---------- mountains across the lake ----------
  const far = new THREE.Group(); scene.add(far);
  (function mountains() {
    const ridged = (u, v, per, seed) => { let sum = 0, a = 0.5, f = per, t = 0; for (let o = 0; o < 6; o++) { let n = 1 - Math.abs(2 * fbm(u, v, f, 1, seed + o * 7) - 1); n *= n; sum += a * n; t += a; a *= 0.5; f *= 2; } return sum / t; };
    const nx = 340, nz = 120, X0 = -7000, X1 = 7000, Z0 = 1500, Z1 = 6200, pos = [], colr = [], idx = [];
    const peaks = [[2300, 3900, 1150, 820], [3600, 4300, 1350, 760], [-3400, 4600, 900, 1000], [600, 5200, 700, 1200]];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const u = i / nx, v = j / nz, x = X0 + (X1 - X0) * u, z = Z0 + (Z1 - Z0) * v;
      const env = Math.pow(Math.sin(Math.PI * Math.min(1, v * 1.08)), 0.7) * Math.min(1, v * 7);
      const r = ridged(u * 3, v, 4, 31), big = fbm(u * 2, v, 3, 3, 5);
      const r2 = ridged(u * 7, v * 2.4, 5, 57), r3 = ridged(u * 16, v * 5.5, 9, 91);
      let h = env * (50 + 520 * r * (0.4 + 0.8 * big) + 150 * r2 * big + 34 * r3);
      for (const p of peaks) { const d = Math.hypot(x - p[0], z - p[1]) / p[3]; h += p[2] * Math.exp(-d * d * 2.4) * (0.3 + 0.75 * r + 0.5 * r2 + 0.12 * r3); }
      const n = fbm(u * 6, v * 2, 16, 3, 77);
      pos.push(x, h - 8, z);
      const snow = Math.min(1, Math.max(0, (h - 700 - n * 200 + r3 * 110) / 80)), rock = Math.min(1, Math.max(0, (h - 90 + r3 * 120) / 220));
      const lo = [0.09 + n * 0.05, 0.13 + n * 0.06, 0.09], sh = 0.5 + r3 * 0.6, ro = [(0.2 + n * 0.07) * sh, (0.19 + n * 0.06) * sh, (0.19 + n * 0.05) * sh];
      const c = [lo[0] + (ro[0] - lo[0]) * rock, lo[1] + (ro[1] - lo[1]) * rock, lo[2] + (ro[2] - lo[2]) * rock];
      colr.push(c[0] + (1.0 - c[0]) * snow, c[1] + (1.0 - c[1]) * snow, c[2] + (1.04 - c[2]) * snow);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })); m.frustumCulled = false; far.add(m);
  })();
  // islands on the lake
  for (const [ix, iz, ir] of [[-300, 360, 62], [210, 560, 95], [-620, 760, 48], [520, 300, 36]]) {
    const ig = new THREE.CylinderGeometry(ir, ir + 9, 3.2, 28).translate(ix, -1.58, iz), ic = new Float32Array(ig.attributes.position.count * 3);
    for (let k = 0; k < ic.length; k += 3) { const top = ig.attributes.position.getY(k / 3) > -1; ic[k] = top ? 0.42 : 0.5; ic[k + 1] = top ? 0.5 : 0.46; ic[k + 2] = top ? 0.26 : 0.36; }
    ig.setAttribute('color', new THREE.BufferAttribute(ic, 3));
    const im = new THREE.Mesh(ig, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })); im.receiveShadow = true; far.add(im);
    const nh = Math.round(ir / 14);
    for (let k = 0; k < nh; k++) { const a = R() * 6.283, d = R() * ir * 0.5; house(ix + Math.sin(a) * d, iz + Math.cos(a) * d, rr(7, 11), rr(6, 8), pick([0, Math.PI / 2, Math.PI, -Math.PI / 2]), { lod: true, floors: R() < 0.6 ? 2 : 1 }); }
    for (let k = 0; k < ir * 0.45; k++) { const a = R() * 6.283, d = Math.sqrt(R()) * (ir - 3), x = ix + Math.sin(a) * d, z = iz + Math.cos(a) * d, sc = rr(1.0, 1.8); iTrunk.add(mat(x, 0, z, 0, 0, 0, sc), [0.8, 0.8, 0.8]); (R() < 0.3 ? iCyp : iLeafL).add(mat(x, 0, z, 0, R() * 6, 0, sc), [rr(0.7, 1), rr(0.8, 1.05), 0.85]); }
  }

  // ---------- materials + meshes ----------
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const root = new THREE.Group(); scene.add(root);
  const add = (geo, material, cast = true, receive = true) => { const m = new THREE.Mesh(geo, material); m.castShadow = cast; m.receiveShadow = receive; m.frustumCulled = false; root.add(m); return m; };
  const mWall = std({ map: T.plaster.map, normalMap: T.plaster.normalMap, vertexColors: true, roughness: 0.93 });
  const mRoof = std({ map: T.roof.map, normalMap: T.roof.normalMap, vertexColors: true, roughness: 0.86, side: THREE.DoubleSide });
  mRoof.normalScale.set(1.3, 1.3);
  const mStone = std({ map: T.stone.map, normalMap: T.stone.normalMap, vertexColors: true, roughness: 0.9 });
  const mMisc = std({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide });
  const mGrass = std({ map: T.grass.map, normalMap: T.grass.normalMap, vertexColors: true, roughness: 1, color: 0xd8d2b8 });
  const walls = add(gWall.build(), mWall), roofs = add(gRoof.build(), mRoof), stone = add(gStone.build(), mStone);
  add(gMisc.build(), mMisc); add(gGrass.build(), mGrass, false);

  // ground with large-scale tone variation
  const ground = (x0, x1, z0, z1, tex, rep, y, tint = 1) => {
    const nx = Math.max(2, Math.round((x1 - x0) / 6)), nz = Math.max(2, Math.round((z1 - z0) / 6));
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, y, (z0 + z1) / 2);
    const p = g.attributes.position, uv = g.attributes.uv, c = new Float32Array(p.count * 3);
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k), z = p.getZ(k);
      uv.setXY(k, x / rep, -z / rep);
      const n = fbm(x / 400 + 0.5, z / 400 + 0.5, 9, 4, 900), v = (0.82 + n * 0.36) * tint;
      c[k * 3] = v * 1.02; c[k * 3 + 1] = v; c[k * 3 + 2] = v * 0.96;
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const m = std({ map: tex.map, normalMap: tex.normalMap, roughnessMap: tex.roughnessMap || null, vertexColors: true, roughness: tex.roughnessMap ? 1 : 0.9 });
    return add(g, m, false);
  };
  ground(-236, 236, -214, 97, T.cobble, 2.6, 0, 1.0);
  ground(-27, 27, -23, 23, T.slabs, 3.4, 0.02, 0.98);
  (function fields() {
    const cell = 70, n = 60, pal = ['#86a552', '#93ad59', '#789c48', '#b2b866', '#d0bf6e', '#9cb35f', '#bda862', '#8aa856', '#d9c97a', '#6f9644', '#a08a55'].map(hex);
    const g = new Geo(); g.uvS = 14;
    const strip = (x0, x1, z0, z1) => {
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const xa = -n * cell / 2 + i * cell, za = -n * cell / 2 + j * cell, xb = xa + cell, zb = za + cell;
        const ax = Math.max(xa, x0), bx2 = Math.min(xb, x1), az = Math.max(za, z0), bz2 = Math.min(zb, z1);
        if (bx2 <= ax || bz2 <= az) continue;
        const c = mul(pal[Math.floor(R() * pal.length)], rr(0.8, 1.05));
        g.quad([ax, -0.04, bz2], [bx2, -0.04, bz2], [bx2, -0.04, az], [ax, -0.04, az], c, null, R(), R());
      }
    };
    strip(-2100, 2100, -2100, 97);
    add(g.build(), std({ vertexColors: true, roughness: 1 }), false);
  })();

  // water
  const mPool = std({ color: 0x3f6a70, roughness: 0.05, metalness: 0.5, envMapIntensity: 1.6 });
  for (const w of waterDiscs) add(new THREE.CircleGeometry(w[3], w[4]).rotateX(-Math.PI / 2).translate(w[0], w[1], w[2]), mPool, false);
  // fountain jets
  const jets = new Geo();
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4 + 0.39, pts = [];
    for (let t = 0; t <= 1; t += 0.1) pts.push(new THREE.Vector3(Math.sin(a) * (1.25 + t * 1.0), 2.62 - 1.7 * t * t, 2 + Math.cos(a) * (1.25 + t * 1.0)));
    jets.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.035, 5), [1, 1, 1]);
  }
  const jetMesh = new THREE.Mesh(jets.build(), new THREE.MeshBasicMaterial({ color: 0xe8f4f6, transparent: true, opacity: 0.55, depthWrite: false })); fx.add(jetMesh);

  // windows / doors
  const fg = new Geo();
  const FW = 1.05, FH = 1.55, col = [1, 1, 1];
  for (const s of [-1, 1]) fg.box(s * (FW / 2 - 0.04), 0, 0.04, 0.08, FH, 0.08, col);
  for (const s of [-1, 1]) fg.box(0, s * (FH / 2 - 0.04), 0.04, FW, 0.08, 0.08, col);
  fg.box(0, 0, 0.03, 0.045, FH, 0.05, col); fg.box(0, FH * 0.2, 0.03, FW, 0.045, 0.05, col);
  fg.box(0, -FH / 2 - 0.04, 0.08, FW + 0.2, 0.07, 0.2, [0.78, 0.76, 0.72]);
  const frames = iFrame.build(fg.build(), std({ vertexColors: true, roughness: 0.7 }), { cast: false }); root.add(frames);
  const mGlass = std({ color: 0x27343d, roughness: 0.05, metalness: 0.92, envMapIntensity: 1.5 });
  root.add(iGlass.build(new THREE.PlaneGeometry(FW - 0.14, FH - 0.14).translate(0, 0, 0.012), mGlass, { cast: false }));
  root.add(iGlassL.build(new THREE.PlaneGeometry(FW - 0.1, FH - 0.1).translate(0, 0, 0.012), std({ color: 0x4a545c, roughness: 0.25, metalness: 0.5, envMapIntensity: 1.2 }), { cast: false }));
  const sg = new Geo(); sg.box(0, 0, 0, 0.5, FH, 0.045, [1, 1, 1]);
  for (const y of [-0.6, 0, 0.6]) sg.box(0, y, 0.03, 0.5, 0.07, 0.02, [0.8, 0.8, 0.8]);
  for (let y = -0.52; y < 0.58; y += 0.115) if (Math.abs(y) > 0.06) sg.box(0, y, 0.026, 0.4, 0.03, 0.012, [0.72, 0.72, 0.72]);
  root.add(iShut.build(sg.build(), std({ vertexColors: true, roughness: 0.75 }), { cast: false }));
  const dg = new Geo(); dg.uvS = 1.4;
  dg.box(0, 1.17, 0, 1.15, 2.34, 0.1, [1, 1, 1]);
  for (const y of [0.62, 1.7]) dg.box(0, y, 0.055, 0.78, y < 1 ? 0.8 : 0.95, 0.02, [0.78, 0.78, 0.78]);
  dg.add(new THREE.SphereGeometry(0.05, 6, 5), [1.6, 1.3, 0.6], mat(0.42, 1.15, 0.09));
  root.add(iDoor.build(dg.build(), std({ map: T.wood.map, vertexColors: true, roughness: 0.7 }), { cast: false }));
  const fb = new Geo(); fb.box(0, 0, 0, 0.95, 0.16, 0.2, hex('#5b3d24'));
  for (let k = 0; k < 6; k++) fb.add(new THREE.SphereGeometry(0.13, 6, 4), k % 2 ? hex('#3f7a2c') : hex('#2f6222'), mat(-0.36 + k * 0.145, 0.14 + (k % 3) * 0.02, 0.02));
  ['#d8352f', '#e85a8f', '#f1c232', '#d8352f', '#ffffff', '#e85a8f', '#d8352f'].forEach((c, k) => fb.add(new THREE.SphereGeometry(0.05, 5, 4), hex(c), mat(-0.4 + k * 0.135, 0.25 + (k % 2) * 0.04, 0.08)));
  root.add(iFlower.build(fb.build(), std({ vertexColors: true, roughness: 0.9 }), { cast: false }));

  // trees
  const blob = (r, seed, sy = 1, seg = 10) => {
    const g = new THREE.SphereGeometry(r, seg, Math.max(4, Math.round(seg * 0.7))), p = g.attributes.position, v = new THREE.Vector3();
    for (let k = 0; k < p.count; k++) {
      v.fromBufferAttribute(p, k); const n = v.clone().normalize();
      const d = 1 + 0.2 * Math.sin(n.x * 5.1 + seed) * Math.cos(n.y * 4.3 + seed * 2) + 0.14 * Math.sin(n.z * 8.7 + seed * 3) + 0.08 * Math.sin(n.x * 13 + n.y * 11 + seed);
      v.multiplyScalar(d); v.y *= sy; p.setXYZ(k, v.x, v.y, v.z);
    }
    g.computeVertexNormals(); return g;
  };
  const shade = (g, y0, y1, c0, c1) => { const p = g.attributes.position, c = new Float32Array(p.count * 3); for (let k = 0; k < p.count; k++) { const t = clamp((p.getY(k) - y0) / (y1 - y0), 0, 1), q = 0.45 + 0.55 * t, n = 0.9 + 0.2 * Math.sin(p.getX(k) * 7 + p.getZ(k) * 5); c[k * 3] = (c0[0] + (c1[0] - c0[0]) * t) * q * n; c[k * 3 + 1] = (c0[1] + (c1[1] - c0[1]) * t) * q * n; c[k * 3 + 2] = (c0[2] + (c1[2] - c0[2]) * t) * q * n; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
  const lg = new Geo(), lr = rng(77);
  lg.add(blob(1.5, 1, 0.9), [1, 1, 1], mat(0, 4.7, 0));
  for (let k = 0; k < 11; k++) {
    const a = lr() * 6.283, e = (lr() - 0.35) * 1.5, rad = 1.0 + lr() * 0.75, r = 0.62 + lr() * 0.5;
    lg.add(blob(r, k * 1.7 + 2, 0.85), [1, 1, 1], mat(Math.sin(a) * Math.cos(e) * rad, 4.7 + Math.sin(e) * rad * 1.15, Math.cos(a) * Math.cos(e) * rad, lr(), k, lr()));
  }
  const leafGeo = shade(lg.build(), 2.8, 6.8, hex('#33562a'), hex('#7d9a52'));
  const cg = new Geo();
  [[0, 3.6, 0, 1.0, 3.2], [0.15, 6.0, 0.1, 0.8, 3.0], [-0.1, 8.2, 0, 0.55, 2.6]].forEach((b, k) => cg.add(blob(b[3], k * 2.3 + 5, b[4], 8), [1, 1, 1], mat(b[0], b[1], b[2])));
  const cypGeo = shade(cg.build(), 0.6, 9.6, hex('#1f3f22'), hex('#3d6a34'));
  T.leaf.map.repeat.set(3, 2); T.leaf.normalMap.repeat.set(3, 2);
  const mLeaf = std({ map: T.leaf.map, normalMap: T.leaf.normalMap, vertexColors: true, roughness: 0.9 }); mLeaf.normalScale.set(1.6, 1.6);
  const l2 = new Geo();
  [[0, 3.9, 0, 1.9], [1.2, 3.3, 0.4, 1.35], [-1.1, 3.4, -0.5, 1.4], [0.1, 5.0, 0.2, 1.25], [0.2, 2.9, -1.0, 1.2]].forEach((b, k) => l2.add(blob(b[3], k * 2.1 + 3, 0.88, 7), [1, 1, 1], mat(b[0], b[1], b[2], 0, k, 0)));
  const leafLod = shade(l2.build(), 1.8, 6.2, hex('#33562a'), hex('#7d9a52'));
  const bushGeo = shade(blob(0.8, 4, 0.75, 7).translate(0, 0.45, 0), 0, 1.1, hex('#2f5226'), hex('#6f9048'));
  root.add(iLeaf.build(leafGeo, mLeaf, { cast: true })); root.add(iCyp.build(cypGeo, mLeaf, { cast: true }));
  root.add(iLeafL.build(leafLod, mLeaf, { cast: true })); root.add(iBush.build(bushGeo, mLeaf, { cast: true }));
  const tg = new THREE.CylinderGeometry(0.17, 0.27, 3.4, 7).translate(0, 1.7, 0);
  root.add(iTrunk.build(tg, std({ color: 0x5a4330, roughness: 1 }), { cast: true }));

  // props
  const mProp = std({ map: T.wood.map, vertexColors: true, roughness: 0.74 });
  const propGeos = PROPS.map((p) => p.make());
  const propMeshes = PROPS.map((p, k) => { const m = iProp[k].build(propGeos[k], mProp, { cast: true, extra: 2 }); root.add(m); return m; });

  // distant hills
  (function hills() {
    const seg = 120, rings = 14, pos = [], colr = [], idx = [];
    for (let j = 0; j <= rings; j++) for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2, t = j / rings, r = 640 + t * t * 2600;
      const x = Math.sin(a) * r, z = Math.cos(a) * r;
      const n = fbm(i / seg, t * 0.5, 6, 5, 1200), n2 = fbm(i / seg, t * 0.5, 14, 3, 1300);
      const ramp = Math.min(1, t * 3.2) * (1 - 0.55 * t);
      const y = -6 + ramp * (20 + n * 250 + n2 * 45) * (0.55 + 0.45 * Math.sin(a * 2 + 1));
      const south = Math.min(1, Math.max(0, (z + 260) / 320));
      pos.push(x, y * (1 - south) - 14 * south, z);
      const g = 0.8 + n2 * 0.4; colr.push(0.3 * g, 0.42 * g, 0.3 * g);
    }
    for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + 1, c = a + seg + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
    add(g, std({ vertexColors: true, roughness: 1 }), false, false);
  })();

  // chimney smoke
  const smokeMat = new THREE.SpriteMaterial({ map: T.dot, color: 0xd9d6d0, transparent: true, opacity: 0.2, depthWrite: false });
  const puffs = [];
  smoke.slice(0, 7).forEach((p, si) => { for (let k = 0; k < 6; k++) { const s = new THREE.Sprite(smokeMat.clone()); fx.add(s); puffs.push({ s, p, ph: k / 6 + si * 0.13 }); } });

  // birds
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.25, -0.75, 0.12, -0.1, 0, 0, -0.15, 0, 0, 0.25, 0, 0, -0.15, 0.75, 0.12, -0.1], 3)); bg.computeVertexNormals();
  const birds = new THREE.InstancedMesh(bg, new THREE.MeshBasicMaterial({ color: 0x23262b, side: THREE.DoubleSide }), 14); birds.frustumCulled = false; root.add(birds);
  const bd = []; for (let k = 0; k < 14; k++) bd.push({ r: rr(12, 34), h: rr(30, 46), sp: rr(0.18, 0.3) * (k % 2 ? 1 : -1), ph: R() * 6, cx: rr(-6, 6), cz: -40 + rr(-8, 20) });
  const dm = new THREE.Object3D();

  function update(t) {
    jetMesh.material.opacity = 0.5 + 0.08 * Math.sin(t * 7);
    for (const q of puffs) {
      const f = (t * 0.07 + q.ph) % 1;
      q.s.position.set(q.p.x + f * 5.5 + Math.sin(f * 9 + q.ph * 20) * 0.5, q.p.y + f * 9, q.p.z + f * 1.6);
      const sc = 0.9 + f * 5; q.s.scale.set(sc, sc, 1); q.s.material.opacity = 0.2 * Math.sin(Math.PI * Math.min(1, f * 1.15)) * (1 - f * 0.4);
    }
    for (let k = 0; k < bd.length; k++) {
      const b = bd[k], a = t * b.sp + b.ph;
      dm.position.set(b.cx + Math.sin(a) * b.r, b.h + Math.sin(a * 2.3) * 2, b.cz + Math.cos(a) * b.r);
      dm.rotation.set(0, a + (b.sp > 0 ? Math.PI / 2 : -Math.PI / 2), 0); const fl = 0.75 + 0.5 * Math.abs(Math.sin(t * 6 + k)); dm.scale.set(1.3, fl * 2.4, 1.3);
      dm.updateMatrix(); birds.setMatrixAt(k, dm.matrix);
    }
    birds.instanceMatrix.needsUpdate = true;
  }

  const walkable = (x, z, pad = 0.3) => x > PLAY.x0 && x < PLAY.x1 && z > PLAY.z0 && z < PLAY.z1 && !blocked(x, z, pad);
  return { root, far, update, walkable, decoys, propMeshes, propGeos, mProp, occluders: [walls, roofs, stone], rng: R };
}
