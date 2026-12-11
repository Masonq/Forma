// Living battle background: clouds drift behind the window, candle flames flicker, smoke curls slowly around the demon's feet.
// Two canvases: one between the background picture and the demon, one just in front of the demon (smoke).
const BG = { w: 864, h: 1536 };
// candle flames found in bg_battle.webp (x, y, height) — shelf candles and the two tall candles
const FLAMES = [[36, 668, 50], [823, 674, 50], [40, 445, 15], [76, 459, 11], [844, 475, 12], [98, 480, 11], [117, 498, 12], [811, 499, 10],
  [216, 562, 9], [173, 540, 9], [791, 512, 8], [826, 513, 6], [191, 554, 7], [580, 477, 7], [45, 451, 4], [79, 466, 5], [115, 505, 4], [310, 540, 4]];
const WIN = { x: 46, y: 6, w: 256, h: 330 };   // window with the moon (mask covers the glass only)

const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

export class Ambient {
  constructor(screen, back, front, demon) {
    this.s = screen; this.b = back; this.f = front; this.demon = demon;
    this.bx = back.getContext('2d'); this.fx = front.getContext('2d');
    this.t = 0; this.last = performance.now(); this.smoke = [];
    this.rnd = FLAMES.map(() => ({ a: Math.random() * 100, b: Math.random() * 100 }));
    Promise.all([load('assets/clouds.png'), load('assets/smoke.png'), load('assets/win_mask.png')]).then(([c, s, m]) => {
      this.clouds = c; this.puff = s; this.mask = m;
      if (m) { this.win = document.createElement('canvas'); this.win.width = WIN.w; this.win.height = WIN.h; }
      this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
    });
  }
  fit() {
    const r = this.s.getBoundingClientRect(), dpr = Math.min(1.5, devicePixelRatio || 1);
    for (const c of [this.b, this.f]) { const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } }
    const k = Math.max(r.width / BG.w, r.height / BG.h);   // the background is drawn with background-size: cover
    this.map = { k: k * dpr, ox: (r.width - BG.w * k) / 2 * dpr, oy: (r.height - BG.h * k) / 2 * dpr, dpr, W: r.width, H: r.height, top: r.top, left: r.left };
  }
  loop(now) {
    requestAnimationFrame(this.loop);
    if (!this.s.classList.contains('on') || document.hidden) { this.last = now; return; }
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    this.fit(); this.drawBack(); this.drawFront(dt);
  }
  // noise-like flicker built from a few incommensurate sines: natural, never repeating visibly
  flick(i, sp) { const r = this.rnd[i], t = this.t * sp; return 0.5 + 0.22 * Math.sin(t * 7.3 + r.a) + 0.16 * Math.sin(t * 13.1 + r.b) + 0.12 * Math.sin(t * 23.7 + r.a * 0.7); }
  drawBack() {
    const g = this.bx, M = this.map; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.b.width, this.b.height);
    // clouds through the window glass
    if (this.clouds && this.mask) {
      const w = this.win.getContext('2d'); w.globalCompositeOperation = 'source-over'; w.clearRect(0, 0, WIN.w, WIN.h);
      const cw = this.clouds.width, off = (this.t * 6) % cw;   // ~6 px per second: slow drift
      w.globalAlpha = 1; for (let x = -off; x < WIN.w; x += cw) for (let y = -40; y < WIN.h; y += this.clouds.height) w.drawImage(this.clouds, x, y);
      w.globalAlpha = 0.6; const off2 = (this.t * 3.5) % cw; for (let x = -off2 - 120; x < WIN.w; x += cw) w.drawImage(this.clouds, x, 90, cw, this.clouds.height * 0.8);
      w.globalAlpha = 1; w.globalCompositeOperation = 'destination-in'; w.drawImage(this.mask, 0, 0, WIN.w, WIN.h);
      g.globalAlpha = 0.42; g.globalCompositeOperation = 'screen';
      g.drawImage(this.win, M.ox + WIN.x * M.k, M.oy + WIN.y * M.k, WIN.w * M.k, WIN.h * M.k);
    }
    // candle flames: a warm halo that breathes and a flame tongue that sways over the painted flame
    g.globalCompositeOperation = 'lighter';
    FLAMES.forEach(([x, y, h], i) => {
      const f = this.flick(i, 1), sx = M.ox + x * M.k, sy = M.oy + y * M.k, hh = Math.max(5, h) * M.k;
      const R = hh * (h > 30 ? 2.6 : 4.2) * (0.85 + f * 0.3);
      const halo = g.createRadialGradient(sx, sy, 0, sx, sy, R);
      halo.addColorStop(0, `rgba(255,190,90,${0.22 + f * 0.18})`); halo.addColorStop(0.4, `rgba(255,130,40,${0.07 + f * 0.06})`); halo.addColorStop(1, 'rgba(255,100,20,0)');
      g.globalAlpha = 1; g.fillStyle = halo; g.beginPath(); g.arc(sx, sy, R, 0, 6.283); g.fill();
      const sway = (Math.sin(this.t * 3.1 + this.rnd[i].a) * 0.6 + Math.sin(this.t * 7.7 + this.rnd[i].b) * 0.4) * hh * 0.12;
      const fh = hh * (0.85 + f * 0.35), fw = Math.max(1.6 * M.dpr, hh * 0.32);
      g.save(); g.translate(sx, sy + hh * 0.25); g.transform(1, 0, sway / fh, 1, 0, 0);
      const tongue = g.createRadialGradient(0, -fh * 0.15, 0, 0, -fh * 0.15, fh * 0.75);
      tongue.addColorStop(0, `rgba(255,245,210,${0.35 + f * 0.3})`); tongue.addColorStop(0.45, `rgba(255,170,60,${0.18 + f * 0.15})`); tongue.addColorStop(1, 'rgba(255,120,30,0)');
      g.fillStyle = tongue; g.beginPath(); g.ellipse(0, -fh * 0.3, fw, fh * 0.75, 0, 0, 6.283); g.fill(); g.restore();
    });
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  }
  drawFront(dt) {
    const g = this.fx, M = this.map; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.f.width, this.f.height);
    if (!this.puff) return;
    // the demon's feet: bottom part of the demon picture
    const r = this.demon.getBoundingClientRect(); if (!r.width) return;
    const cx = (r.left + r.width / 2 - M.left) * M.dpr, base = (r.bottom - M.top - r.height * 0.1) * M.dpr, span = r.width * 0.42 * M.dpr, S = M.dpr;
    while (this.smoke.length < 16) {
      const p = { x: cx + (Math.random() * 2 - 1) * span, y: base + (Math.random() - 0.3) * 40 * S, vx: (Math.random() * 2 - 1) * 7 * S, vy: -(2 + Math.random() * 4) * S,
        s: (110 + Math.random() * 150) * S, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.08, life: 11 + Math.random() * 8, age: this.t < 0.3 ? Math.random() * 9 : 0, a: 0.1 + Math.random() * 0.12 };
      this.smoke.push(p);
    }
    for (const p of this.smoke) {
      p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.s += 4 * S * dt;
      const k = p.age / p.life, fade = Math.min(1, k * 4) * Math.min(1, (1 - k) * 3);
      g.globalAlpha = Math.max(0, p.a * fade); g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.drawImage(this.puff, -p.s / 2, -p.s / 2, p.s, p.s * 0.7); g.restore();
    }
    this.smoke = this.smoke.filter((p) => p.age < p.life);
    g.globalAlpha = 1;
  }
}
