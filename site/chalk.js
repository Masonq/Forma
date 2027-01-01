/* Мел: каждая линия это россыпь крошек, которая ложится на холст по ходу движения руки. */
(() => {
  const ROOT = new URL('.', document.currentScript.src).href;
  const WHITE = [241, 239, 230], YELLOW = [251, 211, 74], HATCH = [241, 239, 230], TAU = Math.PI * 2;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const line = (a, b) => [a, b];
  const arc = (cx, cy, rx, ry = rx, a0 = 0, a1 = TAU, n = 90) => Array.from({ length: n + 1 }, (_, i) => { const t = a0 + (a1 - a0) * i / n; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; });

  /* все рёбра одним маршрутом: лишние переходы только между вершинами нечётной степени */
  function route(edges, P, from) {
    const deg = {}, G = {}, D = (a, b) => Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]); let id = 0;
    const add = (a, b, air) => { const e = { a, b, air, id: id++ }; (G[a] = G[a] || []).push(e); (G[b] = G[b] || []).push(e); };
    edges.forEach(([a, b]) => { deg[a] = (deg[a] || 0) + 1; deg[b] = (deg[b] || 0) + 1; add(a, b, 0); });
    const odd = Object.keys(deg).filter(k => deg[k] % 2).map(Number);
    while (odd.length) { const a = odd.shift(); odd.sort((x, y) => D(a, x) - D(a, y)); add(a, odd.shift(), 1); }
    const start = Object.keys(deg).map(Number).sort((x, y) => Math.hypot(P[x][0] - from[0], P[x][1] - from[1]) - Math.hypot(P[y][0] - from[0], P[y][1] - from[1]))[0];
    const used = new Set(), st = [[start, null]], out = [];
    while (st.length) { const [v] = st[st.length - 1], e = G[v].find(e => !used.has(e.id)); if (e) { used.add(e.id); st.push([e.a === v ? e.b : e.a, e]); } else out.push(st.pop()); }
    const res = []; for (let i = 0; i < out.length - 1; i++) { const e = out[i][1]; if (e && !e.air) res.push([out[i][0], out[i + 1][0]]); }
    return res;
  }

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
    V = V.map(v => rot(v, 2, turn)); /* внутренние шесть вершин сдвигаем на 30 градусов: выходит 12 равных шагов, напротив каждой её противоположная */
    sphere.flat = V.map(v => Math.atan2(-v[1], v[0]) + (Math.abs(v[2]) > .4 ? Math.PI / 6 : 0)).map(a => [Math.cos(a) * .86, Math.sin(a) * .86]);
    V = V.map(v => rot(v, 0, .12)).map(v => rot(v, 1, -.1));
    const P = V.map(v => [v[0] * R, -v[1] * R]);
    // грань видна, если смотрит на нас; ребро видно, если видна хотя бы одна его грань
    sphere.V = V; sphere.E = E; sphere.R = R;
    const has = (i, j) => E.some(e => e[0] === Math.min(i, j) && e[1] === Math.max(i, j));
    const vis = ([i, j]) => { for (let m = 0; m < 12; m++) if (m !== i && m !== j && has(i, m) && has(j, m) && V[i][2] + V[j][2] + V[m][2] > 0) return true; return false; };
    /* pen: чертит мелок; fade: вспомогательные линии проступают сами между отметками времени */
    const F0 = [0, .12], FB = ['ring', 'faces'], FL = ['end', .1];
    S.push({ p: line([-.98, 0], [.98, 0]), w: .5, a: .5, dash: 1, fade: F0 }, { p: line([0, -.98], [0, .98]), w: .5, a: .5, dash: 1, fade: F0 });
    S.push({ p: arc(0, 0, R, R, -2, TAU - 1.95, 160), w: 1, a: .9, v: 1.25, pen: 1, mark: 'ring' });
    S.push({ shade: R });
    const front = E.filter(vis), back = E.filter(e => !vis(e));
    back.forEach(([i, j]) => S.push({ p: line(P[i], P[j]), w: .45, a: .38, dash: 1, live: 1, fade: FB }));
    route(front, P, [Math.cos(-1.95) * R, Math.sin(-1.95) * R]).forEach(([i, j], n, all) => { S.push({ p: line(P[i], P[j]), w: 1, a: 1, v: 1, live: 1, pen: 1, mark: n === all.length - 1 ? 'faces' : '' }); S.push({ dot: P[j], a: 1, live: 1 }); });
    let best = 0, sc = -9; V.forEach((v, i) => { const q = -v[0] + v[1] * .6 + (Math.abs(v[2]) < .5 ? .5 : 0); if (q > sc) { sc = q; best = i; } });
    const o = P[best]; sphere.diag = best;
    S.push({ p: line(o, [-o[0], -o[1]]), w: 1.35, a: 1, c: YELLOW, v: .7, live: 1, pen: 1, mark: 'end' });
    const t = -.82, e = [Math.cos(t) * R, Math.sin(t) * R], r = [e[0] * 1.13 + .05, e[1] * 1.13 - .02];
    S.push({ dot: [0, 0], a: 1 }, { p: arc(-.055, .085, .024, .034, 0, TAU, 20), w: .6, a: .8, fade: FL }, { p: line([0, 0], [e[0] * 1.24, e[1] * 1.24]), w: .5, a: .5, dash: 1, fade: FL });
    S.push({ p: [[r[0], r[1] + .08], [r[0] + .012, r[1]], [r[0] + .045, r[1] + .006], [r[0] + .05, r[1] + .03], [r[0] + .008, r[1] + .042], [r[0] + .055, r[1] + .082]], w: .6, a: .8, fade: FL });
    S.push({ p: line([-.72, R + .06], [.5, R + .06]), w: .5, a: .45, dash: 1, fade: FL }, { p: [[0, R + .005], [.055, R + .005], [.055, R + .06]], w: .5, a: .6, fade: FL });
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
  /* тринадцать учеников: семь закрашены */
  function dots(w, h) {
    const S = [], r = .4 * w / 7, X = x => x / w * 2 - 1, Y = y => y / h * 2 - 1, put = (p, o) => S.push({ p: p.map(([x, y]) => [X(x), Y(y)]), raw: 1, v: 1.5, ...o });
    for (let i = 0; i < 13; i++) { const top = i < 7, x = (top ? i + .5 : i - 7 + 1) * w / 7, y = (top ? .27 : .74) * h, full = i < 7;
      put(arc(x, y, r, r, -1.4, TAU - 1.2, 40), { w: .9, a: .95, c: full ? YELLOW : WHITE });
      if (full) for (let k = -4; k <= 4; k++) { const d = k * r * .2, q = Math.sqrt(Math.max(0, r * r * .8 - d * d)); if (q > r * .1) put([[x + (d - q) * .707, y + (d + q) * .707], [x + (d + q) * .707, y + (d - q) * .707]], { w: 1.5, a: .62, c: YELLOW, v: 2.6 }); } }
    return S;
  }
  const box = (w, h) => { const a = 1 - 20 / w * dprOf(), b = 1 - 20 / h * dprOf(), o = .025, L = p => ({ p, w: .9, a: .8, v: 1.8, raw: 1 }); return [L(line([-a - o, -b], [a + o, -b])), L(line([a, -b - o], [a, b + o])), L(line([a + o, b], [-a - o, b])), L(line([-a, b + o], [-a, -b - o]))]; };
  const dprOf = () => Math.min(2, devicePixelRatio || 1);
  /* икосаэдр, разложенный в круг: противоположные вершины стоят напротив друг друга */
  function roseFig() {
    const P = sphere.flat, S = [{ p: arc(0, 0, .86, .86, -1.6, TAU - 1.55, 140), w: .5, a: .45, dash: 1, v: 2.4 }];
    sphere.E.forEach(([i, j]) => S.push({ p: line(P[i], P[j]), w: .8, a: .85, v: 1.9 })); P.forEach(p => S.push({ dot: p, a: 1, r: 2 }));
    return S;
  }
  const rule = () => [0, 1, 2].map(i => ({ p: line([-1 + i * .02, (i - 1) * .12], [1 - i * .26, (i - 1) * .2]), w: 1.5 - i * .3, a: .34, v: 3, raw: 1 }));
  const FIG = {
    sphere, lattice, tesla, frame, rule, dots, box, rose: roseFig,
    'i-think': () => icon(['M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5', 'M9 18h6', 'M10 22h4']),
    'i-reason': () => icon([circ(18, 5, 3), 'M15.41 6.51L8.59 10.49', circ(6, 12, 3), 'M8.59 13.51L15.42 17.49', circ(18, 19, 3)]),
    'i-solve': () => icon(['M3 21l8.02-14.26', circ(12, 5, 2), 'M12.99 6.74l1.93 3.44', 'M21 21l-2.16-3.84', 'M19.136 12a10 10 0 0 1-14.271 0'], YELLOW)
  };

  /* ---- раскладываем линии в крошки ---- */
  function grind(name, w, h, dpr, calm) {
    let rnd = rng(1); const half = Math.min(w, h) / 2 * (/^i-/.test(name) ? .9 : 1), out = [];
    const big = name === 'sphere', base = (big ? Math.max(1.02, w / dpr / 400) : /^i-/.test(name) ? 1.35 : 1.35) * dpr, px = dpr;
    let time = 0; const pen = [], mark = { 0: 0 }, later = [];
    const list = FIG[name](w, h), first = list.filter(s => !s.fade), rest = list.filter(s => s.fade);
    for (const s of first.concat(rest)) {
      rnd = rng(name.length * 977 + 5 + list.indexOf(s) * 131); if (calm && s.live) continue;
      const map = s.raw ? ([x, y]) => [w / 2 + x * w / 2, h / 2 + y * h / 2] : ([x, y]) => [w / 2 + x * half, h / 2 + y * half];
      const col = s.c || WHITE;
      if (s.dot) { const [x, y] = map(s.dot), r = base * (s.r || 1.35); for (let i = 0; i < 40 * (s.r || 1); i++) { const a = rnd() * TAU, d = Math.sqrt(rnd()) * r; out.push(time + i * .2, x + Math.cos(a) * d, y + Math.sin(a) * d, px * (.6 + rnd() * .6), .9, col); } if (!big) time += 10; continue; }
      if (s.shade) {
        // штриховка внутри сферы, гуще к краю
        const R = s.shade * half, n = Math.round(R / dpr * 17);
        for (let i = 0; i < n; i++) {
          const a = rnd() * TAU, lit = .35 + .65 * Math.max(0, Math.cos(a - 2.6) * .5 + .5), d = 1 - Math.pow(rnd(), 2.1) * .36;
          if (rnd() > lit) continue;
          const x = w / 2 + Math.cos(a) * R * d, y = h / 2 + Math.sin(a) * R * d, g = a + Math.PI / 2 + .35, l = (3 + rnd() * 11) * dpr, rag = 20 + rnd() * 90, al = .07 + .34 * Math.pow((d - .64) / .36, 1.6);
          for (let t = 0; t < l; t += 1.5 * dpr) out.push(((a + 2) % TAU) / TAU * mark.ring + rag, x + Math.cos(g) * t, y + Math.sin(g) * t, px * (.5 + rnd() * .6), al * (.4 + rnd() * .9), HATCH);
        }
        continue;
      }
      const P = s.p.map(map), W = base * s.w, v = s.v || 1;
      let when = null;
      if (s.fade) { const A = s.fade.map((m, i) => typeof m === 'string' ? mark[m] : i ? (mark[s.fade[0]] || 0) + m * mark.end : m); when = () => A[0] + rnd() * (A[1] - A[0]); }
      else if (s.pen) { const q = pen[pen.length - 1], air = q ? Math.hypot(P[0][0] - q[1], P[0][1] - q[2]) / dpr : 0; if (air > 1.5) time += 14 + air / 2.4; pen.push([time, P[0][0], P[0][1], air > 1.5]); }
      let run = 0, press = .8;
      const jx = (rnd() - .5) * px, jy = (rnd() - .5) * px, dl = 7 * dpr, gap = 5.5 * dpr;
      for (let i = 1; i < P.length; i++) {
        const [x0, y0] = P[i - 1], [x1, y1] = P[i], len = Math.hypot(x1 - x0, y1 - y0) || 1e-6, nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
        for (let t = 0; t < len; t += .8 * dpr) {
          run += .8 * dpr; if (!when) time += .8 / v; const at = when ? when() : time;
          if (s.dash && run % (dl + gap) > dl) continue;
          press += (.55 + rnd() * .6 - press) * .12;
          const k = t / len, n = Math.max(1, Math.round(W / dpr * 1.7));
          for (let q = 0; q < n; q++) { if (rnd() > press + .12) continue; const o = (rnd() + rnd() - 1) * W * .9; out.push(at, x0 + (x1 - x0) * k + nx * o + jx, y0 + (y1 - y0) * k + ny * o + jy, px * (.55 + rnd() * .7), s.a * (.45 + rnd() * .6), col); }
          if (rnd() < .05) { const o = (rnd() - .5) * W * 7; out.push(at, x0 + (x1 - x0) * k + nx * o, y0 + (y1 - y0) * k + ny * o, px * .6, .22 * s.a, col); }
        }
        if (s.pen) pen.push([time, x1, y1, false]);
      }
      if (!when && !s.pen) time += 6; if (s.mark) mark[s.mark] = time;
    }
    const N = out.length / 6, idx = Array.from({ length: N }, (_, i) => i).sort((a, b) => out[a * 6] - out[b * 6]);
    return { base, pen, idx, out, N, end: N ? out[idx[N - 1] * 6] : 0 };
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MS = { sphere: 5600, lattice: 2400, tesla: 2600, frame: 1500, rule: 900, dots: 2400, box: 1400, rose: 2600 };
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
    rose(b) {
      const w = b.el.width, h = b.el.height, K = Math.min(w, h) / 2, B = b.data.base, d = b.dpr, P = sphere.flat.map(([x, y]) => [w / 2 + x * K, h / 2 + y * K]), D = [];
      for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (!sphere.E.some(e => e[0] === i && e[1] === j)) D.push([i, j, Math.hypot(sphere.flat[i][0] + sphere.flat[j][0], sphere.flat[i][1] + sphere.flat[j][1]) < .01]);
      D.sort((a, z) => a[2] - z[2]); b.diagonals = D.length; b.p = b.p || 0;
      const dim = strip(K * 1.9, B * .6, .62, YELLOW, d), big = strip(K * 1.9, B * 1.5, 1, YELLOW, d);
      return (c, now, dt) => { b.p = b.open ? Math.min(1, b.p + dt / 3.4) : Math.max(0, b.p - dt / .7); const q = b.p * D.length; D.forEach(([i, j, z], n) => { const k = Math.min(1, q - n); if (k > 0) edge(c, z ? big : dim, P[i][0], P[i][1], P[i][0] + (P[j][0] - P[i][0]) * k, P[i][1] + (P[j][1] - P[i][1]) * k, 0); }); if (b.p > 0) P.forEach(p => dot(c, p[0], p[1], B * 1.9, WHITE)); };
    },
    sphere(b) {
      const { V, E, R, diag } = sphere, w = b.el.width, h = b.el.height, K = Math.min(w, h) / 2 * R, B = b.data.base, d = b.dpr;
      const F = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) { const q = (a, z) => E.some(e => e[0] === a && e[1] === z); if (q(i, j) && q(j, k) && q(i, k)) F.push([i, j, k]); }
      const fr = strip(K * 2.6, B, 1, WHITE, d), bk = strip(K * 2.6, B * .45, .38, WHITE, d, 1), ye = strip(K * 2.1, B * 1.35, 1, YELLOW, d);
      b.a = b.a || 0; b.v = b.v || .2; b.push = b.push || 0;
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
      const L = LIVE[this.name]; if (!L || (still && this.name !== 'rose')) return;
      const c = document.createElement('canvas'); c.width = this.el.width; c.height = this.el.height;
      this.data = grind(this.name, c.width, c.height, this.dpr, true); this.at = 0; this.to(Infinity, c.getContext('2d'));
      this.still = c; this.tick = L(this); live.add(this);
    }
    frame(now, dt) { const c = this.ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.el.width, this.el.height); c.drawImage(this.still, 0, 0); this.tick(c, now, dt); c.setTransform(1, 0, 0, 1, 0, 0); }
    /* где сейчас кончик мела: точно на линии, в точках экрана относительно холста */
    tip() { const { pen } = this.data, t = this.now; if (!pen.length || t > pen[pen.length - 1][0]) return null; let i = 1; while (i < pen.length - 1 && pen[i][0] < t) i++; const A = pen[i - 1], B = pen[i], k = B[0] > A[0] ? Math.min(1, Math.max(0, (t - A[0]) / (B[0] - A[0]))) : 1; return [(A[1] + (B[1] - A[1]) * k) / this.dpr, (A[2] + (B[2] - A[2]) * k) / this.dpr, B[3]]; }
    play() {
      if (this.seen) return; this.seen = true;
      if (still) { this.done = true; this.to(Infinity); return this.wake(); }
      this.t0 = performance.now(); const ms = MS[this.name] || 900;
      const step = now => { const k = Math.min(1, Math.max(0, (now - this.t0) / ms)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; this.now = (this.name === 'sphere' ? k : e) * this.data.end; this.to(k === 1 ? Infinity : this.now); if (k < 1) requestAnimationFrame(step); else { this.done = true; this.wake(); } };
      requestAnimationFrame(step);
    }
  }
  const boards = [...document.querySelectorAll('canvas.fig')].map(el => new Board(el)), hero = boards[0];
  const io = new IntersectionObserver(es => es.forEach(e => { const b = boards.find(b => b.el === e.target); b.near = e.isIntersecting; if (e.intersectionRatio >= .3 || (e.isIntersecting && b.name === 'rule')) b === hero && !still ? (b.want = true, b.free && b.play()) : b.play(); }), { threshold: [0, .3] });
  boards.forEach(b => io.observe(b.el));
  new ResizeObserver(() => boards.forEach(b => b.fit())).observe(document.body);

  /* ---- появление текста ---- */
  const all = s => [...document.querySelectorAll(s)], mark = (els, c, d = 0, step = 0) => els.forEach((e, i) => { e.classList.add(c); e.style.setProperty('--d', (d + i * step).toFixed(2) + 's'); });
  mark(all('h2'), 'w'); mark(all('.words span'), 'w', .3, .28); mark(all('.tick'), 'k', .3);
  mark([document.querySelector('.hero .tick')], 'k', .7); mark([document.querySelector('.role')], 'u', .8); mark([document.querySelector('.hero .btn')], 'u', .95);
  mark(all('.card'), 'u', 0, .14); mark(all('.lead'), 'u'); mark(all('.facts li'), 'u', .1, .09); all('.rows').forEach(r => mark([...r.children], 'u', .05, .09)); mark(all('.duo .btn'), 'u', .3); mark(all('.photo span'), 'u', .9); const late = innerWidth >= 900 ? 1.5 : .1; mark(all('.stat'), 'u', late);
  mark(all('.subj li'), 'u', .05, .12); mark(all('.sum,.price dl,.free,.price .btn'), 'u', .35, .1); mark(all('.sub,.score p,.q,#problem .btn,.more'), 'u', .15); mark(all('.trip div'), 'u', .1, .12); mark(all('figcaption'), 'u', .6); mark(all('.rev'), 'u', 0, .14);
  const count = () => { const el = document.querySelector('.count'), t0 = performance.now(); const f = n => { const k = Math.min(1, (n - t0) / 1300); el.textContent = Math.round(13 * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const ro = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; ro.unobserve(t); t.classList.add('on'); if (t.matches('.stat') && !still) { document.querySelector('.count').textContent = 0; setTimeout(count, late * 1000); } }), { rootMargin: '0px 0px -7% 0px' });
  all('.w,.u,.k').forEach(e => { ro.observe(e); if (e.matches('.w')) e.addEventListener('animationend', () => e.classList.add('ok')); });

  /* Штрихи букв: осевые линии в сетке шрифта (1000 на кегль, ось Y вверх). Мелок идёт по ним и открывает букву. */
  const GLYPH = {
    'В': [[168,700,168,10],[168,697,310,697,440,650,478,545,430,425,300,370,215,370],[300,368,450,330,530,195,460,60,320,12,168,12]],
    'л': [[240,500,235,400,215,250,180,110,130,20,80,-5,60,50],[155,503,530,503],[413,500,413,10]],
    'а': [[118,410,90,450,140,500,250,518,340,480,365,400,365,60,400,5,460,15,490,35],[340,330,250,270,120,210,85,120,110,40,180,5,260,25,320,90]],
    'д': [[180,500,178,420,155,250,115,90,60,20],[90,503,490,503],[370,500,370,10],[20,-150,30,-30,70,12,430,12,480,-30,488,-150]],
    'и': [[150,505,150,10],[150,50,475,460],[475,505,475,10]],
    'м': [[120,10,120,500],[150,500,320,10],[320,10,510,490],[555,500,555,10]],
    'р': [[145,505,145,-170],[165,400,220,490,330,518,440,450,488,270,440,80,320,5,220,20,165,70]],
    'П': [[168,695,168,10],[60,698,700,698],[588,695,588,10]],
    'т': [[40,340,60,450,110,503,440,503,500,450,510,340],[275,500,275,10]],
    'о': [[275,515,150,460,95,260,150,60,275,-3,400,60,452,260,400,460,275,515]],
    'к': [[150,505,150,10],[480,470,440,510,400,470,360,360,310,280,195,265],[300,268,390,210,430,90,480,15,545,8]],
    'в': [[150,505,150,10],[150,503,300,503,405,470,428,395,390,300,290,262,200,262],[290,260,410,225,455,140,410,40,300,12,150,10]],
    'V': [[40,700,310,5],[310,5,560,600,580,690]],
    'l': [[145,775,145,10]],
    'a': [[118,410,90,450,140,500,250,518,340,480,365,400,365,60,400,5,460,15,490,35],[340,330,250,270,120,210,85,120,110,40,180,5,260,25,320,90]],
    'd': [[400,440,340,505,270,518,150,460,95,260,140,70,250,0,340,30,400,110],[440,775,440,10]],
    'i': [[150,515,150,10],[143,725,143,680]],
    'm': [[150,515,150,10],[190,380,240,480,350,518,430,480,452,390,452,10],[495,390,550,480,650,518,730,480,752,390,752,10]],
    'r': [[150,515,150,10],[190,370,240,470,330,518,400,500,410,440,370,420]],
    'P': [[168,700,168,10],[168,697,330,697,460,640,505,500,450,350,310,295,215,295]],
    't': [[145,675,145,120,175,25,240,0,310,30,350,125],[10,503,335,503]],
    'o': [[275,515,150,460,95,260,150,60,275,-3,400,60,452,260,400,460,275,515]],
    'k': [[142,775,142,10],[490,500,410,450,290,310,190,275],[235,265,460,15]],
    'v': [[30,505,250,5],[250,5,430,440,460,500]]
  };
  const smooth = f => { const p = []; for (let i = 0; i < f.length; i += 2) p.push([f[i], f[i + 1]]); if (p.length < 3) return p; const o = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c; for (let t = 1; t <= 10; t++) { const k = t / 10, q = n => .5 * (2 * b[n] + (c[n] - a[n]) * k + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * k * k + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * k * k * k); o.push([q(0), q(1)]); } } return o; };
  function script(sec) {
    const o = sec.getBoundingClientRect(), L = [], path = []; let t = 0, last = null;
    const m = document.createElement('canvas').getContext('2d'), size = parseFloat(getComputedStyle(document.querySelector('.ln')).fontSize), font = `400 ${size}px Playfair`; m.font = font;
    const asc = m.measureText('В').fontBoundingBoxAscent;
    all('.ln').forEach(el => { const n = el.firstChild; [...n.data].forEach((ch, i) => {
      const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getBoundingClientRect(), x = q.left - o.left, y = q.top - o.top + asc, S = [];
      for (const f of GLYPH[ch] || []) { const p = smooth(f).map(([u, v]) => [x + u * size / 1000, y - v * size / 1000]); if (last) { const d = Math.hypot(p[0][0] - last[0], p[0][1] - last[1]); t += 6 + d / 2.3; } path.push([t, p[0][0], p[0][1], true]); const s = [[t, ...p[0]]]; for (let k = 1; k < p.length; k++) { t += Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]); path.push([t, p[k][0], p[k][1], false]); s.push([t, ...p[k]]); } last = p[p.length - 1]; S.push(s); }
      L.push({ ch, x, y, S, end: t });
    }); });
    return { L, path, end: t, font, size };
  }

  /* ---- мелок, крошка и пыль в луче света ---- */
  if (!still) {
    const fx = document.querySelector('.fx'), c = fx.getContext('2d'), sec = fx.parentNode, img = new Image(); img.src = ROOT + 'img/chalk.webp';
    const d = Math.min(2, devicePixelRatio || 1); let W = 0, H = 0, near = true, tip = null, show = 0, last = 0, lift = 0, pose = 0, len = 100, dust = [];
    const size = () => { const w = sec.clientWidth, h = sec.clientHeight; if (w === W && h === H) return; W = w; H = h; fx.width = w * d; fx.height = h * d; }; size(); new ResizeObserver(size).observe(sec);
    new IntersectionObserver(e => near = e[0].isIntersecting).observe(sec);
    const motes = Array.from({ length: 34 }, () => ({ x: Math.pow(Math.random(), 1.7), y: Math.random(), r: .5 + Math.random() * 1.3, s: .2 + Math.random() * .8, p: Math.random() * TAU }));
    const at = el => { const a = el.getBoundingClientRect(), b = sec.getBoundingClientRect(); return [a.left - b.left, a.top - b.top, a.width, a.height]; };
    const ledge = document.querySelector('.ledge-hero'), NAME = 3300; let word = null, w0 = 0, fly = null, home = null, off = document.createElement('canvas'), oc = off.getContext('2d');
    /* мелок снимается с полки и в конце ложится на то же место */
    const rest = document.querySelector('.rest'), seat = () => { const [x, y, w, h] = at(rest); return { x: x + w * .15, y: y + h * .31, l: w * .665 }; };
    const release = () => { word = null; all('.ln').forEach(e => e.classList.add('ok')); hero.free = true; if (hero.want) hero.play(); };
    const begin = () => { try { word = script(sec); w0 = performance.now() + 1000; } catch (e) { release(); } };
    const who = document.querySelector('h1').textContent;
    Promise.race([document.fonts.load('76px Playfair', who), new Promise(r => setTimeout(r, 2500))]).then(() => document.fonts.check('76px Playfair', who) ? begin() : release());
    addEventListener('resize', () => { if (word && innerWidth !== word.w) { if (word.w) release(); } });
    /* имя: каждая буква открывается толстым следом, который идёт по её штрихам */
    const write = T => {
      c.font = word.font; c.fillStyle = '#f1efe6'; word.w = word.w || innerWidth; const z = word.size, p = z * .3;
      for (const l of word.L) {
        if (T >= l.end + 60) { c.fillText(l.ch, l.x, l.y); continue; }
        if (T < l.S[0][0][0]) break;
        const W2 = Math.ceil((z * .8 + p * 2) * d), H2 = Math.ceil((z * 1.1 + p * 2) * d); if (off.width !== W2 || off.height !== H2) { off.width = W2; off.height = H2; }
        const ox = l.x - p, oy = l.y - z * .8 - p; oc.setTransform(d, 0, 0, d, 0, 0); oc.globalCompositeOperation = 'source-over'; oc.clearRect(0, 0, W2, H2); oc.lineCap = oc.lineJoin = 'round'; oc.strokeStyle = '#000';
        for (const s of l.S) { if (s[0][0] > T) break; oc.beginPath(); oc.moveTo(s[0][1] - ox, s[0][2] - oy); for (let i = 1; i < s.length; i++) { const A = s[i - 1], B = s[i]; if (B[0] <= T) oc.lineTo(B[1] - ox, B[2] - oy); else { const k = (T - A[0]) / (B[0] - A[0]); oc.lineTo(A[1] + (B[1] - A[1]) * k - ox, A[2] + (B[2] - A[2]) * k - oy); break; } } oc.lineWidth = z * .17; oc.stroke(); }
        if (T > l.end) { oc.globalAlpha = (T - l.end) / 60; oc.fillRect(0, 0, W2, H2); oc.globalAlpha = 1; }
        oc.globalCompositeOperation = 'source-in'; oc.font = word.font; oc.fillStyle = '#f1efe6'; oc.fillText(l.ch, l.x - ox, l.y - oy);
        c.drawImage(off, 0, 0, W2, H2, ox, oy, W2 / d, H2 / d);
      }
    };
    const along = (P, T) => { let i = 1; while (i < P.length - 1 && P[i][0] < T) i++; const A = P[i - 1], B = P[i], k = B[0] > A[0] ? Math.min(1, Math.max(0, (T - A[0]) / (B[0] - A[0]))) : 1; return [A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k, B[3]]; };
    const loop = now => {
      requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      live.forEach(b => { if (b.near) b.frame(now, dt); });
      if (!near) return;
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
      motes.forEach(m => { const x = m.x * W * .62 + Math.sin(now / 3800 * m.s + m.p) * 26, y = ((m.y - now / 90000 * (.4 + m.s)) % 1 + 1) % 1 * H, a = (.5 + .5 * Math.sin(now / 1700 * m.s + m.p)) * .42 * (1 - m.x * .8); c.fillStyle = `rgba(255,226,170,${a.toFixed(3)})`; c.beginPath(); c.arc(x, y, m.r, 0, TAU); c.fill(); });
      let g = null; const floor = at(ledge)[1] + 12;
      if (word && now < w0) { const s = word.path[0], h = seat(), k = Math.max(0, 1 - (w0 - now) / 750), e = k * k * (3 - 2 * k); if (k > 0) { rest.classList.add('away'); g = [h.x + (s[1] - h.x) * e, h.y + (s[2] - h.y) * e - Math.sin(e * Math.PI) * 26, true]; pose = e; len = h.l; } }
      if (word && now >= w0) { const T = (now - w0) / NAME * word.end; write(Math.min(T, word.end + 60)); if (T <= word.end) g = along(word.path, T); else { g = null; const e = word.path[word.path.length - 1]; fly = { from: [e[1], e[2]], t: now }; release(); } }
      if (!word && hero.seen && !hero.done) { const q = hero.tip(); if (q) { const [x, y] = at(hero.el); g = [x + q[0], y + q[1], q[2]]; } }
      if (g && fly) { const k = (now - fly.t) / 420; if (k < 1) { const e = k * k * (3 - 2 * k); g = [fly.from[0] + (g[0] - fly.from[0]) * e, fly.from[1] + (g[1] - fly.from[1]) * e, true]; } else fly = null; }
      if (!g && !word && tip && hero.done && show > 0) { const h = seat(); home = home || { from: [...tip], t: now }; const k = Math.min(1, (now - home.t) / 900), e = k * k * (3 - 2 * k); pose = 1 - e; len = h.l; if (k < 1) g = [home.from[0] + (h.x - home.from[0]) * e, home.from[1] + (h.y - home.from[1]) * e - Math.sin(e * Math.PI) * 30, true]; else { rest.classList.remove('away'); show = 0; tip = null; } }
      if (g) { const mv = tip ? Math.hypot(g[0] - tip[0], g[1] - tip[1]) : 0; lift += ((g[2] ? 1 : 0) - lift) * Math.min(1, dt * 22); tip = g; if (!g[2]) for (let i = 0; i < Math.min(3, mv / 5); i++) if (dust.length < 260) dust.push({ x: g[0], y: g[1], u: (Math.random() - .5) * 34, v: Math.random() * 24, r: .5 + Math.random() * 1.1, l: 1 }); }
      if (g) show = 1;
      dust = dust.filter(p => p.l > 0); dust.forEach(p => { if (p.y < floor || p.y > floor + 30) { p.v += 190 * dt; p.y += p.v * dt; p.x += p.u * dt; p.l -= dt * .55; } else p.l -= dt * .5; c.fillStyle = `rgba(241,239,230,${(Math.max(0, p.l) * .75).toFixed(2)})`; c.fillRect(p.x, p.y, p.r, p.r); });
      if (tip && show > .02 && img.complete) { const l = len + (Math.min(96, Math.max(66, W * .07)) - len) * pose; c.save(); c.translate(tip[0] + lift * 3 * pose, tip[1] - lift * 5 * pose); c.rotate(.096 + .724 * pose); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 10 * d; c.shadowOffsetY = (8 + lift * 6) * d; c.drawImage(img, -1, -l * img.height / img.width / 2, l, l * img.height / img.width); c.restore(); }
    };
    requestAnimationFrame(loop);
    // фигуру можно крутить пальцем или мышью
    const el = hero.el; let x0 = 0, t0 = 0;
    el.addEventListener('pointerdown', e => { if (!hero.done) return; hero.held = true; x0 = e.clientX; t0 = performance.now(); hero.v = 0; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!hero.held) return; const n = performance.now(), k = (e.clientX - x0) / (hero.w * .37); hero.a += k; hero.v = hero.v * .6 + k / Math.max(.008, (n - t0) / 1000) * .4; x0 = e.clientX; t0 = n; });
    ['pointerup', 'pointercancel'].forEach(n => el.addEventListener(n, () => { if (hero.held) { hero.held = false; if (performance.now() - t0 > 90) hero.v = 0; hero.v = Math.max(-7, Math.min(7, hero.v)); } }));
  }

  all('.lang a').forEach(a => a.addEventListener('click', () => { try { localStorage.lang = a.dataset.lang; } catch (e) {} }));

  /* задача: решение открывается, диагонали дорисовываются на схеме */
  const ask = document.querySelector('#problem .btn'), sol = document.getElementById('sol'), rose = boards.find(b => b.name === 'rose');
  ask.addEventListener('click', () => { const on = !sol.classList.contains('open'); sol.classList.toggle('open', on); sol.inert = !on; ask.setAttribute('aria-expanded', on); ask.textContent = ask.dataset[on ? 'hide' : 'show']; rose.open = on; if (!rose.seen) rose.play(); if (still) { rose.p = on ? 1 : 0; rose.frame(0, 0); } });

  /* сколько дней до финала в Лиссабоне */
  const left = Math.ceil((Date.UTC(2027, 5, 24) - Date.now()) / 864e5), dd = document.querySelector('[data-days]');
  if (left > 0) { const [one, few, many] = dd.dataset.days.split('|'), k = new Intl.PluralRules(document.documentElement.lang).select(left); dd.textContent = left + ' ' + (k === 'one' ? one : k === 'few' ? few : many); dd.parentNode.hidden = false; }

  const foot = document.querySelector('.ledge-foot');
  new IntersectionObserver(e => document.documentElement.classList.toggle('end', e[0].isIntersecting)).observe(foot);

  const root = document.documentElement, btn = document.querySelector('.burger');
  const menu = on => { root.classList.toggle('menu', on); btn.setAttribute('aria-expanded', on); btn.setAttribute('aria-label', root.dataset[on ? 'close' : 'open']); };
  btn.addEventListener('click', () => menu(!root.classList.contains('menu')));
  /* разделы листаем сами и адрес не трогаем */
  const go = (id, calm) => { const el = id && id.length > 1 && document.getElementById(id.slice(1)); if (!el) return; const gap = parseFloat(getComputedStyle(el).scrollMarginTop) || 0, max = root.scrollHeight - innerHeight; scrollTo({ top: id === '#top' ? 0 : Math.max(0, Math.min(max, el.getBoundingClientRect().top + scrollY - gap)), behavior: calm || still ? 'auto' : 'smooth' }); };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); menu(false); go(a.getAttribute('href')); });
  if (window.goTo) addEventListener('load', () => go(window.goTo, true)); else if (scrollY) scrollTo(0, 0);
  addEventListener('pageshow', e => { if (!e.persisted && !window.goTo) scrollTo(0, 0); });
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
})();
