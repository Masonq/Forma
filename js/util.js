import * as THREE from 'three';

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export const mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _e1 = new THREE.Vector3(), _e2 = new THREE.Vector3();
const _nm = new THREE.Matrix3();

// Accumulates quads/triangles into one geometry (position, normal, uv, color).
export class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.m = null; this.uvS = 3; }
  setMatrix(m) { this.m = m; if (m) _nm.getNormalMatrix(m); return this; }
  _push(pt, nx, ny, nz, u, v, col) {
    _v.set(pt[0], pt[1], pt[2]);
    if (this.m) _v.applyMatrix4(this.m);
    this.p.push(_v.x, _v.y, _v.z);
    _n.set(nx, ny, nz);
    if (this.m) _n.applyMatrix3(_nm).normalize();
    this.n.push(_n.x, _n.y, _n.z);
    this.u.push(u, v);
    this.c.push(col[0], col[1], col[2]);
    return this.p.length / 3 - 1;
  }
  // a,b,c,d counter-clockwise seen from outside. col: one colour or four. uv: optional [[u,v]x4]
  quad(a, b, c, d, col, uv, uo = 0, vo = 0) {
    _e1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    _e2.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]);
    const l1 = _e1.length(), l2 = _e2.length();
    _n.crossVectors(_e1, _e2).normalize();
    const nx = _n.x, ny = _n.y, nz = _n.z;
    const s = this.uvS;
    const U = uv || [[uo, vo], [uo + l1 / s, vo], [uo + l1 / s, vo + l2 / s], [uo, vo + l2 / s]];
    const C = Array.isArray(col[0]) ? col : [col, col, col, col];
    const i0 = this._push(a, nx, ny, nz, U[0][0], U[0][1], C[0]);
    this._push(b, nx, ny, nz, U[1][0], U[1][1], C[1]);
    this._push(c, nx, ny, nz, U[2][0], U[2][1], C[2]);
    this._push(d, nx, ny, nz, U[3][0], U[3][1], C[3]);
    this.i.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3);
  }
  tri(a, b, c, col, uv) {
    _e1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    _e2.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
    const l1 = _e1.length();
    _n.crossVectors(_e1, _e2).normalize();
    const nx = _n.x, ny = _n.y, nz = _n.z, s = this.uvS;
    const h = _e2.length();
    const U = uv || [[0, 0], [l1 / s, 0], [l1 / s / 2, h / s]];
    const C = Array.isArray(col[0]) ? col : [col, col, col];
    const i0 = this._push(a, nx, ny, nz, U[0][0], U[0][1], C[0]);
    this._push(b, nx, ny, nz, U[1][0], U[1][1], C[1]);
    this._push(c, nx, ny, nz, U[2][0], U[2][1], C[2]);
    this.i.push(i0, i0 + 1, i0 + 2);
  }
  // axis-aligned box, centre (cx,cy,cz). colTop optional -> vertical gradient on the sides
  box(cx, cy, cz, sx, sy, sz, col, o = {}) {
    const x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2, z0 = cz - sz / 2, z1 = cz + sz / 2;
    const cb = o.colBottom || col, ct = col;
    const side = [cb, cb, ct, ct];
    const uo = o.uo || 0;
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], side, null, uo, y0 / this.uvS);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], side, null, uo + 0.37, y0 / this.uvS);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], side, null, uo + 0.61, y0 / this.uvS);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], side, null, uo + 0.83, y0 / this.uvS);
    if (!o.noTop) this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], o.colTop || ct);
    if (o.bottom) this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], cb);
  }
  // append an existing BufferGeometry (non-indexed or indexed) with a flat colour multiplier
  add(g, col = [1, 1, 1], mat = null) {
    const pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv, gc = g.attributes.color;
    const base = this.p.length / 3;
    const prev = this.m; let nm = null;
    const M = mat ? (prev ? prev.clone().multiply(mat) : mat) : prev;
    if (M) nm = new THREE.Matrix3().getNormalMatrix(M);
    for (let k = 0; k < pos.count; k++) {
      _v.fromBufferAttribute(pos, k); if (M) _v.applyMatrix4(M);
      this.p.push(_v.x, _v.y, _v.z);
      _n.fromBufferAttribute(nor, k); if (nm) _n.applyMatrix3(nm).normalize();
      this.n.push(_n.x, _n.y, _n.z);
      this.u.push(uv ? uv.getX(k) : 0, uv ? uv.getY(k) : 0);
      if (gc) this.c.push(gc.getX(k) * col[0], gc.getY(k) * col[1], gc.getZ(k) * col[2]);
      else this.c.push(col[0], col[1], col[2]);
    }
    if (g.index) for (let k = 0; k < g.index.count; k++) this.i.push(base + g.index.getX(k));
    else for (let k = 0; k < pos.count; k++) this.i.push(base + k);
    if (prev) _nm.getNormalMatrix(prev);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}

// Collects instance transforms + colours and turns them into an InstancedMesh.
export class Inst {
  constructor() { this.m = []; this.c = []; }
  add(mat, col) { this.m.push(mat.clone()); this.c.push(col || [1, 1, 1]); return this.m.length - 1; }
  build(geo, material, opt = {}) {
    const n = this.m.length + (opt.extra || 0);
    const mesh = new THREE.InstancedMesh(geo, material, Math.max(1, n));
    const col = new THREE.Color();
    for (let k = 0; k < this.m.length; k++) {
      mesh.setMatrixAt(k, this.m[k]);
      col.setRGB(this.c[k][0], this.c[k][1], this.c[k][2]);
      mesh.setColorAt(k, col);
    }
    mesh.count = this.m.length;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = !!opt.cast; mesh.receiveShadow = opt.receive !== false;
    mesh.frustumCulled = false;
    return mesh;
  }
}

export const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
