// one canvas for every particle; stops drawing when there is nothing to show
import { prefs } from './sys.js';
const P = []; let cv, cx, raf = 0, last = 0, W, H, R, slow = 0, density = (navigator.deviceMemory || 8) < 4 ? .4 : 1, ambient = 0;
const spr = {};
function sprite(c) { if (spr[c]) return spr[c]; const s = document.createElement('canvas'); s.width = s.height = 32; const g = s.getContext('2d'), a = g.createRadialGradient(16, 16, 0, 16, 16, 16); a.addColorStop(0, '#fff'); a.addColorStop(.25, c); a.addColorStop(1, 'transparent'); g.fillStyle = a; g.fillRect(0, 0, 32, 32); return spr[c] = s; }
const size = () => { R = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * R; cv.height = H * R; };
export function mount(el) { cv = el; cx = el.getContext('2d'); size(); addEventListener('resize', size); kick(); }
function kick() { if (!raf && cv && prefs.fx) { last = performance.now(); raf = requestAnimationFrame(step); } }
function step(t) {
  raf = 0; const dt = Math.min(50, t - last) / 16.7; last = t;
  if (dt > 1.9) { if (++slow > 40 && density > .4) density = .4; } else slow = Math.max(0, slow - .2);
  if (ambient && P.length < ambient * density) P.push({ x: Math.random() * W, y: H + 10, vx: (Math.random() - .5) * .3, vy: -.3 - Math.random() * .3, r: 2 + Math.random() * 3, a: .4 + Math.random() * .3, l: 1, d: .0011, c: Math.random() < .7 ? '#9b6bff' : '#ffcf66', g: 0 });
  cx.setTransform(R, 0, 0, R, 0, 0); cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
  for (let i = P.length; i--;) {
    const p = P[i]; p.l -= p.d * dt; if (p.l <= 0 || p.y < -20) { P.splice(i, 1); continue; }
    if (p.pts) { cx.globalAlpha = p.l; cx.strokeStyle = p.c; cx.lineWidth = p.w * 3; cx.globalAlpha = p.l * .3; line(p.pts); cx.strokeStyle = '#f3e9ff'; cx.lineWidth = p.w; cx.globalAlpha = p.l; line(p.pts); continue; }
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; const s = p.r * (p.g ? p.l : 1) * 2.4; cx.globalAlpha = Math.min(1, p.l * 1.4) * p.a; cx.drawImage(sprite(p.c), p.x - s, p.y - s, s * 2, s * 2);
  }
  if (prefs.fx && !document.hidden && (P.length || ambient)) raf = requestAnimationFrame(step); else if (!prefs.fx) cx.clearRect(0, 0, W, H);
}
const line = q => { cx.beginPath(); q.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.stroke(); };
document.addEventListener('visibilitychange', () => !document.hidden && kick());
export const setAmbient = n => { ambient = n; kick(); };
export function burst(x, y, n = 18, c = '#a678ff', v = 4) { if (!prefs.fx) return; for (let i = 0; i < n * density; i++) { const a = Math.random() * 6.28, s = v * (.3 + Math.random()); P.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, r: 2 + Math.random() * 4, a: 1, l: 1, d: .02 + Math.random() * .02, c: Math.random() < .25 ? '#ffd87a' : c, g: .09 }); } kick(); }
export function bolt(x1, y1, x2, y2, c = '#8b5cf6') { if (!prefs.fx) return; const pts = [], n = 9; for (let i = 0; i <= n; i++) { const k = i / n, j = i && i < n ? 1 : 0; pts.push([x1 + (x2 - x1) * k + (Math.random() - .5) * 34 * j, y1 + (y2 - y1) * k + (Math.random() - .5) * 24 * j]); } P.push({ pts, l: 1, d: .045, c, w: 2, y: 0 }); kick(); }
export function refresh() { if (!prefs.fx) P.length = 0; kick(); if (!prefs.fx && cx) cx.clearRect(0, 0, W, H); }
