// settings, Telegram bridge, sound
const KEY = 'sd1';
const tgLang = () => { const l = (window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code || navigator.language || 'en').slice(0, 2); return ['ru', 'uk', 'be', 'kk'].includes(l) ? 'ru' : ['sr', 'hr', 'bs'].includes(l) ? 'sr' : 'en'; };
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch {}
export const prefs = { lang: null, sound: true, haptic: true, fx: !matchMedia('(prefers-reduced-motion: reduce)').matches, deck: 'night', seen: false, guest: null, ...saved };
export function save(p) { Object.assign(prefs, p); try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch {} }
const uuid = () => crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16));
if (!prefs.guest) save({ guest: uuid() });

export const TG = () => window.Telegram?.WebApp;
export async function bootTelegram() {
  // telegram.org is only needed inside Telegram; in a plain browser it must not delay the start
  if (/tgWebApp/.test(location.hash + location.search)) await new Promise(ok => { const s = document.createElement('script'); s.src = 'https://telegram.org/js/telegram-web-app.js'; s.onload = s.onerror = ok; document.head.append(s); setTimeout(ok, 5000); });
  const w = TG(); if (w) { try { w.ready(); w.expand(); w.setHeaderColor?.('#07050c'); w.setBackgroundColor?.('#07050c'); if (w.isVersionAtLeast?.('7.7')) w.disableVerticalSwipes(); if (w.isVersionAtLeast?.('8.0') && ['ios', 'android'].includes(w.platform)) w.requestFullscreen(); } catch {} }
  if (!prefs.lang) prefs.lang = tgLang();
}
export const buzz = k => { if (!prefs.haptic) return; const h = TG()?.HapticFeedback; try { if (h) k === 'win' ? h.notificationOccurred('success') : h.impactOccurred(k); else navigator.vibrate?.({ light: 8, medium: 18, heavy: 35, win: 60 }[k]); } catch {} };

let ac, out;
export function unlock() { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createDynamicsCompressor(); const g = ac.createGain(); g.gain.value = .5; out.connect(g).connect(ac.destination); } catch {} }
function tone(f, d, { type = 'sine', to = f, v = .2, at = 0 } = {}) { const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02); }
function noise(d, { f = 1200, to = f, v = .2, at = 0, q = 1 } = {}) { const t = ac.currentTime + at, n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), w = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; w.type = 'bandpass'; w.Q.value = q; w.frequency.setValueAtTime(f, t); w.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(w).connect(g).connect(out); s.start(t); }
const S = {
  tap: () => tone(620, .07, { to: 820, v: .07 }), pick: () => noise(.09, { f: 2600, to: 4200, v: .12 }),
  play: () => { noise(.28, { f: 500, to: 2400, v: .22 }); tone(110, .4, { to: 70, v: .32, at: .22 }); },
  spell: () => { [392, 523, 659, 988].forEach((f, i) => tone(f, .55, { v: .09, at: i * .06, to: f * 1.01 })); noise(.7, { f: 300, to: 3200, v: .12, q: .6 }); },
  hit: () => { noise(.13, { f: 1900, to: 380, v: .4 }); tone(150, .16, { to: 55, v: .34, type: 'triangle' }); }, big: () => { noise(.3, { f: 900, to: 120, v: .5 }); tone(95, .45, { to: 32, v: .5 }); },
  shield: () => [1250, 1870].forEach((f, i) => tone(f, .35, { v: .08, at: i * .03 })), die: () => { noise(.45, { f: 700, to: 90, v: .28 }); tone(220, .5, { to: 50, v: .16, type: 'sawtooth' }); },
  buff: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .4, { v: .1, at: i * .07 })), heal: () => [660, 880].forEach((f, i) => tone(f, .4, { v: .09, at: i * .09 })), turn: () => { tone(294, .5, { v: .12 }); tone(440, .6, { v: .1, at: .1 }); }, tick: () => tone(980, .05, { v: .05 }),
  win: () => [392, 494, 587, 784, 988].forEach((f, i) => tone(f, 1.1, { v: .13, at: i * .13 })), lose: () => [330, 277, 220, 165].forEach((f, i) => tone(f, 1, { v: .13, at: i * .2, type: 'triangle' })),
};
export const sfx = k => { if (prefs.sound && ac?.state === 'running') try { S[k](); } catch {} };
