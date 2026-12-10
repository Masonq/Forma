// Tiny WebAudio synth: no audio files to load.
let ctx, on = (() => { try { return localStorage.getItem('kd_snd') !== '0' } catch (e) { return true } })()
export const soundOn = () => on
export function setSound(v) { on = v; try { localStorage.setItem('kd_snd', v ? '1' : '0') } catch (e) {} }
function ac() { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)() } catch (e) { return null } } if (ctx.state === 'suspended') ctx.resume(); return ctx }
function tone(f, d = .12, type = 'sine', v = .15, when = 0, slide = 0) {
  const a = on && ac(); if (!a) return
  const t0 = a.currentTime + when, o = a.createOscillator(), g = a.createGain()
  o.type = type; o.frequency.setValueAtTime(f, t0); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t0 + d)
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .01); g.gain.exponentialRampToValueAtTime(.0005, t0 + d)
  o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + d + .02)
}
function noise(d = .08, v = .12, when = 0, hp = 1500) {
  const a = on && ac(); if (!a) return
  const t0 = a.currentTime + when, b = a.createBuffer(1, a.sampleRate * d, a.sampleRate), x = b.getChannelData(0)
  for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length)
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain()
  f.type = 'highpass'; f.frequency.value = hp; g.gain.value = v; s.buffer = b; s.connect(f).connect(g).connect(a.destination); s.start(t0)
}
export const sfx = {
  tap: () => tone(660, .05, 'triangle', .06),
  dice: () => { for (let i = 0; i < 7; i++) noise(.04, .1, i * .07 + Math.random() * .03, 2500) },
  hop: () => tone(520 + Math.random() * 60, .07, 'triangle', .07),
  coin: () => { tone(1320, .08, 'square', .05); tone(1760, .14, 'square', .05, .06) },
  big: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, 'triangle', .09, i * .08)),
  boom: () => { noise(.35, .25, 0, 200); tone(90, .4, 'sawtooth', .12, 0, -50) },
  shield: () => tone(300, .3, 'sine', .12, 0, 500),
  safe: () => { tone(200, .06, 'square', .06); tone(160, .08, 'square', .05, .05) },
  build: () => { tone(392, .1, 'triangle', .08); tone(587, .18, 'triangle', .08, .08) },
  clack: (v = .5) => { noise(.03, .05 + .12 * v, 0, 1800 + Math.random() * 1500); tone(900 + Math.random() * 500, .03, 'square', .02 + .03 * v) },
  fail: () => tone(220, .25, 'sawtooth', .07, 0, -90),
}
