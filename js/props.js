import * as THREE from 'three';
import { Geo, hex, mul } from './util.js';

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
const mat = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

const WOOD = hex('#9a6a3c'), WOOD_D = hex('#5e3f24'), WOOD_L = hex('#b98a55'), IRON = hex('#1d1e21'), IRON_L = hex('#3a3c40');
const CLAY = hex('#b5583a'), SOIL = hex('#2b1f17'), LEAF = hex('#3f7a2c'), LEAF_D = hex('#2c5a22');

function barrel() {
  const g = new Geo();
  const prof = [[0.0, 0], [0.29, 0], [0.335, 0.14], [0.37, 0.36], [0.385, 0.52], [0.37, 0.68], [0.335, 0.9], [0.3, 1.02], [0.27, 1.02], [0.27, 0.97], [0, 0.97]];
  const lathe = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 20);
  lathe.computeVertexNormals();
  g.add(lathe, WOOD);
  for (const [y, r] of [[0.1, 0.325], [0.33, 0.372], [0.71, 0.372], [0.93, 0.325]]) {
    const t = new THREE.CylinderGeometry(r + 0.012, r + 0.012, 0.055, 20, 1, true);
    g.add(t, IRON_L, mat(0, y, 0));
  }
  return g.build();
}

function crate() {
  const g = new Geo(); g.uvS = 0.9;
  g.box(0, 0.36, 0, 0.78, 0.7, 0.78, WOOD_L, { colBottom: mul(WOOD_L, 0.8), bottom: false });
  const d = WOOD_D, s = 0.82, t = 0.08;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (s / 2 - t / 2), 0.37, sz * (s / 2 - t / 2), t, 0.74, t, d);
  for (const y of [0.05, 0.69]) {
    for (const sz of [-1, 1]) g.box(0, y, sz * (s / 2 - t / 2), s, t, t, d);
    for (const sx of [-1, 1]) g.box(sx * (s / 2 - t / 2), y, 0, t, t, s, d);
  }
  return g.build();
}

function pot() {
  const g = new Geo();
  const prof = [[0, 0], [0.17, 0], [0.2, 0.04], [0.27, 0.42], [0.31, 0.45], [0.31, 0.53], [0.26, 0.53], [0.25, 0.48], [0, 0.48]];
  const lathe = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 18);
  lathe.computeVertexNormals();
  g.add(lathe, CLAY);
  g.add(new THREE.CircleGeometry(0.25, 16).rotateX(-Math.PI / 2), SOIL, mat(0, 0.49, 0));
  const blobs = [[0, 0.72, 0, 0.24], [0.14, 0.66, 0.08, 0.18], [-0.13, 0.68, 0.1, 0.19], [0.05, 0.66, -0.15, 0.18], [-0.08, 0.86, -0.04, 0.16], [0.1, 0.88, 0.02, 0.14]];
  blobs.forEach((b, k) => g.add(new THREE.SphereGeometry(b[3], 8, 6), k % 2 ? LEAF : LEAF_D, mat(b[0], b[1], b[2], 0, k, 0, 1, 0.85, 1)));
  const fl = [hex('#d8352f'), hex('#f1c232'), hex('#e85a8f'), hex('#ffffff'), hex('#d8352f'), hex('#f1c232'), hex('#e85a8f')];
  const fp = [[0.2, 0.84, 0.1], [-0.2, 0.82, 0.12], [0.04, 0.98, -0.06], [-0.1, 1.0, 0.04], [0.14, 0.9, -0.16], [-0.16, 0.9, -0.12], [0.0, 0.92, 0.2]];
  fp.forEach((p, k) => g.add(new THREE.SphereGeometry(0.055, 6, 5), fl[k], mat(p[0], p[1], p[2])));
  return g.build();
}

function lantern() {
  const g = new Geo();
  g.add(new THREE.CylinderGeometry(0.1, 0.14, 0.3, 10), IRON, mat(0, 0.15, 0));
  g.add(new THREE.CylinderGeometry(0.065, 0.085, 0.5, 10), IRON, mat(0, 0.55, 0));
  g.add(new THREE.CylinderGeometry(0.045, 0.06, 2.2, 8), IRON, mat(0, 1.9, 0));
  g.add(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 10), IRON_L, mat(0, 0.82, 0));
  g.add(new THREE.CylinderGeometry(0.13, 0.05, 0.12, 8), IRON, mat(0, 3.04, 0));
  const glass = hex('#ffe9b0');
  g.add(new THREE.CylinderGeometry(0.17, 0.12, 0.42, 4, 1, true), glass, mat(0, 3.31, 0, 0, Math.PI / 4));
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2, r = 0.145;
    g.add(new THREE.BoxGeometry(0.025, 0.44, 0.025), IRON, mat(Math.cos(a) * r, 3.31, Math.sin(a) * r, 0, 0, 0));
  }
  g.add(new THREE.ConeGeometry(0.25, 0.2, 4), IRON, mat(0, 3.62, 0, 0, Math.PI / 4));
  g.add(new THREE.SphereGeometry(0.04, 6, 5), IRON_L, mat(0, 3.75, 0));
  return g.build();
}

function cart() {
  const g = new Geo(); g.uvS = 1.2;
  g.box(0, 0.66, 0, 1.5, 0.08, 0.84, WOOD);
  for (const sz of [-1, 1]) g.box(0, 0.86, sz * 0.4, 1.5, 0.32, 0.05, WOOD_L);
  g.box(-0.73, 0.86, 0, 0.05, 0.32, 0.84, WOOD_L);
  g.box(0.73, 0.82, 0, 0.05, 0.24, 0.84, WOOD_L);
  for (const sz of [-1, 1]) {
    const z = sz * 0.5;
    g.add(new THREE.TorusGeometry(0.42, 0.045, 6, 22), WOOD_D, mat(-0.15, 0.46, z));
    g.add(new THREE.TorusGeometry(0.455, 0.014, 4, 22), IRON_L, mat(-0.15, 0.46, z));
    g.add(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 8), WOOD_D, mat(-0.15, 0.46, z, Math.PI / 2));
    for (let k = 0; k < 4; k++) g.add(new THREE.BoxGeometry(0.8, 0.04, 0.03), WOOD, mat(-0.15, 0.46, z, 0, 0, k * Math.PI / 4));
    g.add(new THREE.BoxGeometry(1.5, 0.05, 0.05), WOOD_D, mat(1.2, 0.72, sz * 0.36, 0, 0, 0.14));
  }
  g.add(new THREE.CylinderGeometry(0.035, 0.035, 1.0, 6), IRON, mat(-0.15, 0.46, 0, Math.PI / 2));
  g.box(0.6, 0.31, 0, 0.06, 0.62, 0.06, WOOD_D);
  // load: sacks
  const sack = hex('#c9b189');
  g.add(new THREE.SphereGeometry(0.26, 8, 6), sack, mat(-0.35, 0.86, 0.05, 0, 0.3, 0, 1.15, 0.7, 1));
  g.add(new THREE.SphereGeometry(0.24, 8, 6), mul(sack, 0.9), mat(0.2, 0.84, -0.06, 0, 1.1, 0, 1.2, 0.65, 1));
  g.add(new THREE.SphereGeometry(0.22, 8, 6), mul(sack, 1.05), mat(-0.08, 1.02, 0.02, 0, 2, 0, 1.1, 0.6, 1));
  return g.build();
}

function bench() {
  const g = new Geo(); g.uvS = 0.8;
  const w = 1.7;
  for (let k = 0; k < 3; k++) g.box(0, 0.46, -0.14 + k * 0.14, w, 0.04, 0.12, WOOD);
  g.add(new THREE.BoxGeometry(w, 0.13, 0.035), WOOD, mat(0, 0.68, -0.25, -0.18));
  g.add(new THREE.BoxGeometry(w, 0.13, 0.035), WOOD_L, mat(0, 0.85, -0.285, -0.18));
  for (const sx of [-1, 1]) {
    const x = sx * (w / 2 - 0.16);
    g.box(x, 0.22, 0.16, 0.05, 0.44, 0.05, IRON);
    g.box(x, 0.22, -0.2, 0.05, 0.44, 0.05, IRON);
    g.box(x, 0.42, -0.02, 0.05, 0.04, 0.42, IRON);
    g.add(new THREE.BoxGeometry(0.05, 0.55, 0.045), IRON, mat(x, 0.7, -0.27, -0.18));
    g.box(x, 0.6, 0.02, 0.05, 0.04, 0.42, IRON_L);
    g.box(x, 0.52, 0.2, 0.05, 0.16, 0.04, IRON);
  }
  return g.build();
}

export const PROPS = [
  { id: 'barrel', name: 'Бочка', acc: 'бочку', make: barrel, h: 1.02, r: 0.42 },
  { id: 'crate', name: 'Ящик', acc: 'ящик', make: crate, h: 0.74, r: 0.5 },
  { id: 'pot', name: 'Горшок', acc: 'горшок с цветами', make: pot, h: 1.0, r: 0.34 },
  { id: 'lantern', name: 'Фонарь', acc: 'фонарь', make: lantern, h: 3.75, r: 0.25 },
  { id: 'cart', name: 'Тележка', acc: 'тележку', make: cart, h: 1.2, r: 1.2 },
  { id: 'bench', name: 'Скамейка', acc: 'скамейку', make: bench, h: 0.95, r: 0.9 },
];

export { mat };
