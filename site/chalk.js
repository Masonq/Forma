/* Мел: каждая линия это россыпь крошек, которая ложится на холст по ходу движения руки. */
(() => {
  const WHITE = [241, 239, 230], YELLOW = [251, 211, 74], HATCH = [241, 239, 230], TAU = Math.PI * 2;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const line = (a, b) => [a, b];
  const arc = (cx, cy, rx, ry = rx, a0 = 0, a1 = TAU, n = 90) => Array.from({ length: n + 1 }, (_, i) => { const t = a0 + (a1 - a0) * i / n; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; });

  /* ---- фигуры: координаты в долях квадрата [-1..1] ---- */
  function sphere() {
    const S = [], R = .74, phi = (1 + Math.sqrt(5)) / 2, k = Math.hypot(1, phi);
    let V = [];
    for (const a of [-1, 1]) for (const b of [-phi, phi]) V.push([0, a, b], [a, b, 0], [b, 0, a]);
    V = V.map(v => v.map(c => c / k));
    const E = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.hypot(...V[i].map((c, q) => c - V[j][q])) < 1.06) E.push([i, j]);
    // смотрим почти вдоль оси третьего порядка: контур близок к шестиугольнику
    const rot = (v, ax, t) => { const [x, y, z] = v, c = Math.cos(t), s = Math.sin(t); return ax === 0 ? [x, y * c - z * s, y * s + z * c] : ax === 1 ? [x * c + z * s, y, -x * s + z * c] : [x * c - y * s, x * s + y * c, z]; };
    const n = [1, 1, 1].map(c => c / Math.sqrt(3));
    V = V.map(v => rot(v, 1, -Math.PI / 4)).map(v => rot(v, 0, Math.asin(n[1])));
    const ring = V.filter(v => Math.abs(v[2]) < .4)[0], turn = Math.PI / 2 - Math.atan2(ring[1], ring[0]);
    V = V.map(v => rot(v, 2, turn)).map(v => rot(v, 0, .12)).map(v => rot(v, 1, -.1));
    const P = V.map(v => [v[0] * R, -v[1] * R]);
    // грань видна, если смотрит на нас; ребро видно, если видна хотя бы одна его грань
    sphere.V = V; sphere.E = E; sphere.R = R;
    const has = (i, j) => E.some(e => e[0] === Math.min(i, j) && e[1] === Math.max(i, j));
    const vis = ([i, j]) => { for (let m = 0; m < 12; m++) if (m !== i && m !== j && has(i, m) && has(j, m) && V[i][2] + V[j][2] + V[m][2] > 0) return true; return false; };
    S.push({ p: line([-.98, 0], [.98, 0]), w: .5, a: .5, dash: 1, v: 2.4 }, { p: line([0, -.98], [0, .98]), w: .5, a: .5, dash: 1, v: 2.4 });
    S.push({ p: arc(0, 0, R, R, -2, TAU - 1.9, 160), w: 1, a: .9, v: 1.5 });
    S.push({ shade: R, v: 1 });
    const front = E.filter(vis), back = E.filter(e => !vis(e));
    back.forEach(([i, j]) => S.push({ p: line(P[i], P[j]), w: .45, a: .38, dash: 1, v: 2.6, live: 1 }));
    front.forEach(([i, j]) => S.push({ p: line(P[i], P[j]), w: 1, a: 1, v: 1.25, live: 1 }));
    P.forEach((p, i) => { if (V[i][2] > -.25) S.push({ dot: p, a: 1, live: 1 }); });
    let best = 0, sc = -9; V.forEach((v, i) => { const q = -v[0] + v[1] * .6 + (Math.abs(v[2]) < .5 ? .5 : 0); if (q > sc) { sc = q; best = i; } });
    const o = P[best];
    S.push({ p: line(o, [-o[0], -o[1]]), w: 1.35, a: 1, c: YELLOW, v: 1, live: 1 });
    sphere.diag = best;
    S.push({ dot: [0, 0], a: 1 });
    S.push({ p: arc(-.055, .085, .024, .034, 0, TAU, 20), w: .6, a: .8, v: 1 });
    const t = -.82, e = [Math.cos(t) * R, Math.sin(t) * R];
    S.push({ p: line([0, 0], [e[0] * 1.24, e[1] * 1.24]), w: .5, a: .5, dash: 1, v: 2 });
    const r = [e[0] * 1.13 + .05, e[1] * 1.13 - .02];
    S.push({ p: [[r[0], r[1] + .08], [r[0] + .012, r[1]], [r[0] + .045, r[1] + .006], [r[0] + .05, r[1] + .03], [r[0] + .008, r[1] + .042], [r[0] + .055, r[1] + .082]], w: .6, a: .8, v: 1 });
    S.push({ p: line([-.72, R + .06], [.5, R + .06]), w: .5, a: .45, dash: 1, v: 2.4 }, { p: [[0, R + .005], [.055, R + .005], [.055, R + .06]], w: .5, a: .6, v: 1 });
    return S;
  }
  function lattice() {
    const S = [], iso = (x, y, z) => [(x - y) * .76, (x + y) * .44 - z * .9], c = [-.5, 0, .5], q = [];
    const seg = (a, b, front) => q.push({ p: line(iso(...a), iso(...b)), w: front ? .8 : .5, a: front ? .9 : .4, dash: front ? 0 : 1, v: 1.6, live: 1 });
    for (const u of c) for (const v of c) { seg([u, v, -.5], [u, v, .5], u === .5 || v === .5); seg([u, -.5, v], [u, .5, v], u === .5 || v === .5); seg([-.5, u, v], [.5, u, v], u === .5 || v === .5); }
    q.sort((a, b) => a.a - b.a); S.push(...q);
    for (const x of c) for (const y of c) for (const z of c) if (x === .5 || y === .5 || z === .5) { const p = iso(x, y, z); S.push({ p: arc(p[0], p[1], .035, .035, 0, TAU, 14), w: .7, a: .95, v: 1.4, live: 1, c: x === .5 && y === .5 && z === .5 ? YELLOW : WHITE }); }
    return S;
  }
  function tesla() {
    const S = [], x = -.3, L = (p, o = {}) => S.push({ p, w: .8, a: .9, v: 1.5, ...o });
    L(arc(x, .8, .46, .1, 0, TAU, 50)); L([[x - .46, .8], [x - .46, .88]]); L([[x + .46, .8], [x + .46, .88]]); L(arc(x, .88, .46, .1, 0, Math.PI, 30));
    for (let i = 0; i < 11; i++) L(arc(x, .68 - i * .078, .2, .05, -.25, Math.PI + .25, 24), { w: .75, v: 1.8 });
    L([[x - .2, .7], [x - .2, -.12]], { w: .5, a: .5 }); L([[x + .2, .7], [x + .2, -.12]], { w: .5, a: .5 }); L(arc(x, -.14, .2, .05, 0, TAU, 30)); L([[x, -.16], [x, -.28]]);
    L(arc(x, -.46, .2, .18, 0, TAU, 50), { w: 1 });
    const r = rng(9);
    for (const [a, l] of [[-2.75, .42], [-2.1, .4], [-1.45, .36], [-.85, .46], [-.25, .5]]) { const p = []; for (let i = 0; i <= 7; i++) { const d = .22 + l * i / 7, j = i && i < 7 ? (r() - .5) * .13 : 0; p.push([x + Math.cos(a) * d - Math.sin(a) * j, -.46 + Math.sin(a) * d * .95 + Math.cos(a) * j]); } L(p, { c: YELLOW, w: .7, v: .9, live: 1 }); }
    const ax = .55, ay = .22, ell = t => arc(0, 0, .36, .13, 0, TAU, 60).map(([u, v]) => [ax + u * Math.cos(t) - v * Math.sin(t), ay + u * Math.sin(t) + v * Math.cos(t)]);
    [Math.PI / 2, Math.PI / 6, -Math.PI / 6].forEach(t => L(ell(t), { w: .7 })); S.push({ dot: [ax, ay], a: 1, r: 2.2 });
    return S;
  }
  const svgPaths = ds => ds.map(d => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const l = e.getTotalLength(), n = Math.max(2, Math.ceil(l * 2)); return Array.from({ length: n + 1 }, (_, i) => { const p = e.getPointAtLength(l * i / n); return [(p.x - 12) / 12, (p.y - 12) / 12]; }); });
  const icon = (ds, c) => svgPaths(ds).map(p => ({ p, w: .75, a: 1, v: .7, c }));
  const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  function frame(w, h) {
    // холст на 14% шире рамки с каждой стороны
    const X = 1 / 1.28, Y = X, S = [], L = (p, o) => S.push({ p, w: .9, a: .85, v: 1.6, raw: 1, ...o }), o = .05, d = { dash: 1, w: .5, a: .4, v: 2.4 };
    L(line([-1, -Y * .72], [1, -Y * .72]), d); L(line([X, -1], [X, 1]), d); L(arc(X * .62, -Y * .55, .62, .62 * w / h, -2.6, 1.2, 60), d);
    L(line([-X - o, -Y], [X + o, -Y])); L(line([X, -Y - o], [X, Y + o])); L(line([X + o, Y], [-X - o, Y])); L(line([-X, Y + o], [-X, -Y - o]));
    const i = .09, n = .16; for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const a = sx * (X - i), b = sy * (Y - i * w / h); L([[a - sx * n, b], [a, b], [a, b - sy * n * w / h]], { w: .6, a: .7 }); }
    return S;
  }
  const rule = () => [0, 1, 2].map(i => ({ p: line([-1 + i * .02, (i - 1) * .12], [1 - i * .26, (i - 1) * .2]), w: 1.5 - i * .3, a: .34, v: 3, raw: 1 }));
  const FIG = {
    sphere, lattice, tesla, frame, rule,
    'i-think': () => icon(['M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5', 'M9 18h6', 'M10 22h4']),
    'i-reason': () => icon([circ(18, 5, 3), 'M15.41 6.51L8.59 10.49', circ(6, 12, 3), 'M8.59 13.51L15.42 17.49', circ(18, 19, 3)]),
    'i-solve': () => icon(['M3 21l8.02-14.26', circ(12, 5, 2), 'M12.99 6.74l1.93 3.44', 'M21 21l-2.16-3.84', 'M19.136 12a10 10 0 0 1-14.271 0'], YELLOW)
  };

  /* ---- раскладываем линии в крошки ---- */
  function grind(name, w, h, dpr, calm) {
    let rnd = rng(1), n0 = 0; const half = Math.min(w, h) / 2 * (/^i-/.test(name) ? .9 : 1), out = [];
    const big = name === 'sphere', base = (big ? Math.max(1.02, w / dpr / 400) : /^i-/.test(name) ? 1.35 : 1.35) * dpr, px = dpr;
    let time = 0;
    for (const s of FIG[name](w, h)) {
      rnd = rng(name.length * 977 + 5 + n0++ * 131); if (calm && s.live) continue;
      const map = s.raw ? ([x, y]) => [w / 2 + x * w / 2, h / 2 + y * h / 2] : ([x, y]) => [w / 2 + x * half, h / 2 + y * half];
      const col = s.c || WHITE;
      if (s.dot) { const [x, y] = map(s.dot), r = base * (s.r || 1.35); for (let i = 0; i < 40 * (s.r || 1); i++) { const a = rnd() * TAU, d = Math.sqrt(rnd()) * r; out.push(time + i * .2, x + Math.cos(a) * d, y + Math.sin(a) * d, px * (.6 + rnd() * .6), .9, col); } time += 10; continue; }
      if (s.shade) {
        // штриховка внутри сферы, гуще к краю
        const R = s.shade * half, n = Math.round(R / dpr * 17);
        for (let i = 0; i < n; i++) {
          const a = rnd() * TAU, lit = .35 + .65 * Math.max(0, Math.cos(a - 2.6) * .5 + .5), d = 1 - Math.pow(rnd(), 2.1) * .36;
          if (rnd() > lit) continue;
          const x = w / 2 + Math.cos(a) * R * d, y = h / 2 + Math.sin(a) * R * d, g = a + Math.PI / 2 + .35, l = (3 + rnd() * 11) * dpr, al = .07 + .34 * Math.pow((d - .64) / .36, 1.6);
          for (let t = 0; t < l; t += 1.5 * dpr) out.push(time * .2 + i / n * 1500, x + Math.cos(g) * t, y + Math.sin(g) * t, px * (.5 + rnd() * .6), al * (.4 + rnd() * .9), HATCH);
        }
        continue;
      }
      const P = s.p.map(map), W = base * s.w; let run = 0, press = .8;
      const jx = (rnd() - .5) * px, jy = (rnd() - .5) * px, dl = 7 * dpr, gap = 5.5 * dpr;
      for (let i = 1; i < P.length; i++) {
        const [x0, y0] = P[i - 1], [x1, y1] = P[i], len = Math.hypot(x1 - x0, y1 - y0) || 1e-6, nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
        for (let t = 0; t < len; t += .8 * dpr) {
          run += .8 * dpr; time += .8 / s.v;
          if (s.dash && run % (dl + gap) > dl) continue;
          press += (.55 + rnd() * .6 - press) * .12;
          const k = t / len, n = Math.max(1, Math.round(W / dpr * 1.7));
          for (let q = 0; q < n; q++) { if (rnd() > press + .12) continue; const o = (rnd() + rnd() - 1) * W * .9; out.push(time, x0 + (x1 - x0) * k + nx * o + jx, y0 + (y1 - y0) * k + ny * o + jy, px * (.55 + rnd() * .7), s.a * (.45 + rnd() * .6), col); }
          if (rnd() < .05) { const o = (rnd() - .5) * W * 7; out.push(time, x0 + (x1 - x0) * k + nx * o, y0 + (y1 - y0) * k + ny * o, px * .6, .22 * s.a, col); }
        }
      }
      time += 6;
    }
    const N = out.length / 6, idx = Array.from({ length: N }, (_, i) => i).sort((a, b) => out[a * 6] - out[b * 6]);
    return { base, idx, out, N, end: N ? out[idx[N - 1] * 6] : 0 };
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MS = { sphere: 3900, lattice: 2400, tesla: 2600, frame: 1500, rule: 900 };
  const live = new Set();
  /* полоска с готовой меловой линией: из неё вырезаем рёбра нужной длины, это дёшево на каждом кадре */
  function strip(len, W, a, col, dpr, dash) {
    const c = document.createElement('canvas'), h = Math.ceil(W * 8); c.width = Math.ceil(len); c.height = h; const g = c.getContext('2d'), r = rng(len | 0 + W * 99); let press = .85;
    for (let x = 0; x < len; x += .8 * dpr) { if (dash && x % (12.5 * dpr) > 7 * dpr) continue; press += (.6 + r() * .55 - press) * .12; for (let q = 0; q < Math.max(1, Math.round(W / dpr * 1.7)); q++) { if (r() > press + .12) continue; const s = dpr * (.55 + r() * .7); g.fillStyle = `rgba(${col},${(a * (.45 + r() * .6)).toFixed(2)})`; g.fillRect(x, h / 2 + (r() + r() - 1) * W * .9, s, s); } }
    return c;
  }
  const edge = (c, s, x0, y0, x1, y1, off = 0) => { const l = Math.min(Math.hypot(x1 - x0, y1 - y0), s.width); if (l < 1) return; const k = (x1 - x0) / Math.hypot(x1 - x0, y1 - y0), m = (y1 - y0) / Math.hypot(x1 - x0, y1 - y0), o = Math.min(off, s.width - l); c.setTransform(k, m, -m, k, x0, y0); c.drawImage(s, o, 0, l, s.height, 0, -s.height / 2, l, s.height); };
  const dot = (c, x, y, r, col) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgb(${col})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  const LIVE = {
    sphere(b) {
      const { V, E, R, diag } = sphere, w = b.el.width, h = b.el.height, K = Math.min(w, h) / 2 * R, B = b.data.base, d = b.dpr;
      const F = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) { const q = (a, z) => E.some(e => e[0] === a && e[1] === z); if (q(i, j) && q(j, k) && q(i, k)) F.push([i, j, k]); }
      const fr = strip(K * 2.6, B, 1, WHITE, d), bk = strip(K * 2.6, B * .45, .38, WHITE, d, 1), ye = strip(K * 2.1, B * 1.35, 1, YELLOW, d);
      b.a = b.a || 0; b.v = b.v || 0; b.push = b.push || 0;
      return (c, now, dt) => {
        if (!b.held) { b.v += (.26 - b.v) * Math.min(1, dt * .9); b.a += b.v * dt; }
        const s = Math.sin(b.a), q = Math.cos(b.a), P = V.map(([x, y, z]) => [w / 2 + (x * q + z * s) * K, h / 2 - y * K, -x * s + z * q]), on = new Set();
        F.forEach(f => { if (P[f[0]][2] + P[f[1]][2] + P[f[2]][2] > 0) [[0, 1], [1, 2], [0, 2]].forEach(([m, n]) => on.add(f[m] * 12 + f[n])); });
        E.forEach(([i, j], n) => { if (!on.has(i * 12 + j)) edge(c, bk, P[i][0], P[i][1], P[j][0], P[j][1], n * 9); });
        edge(c, ye, P[diag][0], P[diag][1], w - P[diag][0], h - P[diag][1]);
        E.forEach(([i, j], n) => { if (on.has(i * 12 + j)) edge(c, fr, P[i][0], P[i][1], P[j][0], P[j][1], n * 11); });
        P.forEach(p => { if (p[2] > -.25) dot(c, p[0], p[1], B * 1.25, WHITE); });
      };
    },
    lattice(b) {
      const w = b.el.width, h = b.el.height, K = Math.min(w, h) / 2, B = b.data.base, d = b.dpr, u = [-.5, 0, .5], S = [], N = [];
      for (const p of u) for (const q of u) { S.push([[p, q, -.5], [p, q, .5]], [[p, -.5, q], [p, .5, q]], [[-.5, p, q], [.5, p, q]]); for (const r of u) N.push([p, q, r]); }
      const fr = strip(K * 2.4, B * .8, .9, WHITE, d), bk = strip(K * 2.4, B * .5, .4, WHITE, d, 1); let a = 0, v = 0;
      return (c, now, dt) => {
        v += (.3 - v) * Math.min(1, dt); a += v * dt; const s = Math.sin(a), q = Math.cos(a);
        const M = ([x, y, z]) => { const X = x * q - y * s, Y = x * s + y * q; return [w / 2 + (X - Y) * .76 * K, h / 2 + ((X + Y) * .44 - z * .9 + .02) * K]; };
        const sx = q + s > 0 ? .5 : -.5, sy = q - s > 0 ? .5 : -.5, vis = (...p) => p.every(t => t[2] === .5) || p.every(t => t[0] === sx) || p.every(t => t[1] === sy);
        for (const f of [0, 1]) S.forEach(([m, n], i) => { if (+vis(m, n) === f) { const x = M(m), y = M(n); edge(c, f ? fr : bk, x[0], x[1], y[0], y[1], i * 7); } });
        N.forEach(p => { if (!vis(p)) return; const [x, y] = M(p), g = p[0] === .5 && p[1] === .5 && p[2] === .5; dot(c, x, y, K * .036, g ? YELLOW : WHITE); dot(c, x, y, K * .036 - B * .8, g ? [90, 78, 30] : [12, 30, 24]); });
      };
    },
    tesla(b) {
      const w = b.el.width, h = b.el.height, K = Math.min(w, h) / 2, B = b.data.base, ye = strip(K, B * .75, 1, YELLOW, b.dpr), X = -.3, A = [-2.75, -2.1, -1.45, -.85, -.25]; let next = 0, Z = [];
      return (c, now) => {
        if (now > next) { next = now + 70 + Math.random() * 90; Z = A.filter(() => Math.random() < .78).map(a => { a += (Math.random() - .5) * .35; const l = .26 + Math.random() * .3, p = []; for (let i = 0; i <= 7; i++) { const d = .22 + l * i / 7, j = i && i < 7 ? (Math.random() - .5) * .15 : 0; p.push([w / 2 + (X + Math.cos(a) * d - Math.sin(a) * j) * K, h / 2 + (-.46 + Math.sin(a) * d * .95 + Math.cos(a) * j) * K]); } return p; }); }
        Z.forEach(p => { for (let i = 1; i < p.length; i++) edge(c, ye, p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], i * 13); });
        [Math.PI / 2, Math.PI / 6, -Math.PI / 6].forEach((t, i) => { const q = now / 620 + i * 2.1, u = .36 * Math.cos(q), v = .13 * Math.sin(q); dot(c, w / 2 + (.55 + u * Math.cos(t) - v * Math.sin(t)) * K, h / 2 + (.22 + u * Math.sin(t) + v * Math.cos(t)) * K, B * 1.7, YELLOW); });
      };
    }
  };
  class Board {
    constructor(el) { this.el = el; this.name = el.dataset.fig; this.ctx = el.getContext('2d'); this.seen = false; this.done = false; this.fit(); }
    fit() {
      const w = this.el.clientWidth, h = this.el.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      if (!w || (w === this.w && h === this.h)) return;
      this.w = w; this.h = h; this.el.width = Math.round(w * dpr); this.el.height = Math.round(h * dpr);
      this.dpr = dpr; this.data = grind(this.name, this.el.width, this.el.height, dpr); this.at = 0;
      if (this.done) { this.to(Infinity); this.wake(); } else if (this.seen) this.t0 = performance.now();
    }
    to(time, c = this.ctx) {
      const { idx, out, N } = this.data; let i = this.at;
      for (; i < N; i++) { const o = idx[i] * 6; if (out[o] > time) break; const q = out[o + 5], r = out[o + 3]; c.fillStyle = `rgba(${q[0]},${q[1]},${q[2]},${out[o + 4].toFixed(2)})`; c.fillRect(out[o + 1] - r / 2, out[o + 2] - r / 2, r, r); }
      this.at = i;
    }
    /* рисунок готов: неподвижную часть запоминаем, остальное дальше движется */
    wake() {
      const L = LIVE[this.name]; if (!L || still) return;
      const c = document.createElement('canvas'); c.width = this.el.width; c.height = this.el.height;
      this.data = grind(this.name, c.width, c.height, this.dpr, true); this.at = 0; this.to(Infinity, c.getContext('2d'));
      this.still = c; this.tick = L(this); live.add(this);
    }
    frame(now, dt) { const c = this.ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.el.width, this.el.height); c.drawImage(this.still, 0, 0); this.tick(c, now, dt); c.setTransform(1, 0, 0, 1, 0, 0); }
    /* где сейчас кончик мела, в точках экрана относительно холста */
    tip() { const { out, idx } = this.data; for (let i = this.at - 1; i > Math.max(0, this.at - 4000); i--) { const o = idx[i] * 6; if (out[o + 5] !== HATCH && out[o + 4] > .2) return [out[o + 1] / this.dpr, out[o + 2] / this.dpr]; } return null; }
    play() {
      if (this.seen) return; this.seen = true;
      if (still) { this.done = true; return this.to(Infinity); }
      this.t0 = performance.now(); const ms = MS[this.name] || 900;
      const step = now => { const k = Math.min(1, Math.max(0, (now - this.t0) / ms)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; this.to(k === 1 ? Infinity : e * this.data.end); if (k < 1) requestAnimationFrame(step); else { this.done = true; this.wake(); } };
      requestAnimationFrame(step);
    }
  }
  const boards = [...document.querySelectorAll('canvas.fig')].map(el => new Board(el)), hero = boards[0];
  const io = new IntersectionObserver(es => es.forEach(e => { const b = boards.find(b => b.el === e.target); b.near = e.isIntersecting; if (e.intersectionRatio >= .3 || (e.isIntersecting && b.name === 'rule')) b === hero && !still ? setTimeout(() => b.play(), 1350) : b.play(); }), { threshold: [0, .3] });
  boards.forEach(b => io.observe(b.el));
  new ResizeObserver(() => boards.forEach(b => b.fit())).observe(document.body);

  /* ---- появление текста ---- */
  const all = s => [...document.querySelectorAll(s)], mark = (els, c, d = 0, step = 0) => els.forEach((e, i) => { e.classList.add(c); e.style.setProperty('--d', (d + i * step).toFixed(2) + 's'); });
  mark(all('.ln'), 'w', .15, .68); all('.ln').forEach(e => e.style.setProperty('--t', '.72s'));
  mark(all('h2'), 'w'); mark(all('.words span'), 'w', .3, .28); mark(all('.tick'), 'k', .3);
  mark([document.querySelector('.hero .tick')], 'k', 1.3); mark([document.querySelector('.role')], 'u', 1.45); mark([document.querySelector('.hero .btn')], 'u', 1.6);
  mark(all('.card'), 'u', 0, .14); mark(all('.lead'), 'u'); mark(all('.facts li'), 'u', .1, .09); all('.rows').forEach(r => mark([...r.children], 'u', .05, .09)); mark(all('.duo .btn'), 'u', .3); mark(all('.photo span'), 'u', .9); const late = innerWidth >= 900 ? 1.5 : .1; mark(all('.stat'), 'u', late);
  const count = () => { const el = document.querySelector('.count'), t0 = performance.now(); const f = n => { const k = Math.min(1, (n - t0) / 1300); el.textContent = Math.round(13 * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const ro = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; ro.unobserve(t); t.classList.add('on'); if (t.matches('.stat') && !still) { document.querySelector('.count').textContent = 0; setTimeout(count, late * 1000); } }), { rootMargin: '0px 0px -7% 0px' });
  all('.w,.u,.k').forEach(e => { ro.observe(e); if (e.matches('.w')) e.addEventListener('animationend', () => e.classList.add('ok')); });

  /* ---- мелок, крошка и пыль в луче света ---- */
  if (!still) {
    const fx = document.querySelector('.fx'), c = fx.getContext('2d'), sec = fx.parentNode, img = new Image(); img.src = 'img/chalk.webp';
    const d = Math.min(2, devicePixelRatio || 1); let W = 0, H = 0, near = true, tip = null, show = 0, last = 0, birth = performance.now(), dust = [];
    const size = () => { const w = sec.clientWidth, h = sec.clientHeight; if (w === W && h === H) return; W = w; H = h; fx.width = w * d; fx.height = h * d; }; size(); new ResizeObserver(size).observe(sec);
    new IntersectionObserver(e => near = e[0].isIntersecting).observe(sec);
    const motes = Array.from({ length: 34 }, () => ({ x: Math.pow(Math.random(), 1.7), y: Math.random(), r: .5 + Math.random() * 1.3, s: .2 + Math.random() * .8, p: Math.random() * TAU }));
    const at = el => { const a = el.getBoundingClientRect(), b = sec.getBoundingClientRect(); return [a.left - b.left, a.top - b.top, a.width, a.height]; };
    const lines = all('.ln'), ledge = document.querySelector('.ledge-hero');
    const target = t => {
      for (const [i, s] of [[0, 180], [1, 860]]) { const k = (t - s) / 660; if (k >= 0 && k < 1) { const [x, y, w, h] = at(lines[i]), e = k * k * (3 - 2 * k); return [x + w * .9 * e, y + h * (.46 + .2 * Math.sin(k * 34))]; } }
      if (hero.seen && !hero.done) { const q = hero.tip(); if (q) { const [x, y] = at(hero.el); return [x + q[0], y + q[1]]; } }
      return null;
    };
    const loop = now => {
      requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      live.forEach(b => { if (b.near) b.frame(now, dt); });
      if (!near) return;
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
      motes.forEach(m => { const x = m.x * W * .62 + Math.sin(now / 3800 * m.s + m.p) * 26, y = ((m.y - now / 90000 * (.4 + m.s)) % 1 + 1) % 1 * H, a = (.5 + .5 * Math.sin(now / 1700 * m.s + m.p)) * .42 * (1 - m.x * .8); c.fillStyle = `rgba(255,226,170,${a.toFixed(3)})`; c.beginPath(); c.arc(x, y, m.r, 0, TAU); c.fill(); });
      const g = target(now - birth), floor = at(ledge)[1] + 12;
      if (g) { if (!tip) tip = [...g]; const k = 1 - Math.pow(.0000008, dt), px = tip[0], py = tip[1]; tip[0] += (g[0] - px) * k; tip[1] += (g[1] - py) * k; const mv = Math.hypot(tip[0] - px, tip[1] - py); for (let i = 0; i < Math.min(3, mv / 5); i++) if (dust.length < 260) dust.push({ x: tip[0], y: tip[1], u: (Math.random() - .5) * 34, v: Math.random() * 24, r: .5 + Math.random() * 1.1, l: 1 }); }
      show += ((g ? 1 : 0) - show) * Math.min(1, dt * 9);
      dust = dust.filter(p => p.l > 0); dust.forEach(p => { if (p.y < floor || p.y > floor + 30) { p.v += 190 * dt; p.y += p.v * dt; p.x += p.u * dt; p.l -= dt * .55; } else p.l -= dt * .5; c.fillStyle = `rgba(241,239,230,${(Math.max(0, p.l) * .75).toFixed(2)})`; c.fillRect(p.x, p.y, p.r, p.r); });
      if (tip && show > .02 && img.complete) { const l = Math.min(96, Math.max(66, W * .07)); c.save(); c.globalAlpha = show; c.translate(tip[0] + (1 - show) * 26, tip[1] + (1 - show) * 30); c.rotate(.82 + Math.sin(now / 60) * .03); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 10 * d; c.shadowOffsetY = 8 * d; c.drawImage(img, -2, -l * img.height / img.width / 2, l, l * img.height / img.width); c.restore(); }
    };
    requestAnimationFrame(loop);
    // фигуру можно крутить пальцем или мышью
    const el = hero.el; let x0 = 0, t0 = 0;
    el.addEventListener('pointerdown', e => { if (!hero.done) return; hero.held = true; x0 = e.clientX; t0 = performance.now(); hero.v = 0; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!hero.held) return; const n = performance.now(), k = (e.clientX - x0) / (hero.w * .37); hero.a += k; hero.v = hero.v * .6 + k / Math.max(.008, (n - t0) / 1000) * .4; x0 = e.clientX; t0 = n; });
    ['pointerup', 'pointercancel'].forEach(n => el.addEventListener(n, () => { if (hero.held) { hero.held = false; if (performance.now() - t0 > 90) hero.v = 0; hero.v = Math.max(-7, Math.min(7, hero.v)); } }));
  }

  const foot = document.querySelector('.ledge-foot');
  new IntersectionObserver(e => document.documentElement.classList.toggle('end', e[0].isIntersecting)).observe(foot);

  const root = document.documentElement, btn = document.querySelector('.burger');
  const menu = on => { root.classList.toggle('menu', on); btn.setAttribute('aria-expanded', on); btn.setAttribute('aria-label', on ? 'Закрыть меню' : 'Меню'); };
  btn.addEventListener('click', () => menu(!root.classList.contains('menu')));
  document.querySelector('.nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
})();
