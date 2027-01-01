/* Мел: каждая линия это россыпь крошек, которая ложится на холст по ходу движения руки. */
(() => {
  const WHITE = [241, 239, 230], YELLOW = [251, 211, 74], TAU = Math.PI * 2;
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
    const has = (i, j) => E.some(e => e[0] === Math.min(i, j) && e[1] === Math.max(i, j));
    const vis = ([i, j]) => { for (let m = 0; m < 12; m++) if (m !== i && m !== j && has(i, m) && has(j, m) && V[i][2] + V[j][2] + V[m][2] > 0) return true; return false; };
    S.push({ p: line([-.98, 0], [.98, 0]), w: .5, a: .5, dash: 1, v: 2.4 }, { p: line([0, -.98], [0, .98]), w: .5, a: .5, dash: 1, v: 2.4 });
    S.push({ p: arc(0, 0, R, R, -2, TAU - 1.9, 160), w: 1, a: .9, v: 1.5 });
    S.push({ shade: R, v: 1 });
    const front = E.filter(vis), back = E.filter(e => !vis(e));
    back.forEach(([i, j]) => S.push({ p: line(P[i], P[j]), w: .45, a: .38, dash: 1, v: 2.6 }));
    front.forEach(([i, j]) => S.push({ p: line(P[i], P[j]), w: 1, a: 1, v: 1.25 }));
    P.forEach((p, i) => { if (V[i][2] > -.25) S.push({ dot: p, a: 1 }); });
    let best = 0, sc = -9; V.forEach((v, i) => { const q = -v[0] + v[1] * .6 + (Math.abs(v[2]) < .5 ? .5 : 0); if (q > sc) { sc = q; best = i; } });
    const o = P[best];
    S.push({ p: line(o, [-o[0], -o[1]]), w: 1.35, a: 1, c: YELLOW, v: 1 });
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
    const seg = (a, b, front) => q.push({ p: line(iso(...a), iso(...b)), w: front ? .8 : .5, a: front ? .9 : .4, dash: front ? 0 : 1, v: 1.6 });
    for (const u of c) for (const v of c) { seg([u, v, -.5], [u, v, .5], u === .5 || v === .5); seg([u, -.5, v], [u, .5, v], u === .5 || v === .5); seg([-.5, u, v], [.5, u, v], u === .5 || v === .5); }
    q.sort((a, b) => a.a - b.a); S.push(...q);
    for (const x of c) for (const y of c) for (const z of c) if (x === .5 || y === .5 || z === .5) { const p = iso(x, y, z); S.push({ p: arc(p[0], p[1], .035, .035, 0, TAU, 14), w: .7, a: .95, v: 1.4, hole: 1, c: x === .5 && y === .5 && z === .5 ? YELLOW : WHITE }); }
    return S;
  }
  function tesla() {
    const S = [], x = -.3, L = (p, o = {}) => S.push({ p, w: .8, a: .9, v: 1.5, ...o });
    L(arc(x, .8, .46, .1, 0, TAU, 50)); L([[x - .46, .8], [x - .46, .88]]); L([[x + .46, .8], [x + .46, .88]]); L(arc(x, .88, .46, .1, 0, Math.PI, 30));
    for (let i = 0; i < 11; i++) L(arc(x, .68 - i * .078, .2, .05, -.25, Math.PI + .25, 24), { w: .75, v: 1.8 });
    L([[x - .2, .7], [x - .2, -.12]], { w: .5, a: .5 }); L([[x + .2, .7], [x + .2, -.12]], { w: .5, a: .5 }); L(arc(x, -.14, .2, .05, 0, TAU, 30)); L([[x, -.16], [x, -.28]]);
    L(arc(x, -.46, .2, .18, 0, TAU, 50), { w: 1 });
    const r = rng(9);
    for (const [a, l] of [[-2.75, .42], [-2.1, .4], [-1.45, .36], [-.85, .46], [-.25, .5]]) { const p = []; for (let i = 0; i <= 7; i++) { const d = .22 + l * i / 7, j = i && i < 7 ? (r() - .5) * .13 : 0; p.push([x + Math.cos(a) * d - Math.sin(a) * j, -.46 + Math.sin(a) * d * .95 + Math.cos(a) * j]); } L(p, { c: YELLOW, w: .7, v: .9 }); }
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
  function grind(name, w, h, dpr) {
    const rnd = rng(name.length * 977 + 5), half = Math.min(w, h) / 2 * (/^i-/.test(name) ? .9 : 1), out = [];
    const big = name === 'sphere', base = (big ? Math.max(1.02, w / dpr / 400) : /^i-/.test(name) ? 1.35 : 1.35) * dpr, px = dpr;
    let time = 0;
    for (const s of FIG[name](w, h)) {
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
          for (let t = 0; t < l; t += 1.5 * dpr) out.push(time * .2 + i / n * 1500, x + Math.cos(g) * t, y + Math.sin(g) * t, px * (.5 + rnd() * .6), al * (.4 + rnd() * .9), WHITE);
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
    return { idx, out, N, end: N ? out[idx[N - 1] * 6] : 0 };
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MS = { sphere: 4200, lattice: 2400, tesla: 2600, frame: 1500, rule: 900 };
  class Board {
    constructor(el) { this.el = el; this.name = el.dataset.fig; this.ctx = el.getContext('2d'); this.seen = false; this.done = false; this.fit(); }
    fit() {
      const w = this.el.clientWidth, h = this.el.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      if (!w || (w === this.w && h === this.h)) return;
      this.w = w; this.h = h; this.el.width = Math.round(w * dpr); this.el.height = Math.round(h * dpr);
      this.data = grind(this.name, this.el.width, this.el.height, dpr); this.at = 0;
      if (this.done) this.to(Infinity); else if (this.seen) this.t0 = performance.now();
    }
    to(time) {
      const { idx, out, N } = this.data, c = this.ctx; let i = this.at;
      for (; i < N; i++) { const o = idx[i] * 6; if (out[o] > time) break; const q = out[o + 5], r = out[o + 3]; c.fillStyle = `rgba(${q[0]},${q[1]},${q[2]},${out[o + 4].toFixed(2)})`; c.fillRect(out[o + 1] - r / 2, out[o + 2] - r / 2, r, r); }
      this.at = i;
    }
    play() {
      if (this.seen) return; this.seen = true;
      if (still) { this.done = true; return this.to(Infinity); }
      this.t0 = performance.now(); const ms = MS[this.name] || 900;
      const step = now => { const k = Math.min(1, Math.max(0, (now - this.t0) / ms)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; this.to(k === 1 ? Infinity : e * this.data.end); if (k < 1) requestAnimationFrame(step); else this.done = true; };
      requestAnimationFrame(step);
    }
  }
  const boards = [...document.querySelectorAll('canvas.fig')].map(el => new Board(el));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { boards.find(b => b.el === e.target).play(); io.unobserve(e.target); } }), { threshold: .3 });
  boards.forEach(b => io.observe(b.el));
  new ResizeObserver(() => boards.forEach(b => b.fit())).observe(document.body);

  const foot = document.querySelector('.ledge-foot');
  new IntersectionObserver(e => document.documentElement.classList.toggle('end', e[0].isIntersecting)).observe(foot);

  const root = document.documentElement, btn = document.querySelector('.burger');
  const menu = on => { root.classList.toggle('menu', on); btn.setAttribute('aria-expanded', on); btn.setAttribute('aria-label', on ? 'Закрыть меню' : 'Меню'); };
  btn.addEventListener('click', () => menu(!root.classList.contains('menu')));
  document.querySelector('.nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
})();
