import * as THREE from 'three';

function hash(ix, iy, seed) {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
const wrap = (i, p) => ((i % p) + p) % p;
function vnoise(x, y, per, seed) {
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const fx = x - x0, fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = hash(wrap(x0, per), wrap(y0, per), seed), b = hash(wrap(x0 + 1, per), wrap(y0, per), seed);
  const c = hash(wrap(x0, per), wrap(y0 + 1, per), seed), d = hash(wrap(x0 + 1, per), wrap(y0 + 1, per), seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
// tileable fractal noise, x,y in [0,1)
export function fbm(x, y, per, oct, seed) {
  let s = 0, a = 0.5, f = per, t = 0;
  for (let o = 0; o < oct; o++) { s += a * vnoise(x * f, y * f, f, seed + o * 17); t += a; a *= 0.5; f *= 2; }
  return s / t;
}

function finish(size, col, height, strength, aniso, rough) {
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = size; return c; };
  const c1 = mk(), x1 = c1.getContext('2d'), d1 = x1.createImageData(size, size);
  const c2 = mk(), x2 = c2.getContext('2d'), d2 = x2.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    d1.data[i * 4] = Math.max(0, Math.min(255, col[i * 3] * 255));
    d1.data[i * 4 + 1] = Math.max(0, Math.min(255, col[i * 3 + 1] * 255));
    d1.data[i * 4 + 2] = Math.max(0, Math.min(255, col[i * 3 + 2] * 255));
    d1.data[i * 4 + 3] = 255;
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const l = height[y * size + wrap(x - 1, size)], r = height[y * size + wrap(x + 1, size)];
    const u = height[wrap(y - 1, size) * size + x], d = height[wrap(y + 1, size) * size + x];
    let nx = (l - r) * strength, ny = (d - u) * strength, nz = 1;
    const k = 1 / Math.hypot(nx, ny, nz); nx *= k; ny *= k; nz *= k;
    const i = (y * size + x) * 4;
    d2.data[i] = (nx * 0.5 + 0.5) * 255; d2.data[i + 1] = (ny * 0.5 + 0.5) * 255; d2.data[i + 2] = (nz * 0.5 + 0.5) * 255; d2.data[i + 3] = 255;
  }
  x1.putImageData(d1, 0, 0); x2.putImageData(d2, 0, 0);
  const map = new THREE.CanvasTexture(c1), normalMap = new THREE.CanvasTexture(c2);
  map.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, normalMap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; }
  const out = { map, normalMap };
  if (rough) {
    const c3 = mk(), x3 = c3.getContext('2d'), d3 = x3.createImageData(size, size);
    for (let i = 0; i < size * size; i++) { const v = Math.max(0, Math.min(255, rough[i] * 255)); d3.data[i * 4] = 0; d3.data[i * 4 + 1] = v; d3.data[i * 4 + 2] = 0; d3.data[i * 4 + 3] = 255; }
    x3.putImageData(d3, 0, 0);
    const rm = new THREE.CanvasTexture(c3); rm.wrapS = rm.wrapT = THREE.RepeatWrapping; rm.anisotropy = aniso; out.roughnessMap = rm;
  }
  return out;
}

export function makePlaster(size, aniso) {
  const col = new Float32Array(size * size * 3), h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = y * size + x;
    const stain = fbm(u, v, 3, 4, 11);
    const streak = fbm(u, v * 0.18, 14, 3, 23);
    const grain = fbm(u, v, 48, 3, 5);
    const patch = fbm(u, v, 5, 3, 91);
    let l = 0.86 + (stain - 0.5) * 0.24 + (streak - 0.5) * 0.12 + (grain - 0.5) * 0.10;
    if (patch > 0.68) l *= 0.93;            // repaired / darker patches
    col[i * 3] = l; col[i * 3 + 1] = l * 0.985; col[i * 3 + 2] = l * 0.96;
    h[i] = grain * 0.6 + stain * 0.4 + (patch > 0.68 ? -0.08 : 0);
  }
  return finish(size, col, h, 2.2, aniso);
}

// Neutral clay tiles; colour comes from vertex colours. v runs from eave (0) to ridge (1).
export function makeRoof(size, aniso) {
  const col = new Float32Array(size * size * 3), h = new Float32Array(size * size);
  const cols = 8, rows = 12;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const v = 1 - y / size, i = y * size + x;
    const row = Math.floor(v * rows), t = v * rows - row;
    let uu = x / size * cols + (row % 2) * 0.5;
    const cx = Math.floor(uu), tu = uu - cx;
    const r = hash(wrap(cx, cols), row, 7), r2 = hash(wrap(cx, cols), row, 31);
    const barrel = Math.pow(Math.sin(Math.PI * tu), 0.55);
    let hh = barrel * (1 - 0.55 * t);
    const gap = tu < 0.05 || tu > 0.95;
    let l = 0.84 + r * 0.13;
    if (r2 > 0.92) l *= 0.82;                      // old dark tile
    if (r2 < 0.06) l *= 1.1;                       // new bright tile
    l *= 0.84 + 0.16 * barrel;
    if (t > 0.9) l *= 0.74;                        // shadow under the next course
    if (gap) { l *= 0.72; hh *= 0.4; }
    const moss = fbm(x / size, y / size, 4, 4, 77);
    const dirt = (0.9 + (fbm(x / size, y / size, 24, 3, 3) - 0.5) * 0.25) * (0.84 + 0.32 * fbm(x / size, y / size * 0.16, 12, 3, 19));
    l *= dirt;
    let rr = l, gg = l * 0.97, bb = l * 0.94;
    if (moss > 0.66) { const k = Math.min(1, (moss - 0.66) * 5); rr *= 1 - 0.2 * k; gg *= 1 - 0.08 * k; bb *= 1 - 0.2 * k; }
    col[i * 3] = rr; col[i * 3 + 1] = gg; col[i * 3 + 2] = bb;
    h[i] = hh;
  }
  return finish(size, col, h, 2.4, aniso);
}

function voronoi(size, cells, seed, jitter, fn) {
  const px = new Float32Array(cells * cells), py = new Float32Array(cells * cells);
  for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
    px[j * cells + i] = (i + 0.5 + (hash(i, j, seed) - 0.5) * jitter) / cells;
    py[j * cells + i] = (j + 0.5 + (hash(i, j, seed + 9) - 0.5) * jitter) / cells;
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, ci = Math.floor(u * cells), cj = Math.floor(v * cells);
    let d1 = 9, d2 = 9, id = 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
      const ii = wrap(ci + a, cells), jj = wrap(cj + b, cells), k = jj * cells + ii;
      let dx = px[k] - u, dy = py[k] - v;
      if (dx > 0.5) dx -= 1; else if (dx < -0.5) dx += 1;
      if (dy > 0.5) dy -= 1; else if (dy < -0.5) dy += 1;
      const d = Math.hypot(dx, dy);
      if (d < d1) { d2 = d1; d1 = d; id = k; } else if (d < d2) d2 = d;
    }
    fn(x, y, (d2 - d1) * cells, id, d1 * cells);
  }
}

export function makeCobble(size, aniso) {
  const col = new Float32Array(size * size * 3), h = new Float32Array(size * size), ro = new Float32Array(size * size);
  const cells = 13;
  voronoi(size, cells, 41, 0.72, (x, y, edge, id, d1) => {
    const i = y * size + x;
    const k = Math.min(1, Math.max(0, edge / 0.16)); const s = k * k * (3 - 2 * k);
    const r = hash(id, 3, 5), r2 = hash(id, 8, 2);
    const grain = fbm(x / size, y / size, 40, 3, 13);
    const dome = 1 - Math.min(1, d1 * 1.1) * 0.35;
    let l = (0.36 + r * 0.26) * (0.85 + grain * 0.3) * (0.8 + 0.2 * dome);
    const warm = 0.94 + r2 * 0.12;
    const mort = 0.16 + grain * 0.06;
    const big = 0.88 + (fbm(x / size, y / size, 3, 3, 201) - 0.5) * 0.3;
    col[i * 3] = (mort + (l * warm - mort) * s) * big;
    col[i * 3 + 1] = (mort + (l - mort) * s) * big;
    col[i * 3 + 2] = (mort * 0.95 + (l * (2 - warm) * 0.96 - mort * 0.95) * s) * big;
    h[i] = s * dome + grain * 0.08;
    ro[i] = 0.95 - s * (0.2 + r * 0.25);
  });
  return finish(size, col, h, 3.0, aniso, ro);
}

function bricks(size, cols, rows, seed, joint, fn) {
  const col = new Float32Array(size * size * 3), h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const v = y / size * rows, row = Math.floor(v), tv = v - row;
    const uu = x / size * cols + (row % 2) * 0.5, cx = Math.floor(uu), tu = uu - cx;
    const e = Math.min(tu, 1 - tu) * (rows / cols) * 2.2, e2 = Math.min(tv, 1 - tv);
    const edge = Math.min(e, e2);
    const k = Math.min(1, Math.max(0, edge / joint)); const s = k * k * (3 - 2 * k);
    const id = wrap(cx, cols) + row * 37;
    const i = y * size + x;
    const c = fn(x / size, y / size, hash(id, seed, 1), hash(id, seed, 2), s);
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    h[i] = s * (0.85 + hash(id, seed, 3) * 0.15) + fbm(x / size, y / size, 32, 2, seed) * 0.1;
  }
  return { col, h };
}

export function makeSlabs(size, aniso) {
  const { col, h } = bricks(size, 5, 8, 4, 0.07, (u, v, r, r2, s) => {
    const g = fbm(u, v, 36, 3, 61), big = fbm(u, v, 3, 3, 62);
    const l = (0.6 + r * 0.1) * (0.9 + g * 0.2) * (0.9 + big * 0.2);
    const m = 0.4;
    const L = m + (l - m) * s;
    return [L * (1.03 + r2 * 0.05), L, L * (0.93 - r2 * 0.05)];
  });
  return finish(size, col, h, 2.2, aniso);
}

export function makeStone(size, aniso) {
  const { col, h } = bricks(size, 4, 8, 9, 0.06, (u, v, r, r2, s) => {
    const g = fbm(u, v, 30, 3, 81), st = fbm(u, v * 0.3, 8, 3, 82);
    const l = (0.72 + r * 0.2) * (0.88 + g * 0.24) * (0.9 + st * 0.2);
    const m = 0.4;
    const L = m + (l - m) * s;
    return [L, L * (0.97 + r2 * 0.02), L * (0.9 + r2 * 0.05)];
  });
  return finish(size, col, h, 2.4, aniso);
}

export function makeWood(size, aniso) {
  const col = new Float32Array(size * size * 3), h = new Float32Array(size * size);
  const planks = 6;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size * planks, p = Math.floor(u), tu = u - p, i = y * size + x;
    const r = hash(p, 2, 77);
    const grain = fbm(x / size * 1.0 + r, y / size * 0.12, 40, 4, 55 + p);
    const gap = Math.min(tu, 1 - tu) < 0.035;
    let l = (0.74 + r * 0.22) * (0.8 + grain * 0.4);
    if (gap) l *= 0.35;
    col[i * 3] = l; col[i * 3 + 1] = l; col[i * 3 + 2] = l;
    h[i] = gap ? 0 : 0.7 + grain * 0.3;
  }
  return finish(size, col, h, 2.0, aniso);
}

export function makeGrass(size, aniso) {
  const col = new Float32Array(size * size * 3), h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = y * size + x;
    const a = fbm(u, v, 4, 4, 301), b = fbm(u, v, 60, 3, 302), d = fbm(u, v, 9, 3, 303);
    const dirt = Math.min(1, Math.max(0, (d - 0.6) * 5));
    const gr = [0.2 + a * 0.12, 0.27 + a * 0.13 + b * 0.07, 0.1 + a * 0.05];
    const dr = [0.42 + b * 0.1, 0.36 + b * 0.08, 0.26 + b * 0.06];
    col[i * 3] = gr[0] + (dr[0] - gr[0]) * dirt; col[i * 3 + 1] = gr[1] + (dr[1] - gr[1]) * dirt; col[i * 3 + 2] = gr[2] + (dr[2] - gr[2]) * dirt;
    h[i] = b;
  }
  return finish(size, col, h, 1.6, aniso);
}

export function makeWaterNormal(size, aniso) {
  const col = new Float32Array(size * size * 3), h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x; h[i] = fbm(x / size, y / size, 6, 5, 501) * 0.7 + fbm(x / size * 1, y / size, 22, 3, 502) * 0.3;
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = h[i];
  }
  return finish(size, col, h, 2.6, aniso).normalMap;
}

export function makeClouds(size) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d'), d = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = (y * size + x) * 4;
    const n = fbm(u, v, 4, 6, 701), w = fbm(u, v, 2, 2, 702);
    let a = (n - 0.58 - (0.5 - w) * 0.3) * 5.0; a = Math.max(0, Math.min(1, a));
    const edge = Math.min(1, Math.min(Math.min(u, 1 - u), Math.min(v, 1 - v)) * 6);
    const sh = 0.86 + fbm(u, v, 10, 3, 703) * 0.2;
    d.data[i] = 255 * sh; d.data[i + 1] = 252 * sh; d.data[i + 2] = 246 * sh; d.data[i + 3] = 255 * a * a * edge * 0.9;
  }
  ctx.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeSoftDot(size = 64) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d'), g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeLeaf(size, aniso) {
  const col = new Float32Array(size * size * 3), h = new Float32Array(size * size);
  voronoi(size, 22, 311, 0.95, (x, y, edge, id, d1) => {
    const i = y * size + x, r = hash(id, 5, 9), n = fbm(x / size, y / size, 9, 3, 77);
    const k = Math.min(1, edge / 0.3), l = (0.55 + r * 0.55) * (0.55 + 0.45 * k) * (0.8 + n * 0.4);
    col[i * 3] = l * (0.95 + r * 0.1); col[i * 3 + 1] = l; col[i * 3 + 2] = l * 0.9;
    h[i] = k * (0.5 + r * 0.5);
  });
  return finish(size, col, h, 3.2, aniso);
}

export function makeNoiseTex(size) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d'), d = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4, n = fbm(x / size, y / size, 4, 6, 701) * 255;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = n; d.data[i + 3] = 255;
  }
  ctx.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
