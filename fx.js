// Battle hit effects. One overlay canvas (pooled particles + short-lived strokes: slashes, rings, beams, wisps)
// and a few DOM layers (a tint layer masked by the demon picture, damage numbers, health-bar trails).
// Everything animates transform/opacity only; the canvas loop runs only while something is on screen.
const TAU = Math.PI * 2;
export const COL = {
  white: '255,248,232', gold: '255,204,104', fire: '255,124,36', ember: '255,78,18', teal: '70,255,214', blue: '120,196,255',
  violet: '176,96,255', red: '255,46,30', blood: '214,14,30', green: '150,255,160', ice: '210,240,255',
};
const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);
const easeOut = (t) => 1 - (1 - t) ** 3;
const easeIn = (t) => t * t * t;
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const R = (a, b) => a + Math.random() * (b - a);
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const SHIELD = (g, s) => { g.beginPath(); g.moveTo(0, -10 * s); g.lineTo(8 * s, -7 * s); g.lineTo(8 * s, -1 * s); g.bezierCurveTo(8 * s, 4.5 * s, 4.2 * s, 8.6 * s, 0, 10 * s); g.bezierCurveTo(-4.2 * s, 8.6 * s, -8 * s, 4.5 * s, -8 * s, -1 * s); g.lineTo(-8 * s, -7 * s); g.closePath(); };

export class Fx {
  constructor(screen, art) {
    this.s = screen; this.art = art;
    this.c = document.createElement('canvas'); this.c.className = 'fxc'; screen.appendChild(this.c); this.g = this.c.getContext('2d');
    this.tint = document.createElement('div'); this.tint.className = 'demon-tint'; this.tint.innerHTML = '<i></i>'; art.after(this.tint);
    this.vig = document.createElement('div'); this.vig.className = 'hitvig'; screen.appendChild(this.vig);
    this.flying = new Set(); this.P = Array.from({ length: 520 }, () => ({ on: false })); this.pi = 0; this.items = []; this.run = false;
    this.spr = {}; for (const k in COL) this.spr[k] = this.sprite(COL[k]);
    this.tick = this.tick.bind(this);
    art.addEventListener('load', () => this.syncArt());
  }
  sprite(c) {
    const s = 64, cv = document.createElement('canvas'); cv.width = cv.height = s; const g = cv.getContext('2d'), gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, `rgba(${c},.95)`); gr.addColorStop(0.5, `rgba(${c},.32)`); gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, s, s); return cv;
  }
  // the tint layer is the demon picture used as a mask: it can flash the silhouette white, red, blue…
  syncArt() {
    const a = this.art, t = this.tint; if (!a.src) return;
    if (t._src !== a.src) { t._src = a.src; this.makeMask(a.src); }
    Object.assign(t.style, { top: a.style.top, height: a.style.height, width: (a.offsetWidth || 0) + 'px' });
  }
  // a clean silhouette of the demon picture (opaque body only, no smoke) used as the tint's mask
  makeMask(src) {
    const im = new Image(); im.onload = () => {
      if (this.tint._src !== src) return;
      const w = 432, h = Math.round(im.height * w / im.width), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h);
      const d = g.getImageData(0, 0, w, h), p = d.data;
      for (let i = 0; i < p.length; i += 4) { const a = Math.max(0, Math.min(255, (p[i + 3] - 150) * 2.5)), f = i / 4 / w / h, x = (i / 4) % w / w, ex = Math.min(1, Math.min(x, 1 - x) / 0.1), fade = (f < 0.62 ? 1 : Math.max(0, 1 - (f - 0.62) / 0.34)) * ex * ex; p[i] = p[i + 1] = p[i + 2] = 255; p[i + 3] = a * fade; }
      g.putImageData(d, 0, 0);
      c.toBlob((b) => { if (this.tint._src !== src || !b) return; const u = URL.createObjectURL(b), st = this.tint.style; if (this._mu) URL.revokeObjectURL(this._mu); this._mu = u;
        for (const k of ['webkitMask', 'mask']) { st[k + 'Image'] = `url("${u}")`; st[k + 'Size'] = '100% 100%'; st[k + 'Repeat'] = 'no-repeat'; st[k + 'Position'] = 'center'; } });
    }; im.src = src;
  }
  rel(el) { const r = el.getBoundingClientRect(), s = this.s.getBoundingClientRect(); return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height, cx: r.left - s.left + r.width / 2, cy: r.top - s.top + r.height / 2 }; }
  relPt(x, y) { const s = this.s.getBoundingClientRect(); return { x: x - s.left, y: y - s.top }; }
  // where blows land on the demon: the chest, a bit above the middle of the visible part
  hitPoint() { const r = this.rel(this.art); return { x: r.cx, y: r.y + r.h * 0.36, w: r.w, h: r.h, top: r.y }; }

  /* ---------- canvas loop ---------- */
  fit() {
    const dpr = this.dpr = Math.min(2, devicePixelRatio || 1), w = this.s.clientWidth, h = this.s.clientHeight;
    if (this.c.width !== Math.round(w * dpr) || this.c.height !== Math.round(h * dpr)) { this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr); }
  }
  start() { if (this.run) return; this.run = true; this.fit(); this.last = performance.now(); requestAnimationFrame(this.tick); }
  add(delay, dur, draw, end) { this.items.push({ t0: performance.now() + delay, dur, draw, end }); this.start(); }
  tick(now) {
    const g = this.g, dt = Math.min(0.05, (now - this.last) / 1000); this.last = now;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.c.width, this.c.height); g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.globalCompositeOperation = 'lighter';
    let live = 0;
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i], k = (now - it.t0) / it.dur; live++;
      if (k < 0) continue;
      if (k >= 1) { this.items.splice(i, 1); it.end && it.end(); continue; }
      g.globalAlpha = 1; it.draw(g, k, dt);
    }
    for (const p of this.P) {
      if (!p.on) continue; p.age += dt; if (p.age >= p.life) { p.on = false; continue; } live++;
      const dr = Math.pow(p.drag, dt * 60); p.vx *= dr; p.vy *= dr; p.vy += p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.pull) { const dx = p.pull.x - p.x, dy = p.pull.y - p.y; p.vx += dx * p.pull.k * dt; p.vy += dy * p.pull.k * dt; }
      const k = p.age / p.life, a = p.a * (k < 0.12 ? k / 0.12 : 1) * (1 - k) ** p.fade * (p.flick ? 0.65 + 0.35 * Math.sin(p.age * 40 + p.rot) : 1);
      if (a <= 0.01) continue;
      g.globalAlpha = Math.min(1, a);
      if (p.kind === 'spark') {
        const sp = Math.hypot(p.vx, p.vy) || 1, L = Math.min(p.len, sp * 0.045) * (1 - k * 0.5);
        g.strokeStyle = `rgba(${p.c},1)`; g.lineWidth = p.size * (1 - k * 0.6); g.lineCap = 'round';
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx / sp * L, p.y - p.vy / sp * L); g.stroke();
        const s = p.size * 4; g.drawImage(this.spr[p.spr], p.x - s / 2, p.y - s / 2, s, s);
      } else if (p.kind === 'shard') {
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = `rgba(${p.c},1)`; const s = p.size;
        g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.6, s * 0.4); g.lineTo(-s * 0.5, s * 0.7); g.closePath(); g.fill(); g.restore();
      } else {
        const s = p.size * (p.grow ? 1 + k * p.grow : 1); g.drawImage(this.spr[p.spr], p.x - s / 2, p.y - s / 2, s, s);
      }
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    if (live) requestAnimationFrame(this.tick); else { this.run = false; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.c.width, this.c.height); }
  }
  emit(o) {
    const P = this.P; let p = null;
    for (let n = 0; n < P.length; n++) { const q = P[(this.pi + n) % P.length]; if (!q.on) { p = q; this.pi = (this.pi + n + 1) % P.length; break; } }
    if (!p) return;
    Object.assign(p, { on: true, kind: 'dot', x: 0, y: 0, vx: 0, vy: 0, grav: 0, drag: 0.92, life: 0.5, age: 0, size: 8, a: 1, fade: 1.5, spr: 'white', c: COL.white, len: 18, rot: Math.random() * 6, vr: 0, flick: false, grow: 0, pull: null }, o);
    this.start();
  }
  // a radial burst of hot sparks (streaks), optionally aimed (dir ± spread)
  sparks(x, y, n, col, o = {}) {
    const sp = o.speed || 520, dir = o.dir ?? 0, spread = o.spread ?? TAU;
    for (let i = 0; i < n; i++) { const a = dir + (Math.random() - 0.5) * spread, v = sp * R(0.35, 1);
      this.emit({ kind: 'spark', x: x + R(-4, 4), y: y + R(-4, 4), vx: Math.cos(a) * v, vy: Math.sin(a) * v, grav: o.grav ?? 520, drag: 0.9, life: R(0.28, o.life || 0.55), size: R(1.4, o.w || 2.6), len: o.len || 26, spr: o.spr || 'gold', c: COL[o.core || 'white'], fade: 1.2 }); }
  }
  dots(x, y, n, spr, o = {}) {
    for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (o.speed || 160) * R(0.2, 1);
      this.emit({ x: x + R(-1, 1) * (o.rx || 0), y: y + R(-1, 1) * (o.ry || 0), vx: Math.cos(a) * v + (o.vx || 0), vy: Math.sin(a) * v + (o.vy || 0), grav: o.grav ?? 0, drag: o.drag ?? 0.93, life: R(0.4, o.life || 0.9), size: R(0.5, 1) * (o.size || 14), spr, flick: !!o.flick, fade: o.fade ?? 1.4, a: o.a ?? 1, grow: o.grow || 0 }); }
  }
  embers(x, y, n, o = {}) { this.dots(x, y, n, o.spr || 'fire', { speed: o.speed || 220, vy: -60, grav: -120, drag: 0.95, life: o.life || 1.1, size: o.size || 11, flick: true, rx: o.rx, ry: o.ry, fade: 1 }); }
  glow(x, y, r, spr, dur = 300, delay = 0, a = 1, grow = 0.6) {
    const im = this.spr[spr]; this.add(delay, dur, (g, k) => { const s = 2 * r * (1 - grow + grow * easeOut(k)); g.globalAlpha = a * (1 - k) ** 2; g.drawImage(im, x - s / 2, y - s / 2, s, s); });
  }
  ring(x, y, r0, r1, w, col, dur = 450, delay = 0, sq = 1, core = true) {
    this.add(delay, dur, (g, k) => { const e = easeOut(k), r = r0 + (r1 - r0) * e, a = (1 - k) ** 1.4;
      g.lineWidth = w * (1 - k * 0.7) * 2.6; g.strokeStyle = `rgba(${col},${0.35 * a})`; g.beginPath(); g.ellipse(x, y, Math.max(1, r), Math.max(1, r * sq), 0, 0, TAU); g.stroke();
      g.lineWidth = w * (1 - k * 0.7); g.strokeStyle = core ? `rgba(255,250,235,${0.9 * a})` : `rgba(${col},${0.9 * a})`; g.stroke(); });
  }
  rays(x, y, n, len, col, dur = 420, delay = 0, w = 7) {
    const a0 = Math.random() * TAU, L = Array.from({ length: n }, () => R(0.6, 1));
    this.add(delay, dur, (g, k) => { const e = easeOut(k), a = (1 - k) ** 1.5; g.fillStyle = `rgba(${col},${0.55 * a})`;
      for (let i = 0; i < n; i++) { const an = a0 + i / n * TAU + k * 0.25, l = len * L[i] * (0.3 + 0.7 * e), ww = w * (1 - k * 0.5), c = Math.cos(an), s = Math.sin(an);
        g.beginPath(); g.moveTo(x - s * ww, y + c * ww); g.lineTo(x + c * l, y + s * l); g.lineTo(x + s * ww, y - c * ww); g.closePath(); g.fill(); } });
  }
  // a crescent slash: sweeps in fast, then thins out from the tail
  slash(x, y, ang, len, w, col, delay = 0, dur = 300, bow = 0.1) {
    const ca = Math.cos(ang), sa = Math.sin(ang), N = 22, L = [], Rt = [];
    this.add(delay, dur, (g, k) => {
      const tin = 0.32, head = easeOut(clamp01(k / tin)), tail = k < tin ? 0 : easeIn(clamp01((k - tin) / (1 - tin)));
      if (head - tail < 0.01) return; L.length = 0; Rt.length = 0;
      for (let i = 0; i <= N; i++) { const u = tail + (head - tail) * i / N, al = (u - 0.5) * len, off = bow * len * (1 - (2 * u - 1) ** 2), px = x + ca * al - sa * off, py = y + sa * al + ca * off, wv = w * Math.sin(Math.PI * i / N) * (1 - tail * 0.7);
        L.push(px - sa * wv, py + ca * wv); Rt.push(px + sa * wv, py - ca * wv); }
      const poly = (sc, style) => { g.fillStyle = style; g.beginPath(); const cx = (i) => i; for (let i = 0; i <= N; i++) { const mx = (L[i * 2] + Rt[i * 2]) / 2, my = (L[i * 2 + 1] + Rt[i * 2 + 1]) / 2; const lx = mx + (L[i * 2] - mx) * sc, ly = my + (L[i * 2 + 1] - my) * sc; i ? g.lineTo(lx, ly) : g.moveTo(lx, ly); }
        for (let i = N; i >= 0; i--) { const mx = (L[i * 2] + Rt[i * 2]) / 2, my = (L[i * 2 + 1] + Rt[i * 2 + 1]) / 2; g.lineTo(mx + (Rt[i * 2] - mx) * sc, my + (Rt[i * 2 + 1] - my) * sc); } g.closePath(); g.fill(); };
      const a = 1 - tail * 0.6; poly(3, `rgba(${col},${0.32 * a})`); poly(1.7, `rgba(${col},${0.75 * a})`); poly(0.7, `rgba(255,255,250,${0.95 * a})`);
    });
  }
  // a beam / bolt between two points; jag > 0 makes it a flickering lightning
  beam(x0, y0, x1, y1, w, col, dur = 320, delay = 0, jag = 0) {
    const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, N = 12;
    this.add(delay, dur, (g, k) => {
      const head = easeOut(clamp01(k / 0.3)), a = k < 0.3 ? 1 : (1 - (k - 0.3) / 0.7) ** 1.3, ww = w * (k < 0.3 ? 0.6 + head * 0.4 : 1 - (k - 0.3) * 0.8);
      g.lineCap = 'round'; g.lineJoin = 'round';
      const path = () => { g.beginPath(); g.moveTo(x0, y0); for (let i = 1; i <= N; i++) { const u = i / N * head, o = i < N || head < 1 ? (Math.random() - 0.5) * jag * Math.sin(Math.PI * u) : 0; g.lineTo(x0 + dx * u + nx * o, y0 + dy * u + ny * o); } };
      path(); g.strokeStyle = `rgba(${col},${0.3 * a})`; g.lineWidth = ww * 3.2; g.stroke(); g.strokeStyle = `rgba(${col},${0.8 * a})`; g.lineWidth = ww * 1.4; g.stroke();
      g.strokeStyle = `rgba(255,255,255,${0.95 * a})`; g.lineWidth = ww * 0.45; g.stroke();
    });
  }
  // a soul wisp: a glowing head with a fading tail on a curved path
  wisp(x0, y0, x1, y1, dur, delay, spr = 'teal', done) {
    const cx = (x0 + x1) / 2 + R(-50, 50), cy = Math.min(y0, y1) - R(40, 90), pt = (e) => { const u = 1 - e; return [u * u * x0 + 2 * u * e * cx + e * e * x1, u * u * y0 + 2 * u * e * cy + e * e * y1]; };
    const im = this.spr[spr];
    this.add(delay, dur, (g, k) => {
      for (let i = 9; i >= 0; i--) { const e = easeIO(clamp01(k - i * 0.022)), [x, y] = pt(e), s = (16 - i * 1.3) * (i ? 1 : 1.25); g.globalAlpha = (1 - i / 10) * (i ? 0.55 : 1); g.drawImage(im, x - s / 2, y - s / 2, s, s); }
      if (Math.random() < 0.35) { const [x, y] = pt(easeIO(k)); this.emit({ x, y, vx: R(-20, 20), vy: R(-30, 10), life: 0.35, size: 6, spr, drag: 0.9 }); }
    }, () => { this.dots(x1, y1, 8, spr, { speed: 90, life: 0.45, size: 12 }); this.glow(x1, y1, 22, spr, 260); done && done(); });
  }
  // a blue shield that cracks and falls apart in two halves
  shieldCrack(x, y, s = 2.2) {
    const crack = [[0, -10], [-2, -5], [2, -1], [-1.5, 3], [1, 6], [0, 10]];
    this.add(0, 640, (g, k) => {
      const ap = easeOut(clamp01(k / 0.14)), cr = clamp01((k - 0.12) / 0.12), sp = clamp01((k - 0.26) / 0.74), a = 1 - easeIn(sp);
      g.globalCompositeOperation = 'lighter';
      const glow = this.spr.blue, gs = 64 * s * (1 + 0.15 * ap); g.globalAlpha = 0.6 * a; g.drawImage(glow, x - gs / 2, y - gs / 2, gs, gs);
      for (const side of [-1, 1]) {
        g.save(); g.globalAlpha = a; g.translate(x + side * sp * 16 * s / 2.2, y + sp * sp * 26); g.rotate(side * sp * 0.45); const sc = s * (1.35 - 0.35 * ap); g.scale(sc / s, sc / s);
        if (cr > 0) { g.beginPath(); g.moveTo(side * 12 * s, -12 * s); crack.forEach(([cx, cy]) => g.lineTo(cx * s, cy * s)); g.lineTo(side * 12 * s, 12 * s); g.closePath(); g.clip(); }
        SHIELD(g, s); g.fillStyle = 'rgba(80,160,255,.38)'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(215,240,255,.95)'; g.stroke();
        g.beginPath(); g.moveTo(0, -6.5 * s); g.lineTo(0, 6 * s); g.moveTo(-4.5 * s, -1 * s); g.lineTo(4.5 * s, -1 * s); g.strokeStyle = 'rgba(190,230,255,.6)'; g.lineWidth = 1.2; g.stroke();
        g.restore();
        if (!cr) break;
      }
      if (cr > 0 && cr < 1 || (sp > 0 && sp < 0.15)) { g.globalAlpha = 1; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 1.6; g.beginPath(); const n = Math.ceil(cr * (crack.length - 1)); crack.slice(0, n + 1).forEach(([cx, cy], i) => (i ? g.lineTo(x + cx * s, y + cy * s) : g.moveTo(x + cx * s, y + cy * s))); g.stroke(); }
    });
    setTimeout(() => { for (let i = 0; i < 10; i++) this.emit({ kind: 'shard', x: x + R(-8, 8), y: y + R(-10, 10), vx: R(-160, 160), vy: R(-200, -40), grav: 700, drag: 0.96, life: R(0.45, 0.7), size: R(2.5, 4.5), c: '170,220,255', vr: R(-14, 14), fade: 1 }); this.sparks(x, y, 8, 'blue', { speed: 260, grav: 300, life: 0.4, core: 'ice' }); }, 170);
  }

  // drop cards still in flight (undo, battle restart)
  cancelFlights() { for (const f of this.flying) { f.cl.remove(); f.done(); } this.flying.clear(); }

  /* ---------- DOM effects ---------- */
  // flash the demon silhouette in a colour; sweep = a light band runs across (shields)
  tintFlash(css, peak = 0.85, dur = 220, sweep = false, at = 0.12) {
    const t = this.tint; this.syncArt(); t.style.background = css; t.style.display = 'block'; this._ta && this._ta.cancel();
    const ta = this._ta = t.animate([{ opacity: 0 }, { opacity: peak, offset: at }, { opacity: peak * 0.55, offset: Math.min(0.9, at + 0.33) }, { opacity: 0 }], { duration: dur, easing: 'ease-out' });
    ta.onfinish = () => { if (this._ta === ta) t.style.display = 'none'; };
    const b = t.firstChild; b.style.display = sweep ? 'block' : 'none';
    if (sweep) b.animate([{ transform: 'translateY(110%) skewY(-18deg)' }, { transform: 'translateY(-110%) skewY(-18deg)' }], { duration: dur * 0.8, easing: 'ease-in-out' });
  }
  // move the demon (and its tint) by keyframes of [dx px, dy px, scale, rot deg]
  demonMove(frames, dur, easing = 'ease-out') {
    if (reduced()) return;
    const kf = frames.map(([x, y, s, r, o]) => { const f = { transform: `translateX(-50%) translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)` }; if (o !== undefined) f.offset = o; return f; });
    for (const el of [this.art, this.tint]) { el._mv && el._mv.cancel(); el._mv = el.animate(kf, { duration: dur, easing }); }
  }
  recoil(k = 1) {
    const sx = (Math.random() < 0.5 ? -1 : 1) * 5 * k;
    this.demonMove([[0, 0, 1, 0, 0], [sx, -9 * k, 0.972, sx * 0.25, 0.14], [-sx * 0.6, 4 * k, 1.012, -sx * 0.12, 0.42], [sx * 0.25, -1.5 * k, 0.998, 0, 0.7], [0, 0, 1, 0, 1]], 420);
  }
  shake(amp = 5, dur = 320) {
    if (reduced()) return;
    const kf = [], n = 7; for (let i = 0; i <= n; i++) { const d = i === n ? 0 : amp * (1 - i / n); kf.push({ transform: `translate(${(Math.random() * 2 - 1) * d}px,${(Math.random() * 2 - 1) * d}px) scale(${1 + 0.006 * amp * (i === n ? 0 : 1)})` }); }
    kf[0].transform = 'none'; this._sh && this._sh.cancel(); this._sh = this.s.animate(kf, { duration: dur, easing: 'linear' });
  }
  jiggle(el, amp = 4, dur = 300) {
    const kf = [{ transform: 'none' }]; for (let i = 1; i < 6; i++) kf.push({ transform: `translate(${(i % 2 ? 1 : -1) * amp * (1 - i / 6)}px,${(Math.random() - 0.5) * amp * 0.5}px)` }); kf.push({ transform: 'none' });
    el._jg && el._jg.cancel(); el._jg = el.animate(kf, { duration: dur });
  }
  vignette(cls = '', dur = 480, peak = 1) {
    const v = this.vig; v.className = 'hitvig ' + cls; v.style.display = 'block'; this._va && this._va.cancel();
    const a = this._va = v.animate([{ opacity: 0 }, { opacity: peak, offset: 0.18 }, { opacity: 0 }], { duration: dur, easing: 'ease-out' }); a.onfinish = () => { if (this._va === a) v.style.display = 'none'; };
  }
  // a big number with a scale pop and a short arc
  num(x, y, text, sub, cls = '', big = false, dir = 0) {
    const el = document.createElement('div'); el.className = 'hitnum ' + cls + (big ? ' big' : ''); el.innerHTML = `<b>${text}</b>` + (sub ? `<small>${sub}</small>` : '');
    this.s.appendChild(el);
    const W = this.s.clientWidth, half = big ? 70 : 52; x = Math.max(half, Math.min(W - half, x));
    const dx = (dir || (Math.random() < 0.5 ? -1 : 1)) * R(22, 38), T = (px, py, s) => `translate(${(x + px).toFixed(1)}px,${(y + py).toFixed(1)}px) translate(-50%,-50%) scale(${s})`;
    const a = el.animate([
      { transform: T(0, 6, 0.25), opacity: 0 },
      { transform: T(dx * 0.18, -16, 1.5), opacity: 1, offset: 0.1 },
      { transform: T(dx * 0.32, -28, 0.92), opacity: 1, offset: 0.22 },
      { transform: T(dx * 0.45, -34, 1.06), opacity: 1, offset: 0.32 },
      { transform: T(dx * 0.75, -38, 1), opacity: 1, offset: 0.68 },
      { transform: T(dx, -22, 0.9), opacity: 0 },
    ], { duration: big ? 1100 : 950, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
    a.onfinish = () => el.remove();
  }
  // the lost part of a health bar: flashes white-yellow, turns red, then drains to the new value
  trail(bar, from, to, inset = 0) {
    if (!(from > to)) return;
    const el = document.createElement('s'); el.className = 'fxtrail'; el.innerHTML = '<u></u>';
    Object.assign(el.style, inset ? { left: `calc(${inset}px + (100% - ${inset * 2}px) * ${to})`, width: `calc((100% - ${inset * 2}px) * ${from - to})`, top: inset + 'px', bottom: inset + 'px' } : { left: to * 100 + '%', width: (from - to) * 100 + '%' });
    bar.appendChild(el);
    el.firstChild.animate([{ opacity: 1 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: 420, fill: 'forwards' });
    const a = el.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(1)', offset: 0.45 }, { transform: 'scaleX(0)' }], { duration: 900, easing: 'cubic-bezier(.5,0,.7,1)', fill: 'forwards' });
    a.onfinish = () => el.remove();
  }
  overlay(parent, cls, dur, box) {
    const el = document.createElement('s'); el.className = cls; if (box) Object.assign(el.style, box); parent.appendChild(el);
    const a = el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: dur, easing: 'ease-out' }); a.onfinish = () => el.remove(); return el;
  }
  // blue shimmer over a bar: a glassy sheet with a light band running along it
  shimmer(bar, host, dur = 820) {
    const sh = this.overlay(bar, 'fxshim', dur); sh.innerHTML = '<u></u>';
    sh.firstChild.animate([{ transform: 'translateX(-120%) skewX(-20deg)' }, { transform: 'translateX(320%) skewX(-20deg)' }], { duration: dur * 0.75, easing: 'ease-in-out', delay: dur * 0.08 });
    this.overlay(host, 'fxshglow', dur, { left: bar.offsetLeft + 'px', top: bar.offsetTop + 'px', width: bar.offsetWidth + 'px', height: bar.offsetHeight + 'px' });
  }
  // a played card flies from the hand to a point, leaving a glowing trail; resolves on arrival
  flyCard(src, tx, ty, spr = 'gold', dur = 300) {
    return new Promise((done) => {
      if (!src) return done();
      const r = src.getBoundingClientRect(), cl = src.cloneNode(true), sr = this.s.getBoundingClientRect();
      cl.className = src.className.replace(/\b(no|focus|blink|dimmed)\b/g, '') + ' flyout';
      Object.assign(cl.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', transform: 'none', margin: 0, zIndex: 90, pointerEvents: 'none', transition: 'none', willChange: 'transform,opacity' });
      document.body.appendChild(cl); const fl = { cl, done }; this.flying.add(fl);
      const x0 = r.left + r.width / 2, y0 = r.top + r.height / 2, X = tx + sr.left, Y = ty + sr.top, cx = (x0 + X) / 2 + (X - x0) * 0.2, cy = Math.min(y0, Y) + (y0 - Y) * 0.05 - 30;
      const pt = (e) => { const u = 1 - e; return [u * u * x0 + 2 * u * e * cx + e * e * X, u * u * y0 + 2 * u * e * cy + e * e * Y]; };
      const rot = (X > x0 ? 1 : -1) * 10, t0 = performance.now(); let lx = x0, ly = y0;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = k < 0.18 ? 0 : easeIn(clamp01((k - 0.18) / 0.82)) * 0.55 + easeIO(clamp01((k - 0.18) / 0.82)) * 0.45, lift = k < 0.18 ? easeOut(k / 0.18) : 1 - clamp01((k - 0.18) / 0.4);
        const [px, py] = pt(e), s = 1 + 0.08 * lift - 0.62 * e;
        cl.style.transform = `translate(${(px - x0).toFixed(1)}px,${(py - y0 - 16 * lift).toFixed(1)}px) rotate(${(rot * e).toFixed(1)}deg) scale(${s.toFixed(3)})`;
        cl.style.opacity = k > 0.88 ? String(1 - (k - 0.88) / 0.12) : '1';
        const p = this.relPt(px, py); const steps = Math.max(1, Math.round(Math.hypot(px - lx, py - ly) / 10));
        for (let i = 0; i < steps; i++) { const q = this.relPt(lx + (px - lx) * i / steps, ly + (py - ly) * i / steps); this.emit({ x: q.x + R(-6, 6), y: q.y + R(-6, 6), vx: R(-20, 20), vy: R(-20, 20), life: R(0.18, 0.32), size: R(14, 22), spr, drag: 0.9 }); }
        lx = px; ly = py;
        if (!cl.isConnected) return;
        if (k < 1) requestAnimationFrame(step); else { cl.remove(); this.flying.delete(fl); done(); }
        void p;
      };
      requestAnimationFrame(step);
      setTimeout(() => { if (cl.isConnected) { cl.remove(); this.flying.delete(fl); done(); } }, dur + 400);   // hidden tab: never hang
    });
  }
}
