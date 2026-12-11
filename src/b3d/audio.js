// Звук боя: процедурный WebAudio, без звуковых файлов.
// Цепочка: голоса -> (сухой бас sfx | эмбиент) + посыл в реверб склепа -> компрессор -> лимитер -> мастер.
// Уважает soundOn() из ../sfx.js: если звук выключен в настройках — молчим и глушим петли.
import { soundOn } from '../sfx.js'

const rnd = (a, b) => a + Math.random() * (b - a)
const pick = a => a[(Math.random() * a.length) | 0]
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export function createAudio(opts = {}) {
  let ctx = null, muted = false, destroyed = false
  let master, comp, limiter, sfxBus, ambBus, ambVerb, verb, verbIn, white, brown, pink
  let lastClack = 0, voices = 0
  const loops = { amb: null, fire: null }
  const want = { amb: false, fire: false }
  const timers = new Set()
  const vol = { master: opts.volume ?? 0.9, amb: opts.ambience ?? 0.035, fire: opts.fire ?? 0.07 }

  const enabled = () => !muted && !destroyed && soundOn()

  // ---------- инициализация ----------
  function init() {
    if (ctx || destroyed) return ctx
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC && !opts.context) return null
    if (opts.context) ctx = opts.context // для проверок: OfflineAudioContext
    else try { ctx = new AC({ latencyHint: 'interactive' }) } catch (e) { try { ctx = new AC() } catch (e2) { return null } }
    master = ctx.createGain(); master.gain.value = enabled() ? vol.master : 0
    // мягкий компрессор, затем жёсткий лимитер — чтобы крит + смерть + кости одновременно не клиппили
    comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 3.5; comp.attack.value = 0.006; comp.release.value = 0.22
    limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -3; limiter.knee.value = 0; limiter.ratio.value = 20; limiter.attack.value = 0.001; limiter.release.value = 0.08
    comp.connect(limiter).connect(master).connect(ctx.destination)
    sfxBus = ctx.createGain(); sfxBus.connect(comp)
    ambBus = ctx.createGain(); ambBus.gain.value = vol.amb; ambBus.connect(comp)
    // реверберация склепа: синтезированный импульс ~2.4 с
    verb = ctx.createConvolver(); verb.buffer = makeImpulse(2.4, 2.6)
    verbIn = ctx.createGain(); verbIn.gain.value = 1
    const verbHp = ctx.createBiquadFilter(); verbHp.type = 'highpass'; verbHp.frequency.value = 140
    const verbOut = ctx.createGain(); verbOut.gain.value = 0.55
    ambVerb = ctx.createGain(); ambVerb.gain.value = vol.amb; ambVerb.connect(verbIn)
    verbIn.connect(verbHp).connect(verb).connect(verbOut).connect(comp)
    white = makeNoise('white', 2); pink = makeNoise('pink', 3); brown = makeNoise('brown', 4)
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    return ctx
  }

  function makeImpulse(sec, decay) {
    const sr = ctx.sampleRate, n = Math.floor(sr * sec), b = ctx.createBuffer(2, n, sr)
    for (let ch = 0; ch < 2; ch++) {
      const x = b.getChannelData(ch); let lp = 0
      // ранние отражения от каменных стен
      const early = [0.011, 0.019, 0.027, 0.041, 0.053, 0.067, 0.083]
      for (const e of early) { const i = Math.floor((e + (ch ? 0.0031 : 0)) * sr); if (i < n) x[i] += rnd(0.25, 0.55) * (Math.random() < 0.5 ? -1 : 1) }
      for (let i = 0; i < n; i++) {
        const t = i / n
        // хвост темнеет со временем: однополюсный ФНЧ с падающим коэффициентом
        const k = 0.65 - 0.55 * t
        lp += k * ((Math.random() * 2 - 1) - lp)
        const fadeIn = Math.min(1, i / (sr * 0.012))
        x[i] += lp * Math.pow(1 - t, decay) * fadeIn * 0.9
      }
    }
    return b
  }

  function makeNoise(kind, sec) {
    const sr = ctx.sampleRate, n = Math.floor(sr * sec), b = ctx.createBuffer(1, n, sr), x = b.getChannelData(0)
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1
      if (kind === 'white') x[i] = w
      else if (kind === 'pink') {
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852
        b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898
        x[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926
      } else { last = (last + 0.02 * w) / 1.02; x[i] = last * 3.5 }
    }
    // сглаживаем стык петли
    const f = Math.min(400, n >> 4)
    for (let i = 0; i < f; i++) { const k = i / f; x[i] = x[i] * k + x[n - f + i] * (1 - k) }
    return b
  }

  // ---------- примитивы ----------
  const now = () => ctx.currentTime
  function out(node, { send = 0.2, pan = 0, bus } = {}) {
    let n = node
    if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); n.connect(p); n = p }
    n.connect(bus || sfxBus)
    if (send > 0) { const s = ctx.createGain(); s.gain.value = send; n.connect(s); s.connect(verbIn) }
    return n
  }
  function env(param, t, a, peak, d, floor = 0.0001) {
    param.cancelScheduledValues(t); param.setValueAtTime(floor, t)
    param.linearRampToValueAtTime(peak, t + a); param.exponentialRampToValueAtTime(floor, t + a + d)
  }
  function noise(buf, t, dur, gainPeak, { a = 0.002, type, f, q = 1, f2, rate = 1 } = {}) {
    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate
    const g = ctx.createGain(); let head = s
    if (type) {
      const flt = ctx.createBiquadFilter(); flt.type = type; flt.frequency.setValueAtTime(f, t); flt.Q.value = q
      if (f2) flt.frequency.exponentialRampToValueAtTime(f2, t + dur)
      s.connect(flt); head = flt
    }
    head.connect(g); env(g.gain, t, a, gainPeak, Math.max(0.005, dur - a))
    s.start(t, Math.random() * (buf.duration - 0.1)); s.stop(t + dur + 0.05)
    track(s, dur)
    return g
  }
  function osc(type, f, t, dur, gainPeak, { a = 0.003, f2, detune = 0 } = {}) {
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur)
    const g = ctx.createGain(); o.connect(g); env(g.gain, t, a, gainPeak, Math.max(0.005, dur - a))
    o.start(t); o.stop(t + dur + 0.05); track(o, dur)
    return g
  }
  // набор неоднородных мод (камень, металл, стекло)
  function modal(t, base, ratios, decays, gainPeak, { send = 0.25, pan = 0, a = 0.001 } = {}) {
    const mix = ctx.createGain(); mix.gain.value = 1
    ratios.forEach((r, i) => {
      const g = osc('sine', base * r * rnd(0.995, 1.005), t, decays[i % decays.length], gainPeak / (1 + i * 0.6), { a })
      g.connect(mix)
    })
    out(mix, { send, pan })
    return mix
  }
  function track(node, dur) {
    voices++
    node.onended = () => { voices--; try { node.disconnect() } catch (e) {} }
  }
  function later(ms, fn) {
    const id = setTimeout(() => { timers.delete(id); fn() }, ms); timers.add(id); return id
  }
  function play(fn) {
    if (!enabled()) return
    if (!init()) return
    sync()
    if (ctx.state !== 'running') ctx.resume().catch(() => {})
    if (voices > 160) return // защита от лавины узлов на слабых устройствах
    try { fn(now() + 0.005) } catch (e) { /* звук не должен ронять игру */ }
  }
  function sync() {
    if (!ctx) return
    const v = enabled() ? vol.master : 0
    master.gain.cancelScheduledValues(now()); master.gain.setTargetAtTime(v, now(), 0.04)
    if (!enabled()) { stopLoop('amb'); stopLoop('fire') }
    else { if (want.amb && !loops.amb) startAmb(); if (want.fire && !loops.fire) startFire() }
  }

  // ---------- звуки ----------
  // стук кости о камень: power 0..1 меняет громкость, яркость и низ
  const STONE = [
    [1, 2.31, 3.87, 5.12],
    [1, 1.73, 2.96, 4.41, 6.2],
    [1, 2.08, 3.41, 4.97],
    [1, 1.59, 2.74, 3.9, 5.6],
  ]
  function clack(power = 0.5, pan = 0) {
    const p = clamp(+power || 0, 0, 1)
    if (p < 0.03) return
    play(t => {
      const tm = performance.now()
      if (tm - lastClack < 22) return // физика может звать десятки раз за кадр
      lastClack = tm
      const v = 0.22 + 0.78 * Math.pow(p, 1.4)
      const bright = 1800 + 4200 * p + rnd(-300, 300)
      // щелчок контакта
      out(noise(white, t, 0.018 + 0.02 * p, v * 2.4, { type: 'bandpass', f: bright, q: 1.4 }) , { send: 0.18 + 0.1 * p, pan })
      // тело кости (кость/смола — высокие моды, короткие)
      modal(t, rnd(1350, 1900) * (0.9 + 0.2 * p), pick(STONE), [0.05, 0.035, 0.025, 0.018, 0.012], v * 0.45, { send: 0.22, pan })
      // каменное основание — глухой низ при сильных ударах
      if (p > 0.35) out(noise(brown, t, 0.06 + 0.05 * p, v * 0.9 * p, { type: 'lowpass', f: 380 + 200 * p }), { send: 0.15, pan })
      if (p > 0.6) out(osc('sine', rnd(150, 190), t, 0.07, v * 0.35, { f2: 90 }), { send: 0.1, pan })
    })
  }

  // шорох-бросок: кости трясутся в ладони и сыплются на камень
  function roll() {
    play(t => {
      const bed = noise(pink, t, 0.55, 0.3, { a: 0.06, type: 'bandpass', f: 2600, q: 0.7, f2: 1400 })
      out(bed, { send: 0.2 })
      const n = 11 + ((Math.random() * 5) | 0)
      for (let i = 0; i < n; i++) {
        const tt = t + i * rnd(0.028, 0.05) + rnd(0, 0.015), k = 1 - i / n
        out(noise(white, tt, 0.012, 0.3 + 0.3 * k * Math.random(), { type: 'bandpass', f: rnd(2400, 5200), q: 2.5 }), { send: 0.15, pan: rnd(-0.3, 0.3) })
        if (Math.random() < 0.45) modal(tt, rnd(1700, 2400), pick(STONE), [0.02, 0.014, 0.01], 0.07, { send: 0.12, pan: rnd(-0.3, 0.3) })
      }
    })
  }

  // полёт кости в гнездо + щелчок посадки
  function toSlot(delay = 0.3) {
    play(t => {
      out(noise(pink, t, delay + 0.05, 0.12, { a: delay * 0.7, type: 'bandpass', f: 600, q: 1.6, f2: 2600 }), { send: 0.25 })
      const tl = t + delay
      out(noise(white, tl, 0.02, 0.32, { type: 'bandpass', f: 3200, q: 1.2 }), { send: 0.25 })
      modal(tl, 1250, [1, 2.4, 3.9], [0.07, 0.04, 0.025], 0.09, { send: 0.3 })
      out(osc('sine', 210, tl, 0.09, 0.3, { f2: 110 }), { send: 0.15 })
      // гнездо принимает кость — короткое глухое «тук» камня
      out(noise(brown, tl + 0.004, 0.07, 0.35, { type: 'lowpass', f: 500 }), { send: 0.15 })
    })
  }

  // удар: глухой + металл; крит — тяжелее, со звоном
  let shaper = null
  function getShaper() {
    if (shaper) return shaper
    const n = 1024, c = new Float32Array(n)
    for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(x * 2.5) }
    shaper = c; return c
  }
  function hit(crit = false) {
    play(t => {
      const k = crit ? 1.35 : 1
      // глухой удар по телу: низ с падением высоты + сжатый шум
      const body = ctx.createGain(); body.gain.value = 1
      osc('sine', crit ? 120 : 150, t, crit ? 0.42 : 0.28, 0.75 * k, { f2: crit ? 36 : 48 }).connect(body)
      osc('triangle', crit ? 80 : 95, t, 0.2, 0.25 * k, { f2: 40 }).connect(body)
      noise(brown, t, crit ? 0.3 : 0.2, 0.9 * k, { type: 'lowpass', f: 900, f2: 180 }).connect(body)
      const ws = ctx.createWaveShaper(); ws.curve = getShaper(); ws.oversample = '2x'
      body.connect(ws); out(ws, { send: crit ? 0.35 : 0.2 })
      // хлёсткая атака
      out(noise(white, t, 0.04, 0.35 * k, { type: 'highpass', f: 2200 }), { send: 0.25 })
      // металл (клинок/доспех): неоднородные моды
      modal(t + 0.004, crit ? 410 : 520, [1, 2.76, 5.4, 8.93, 13.3], crit ? [0.9, 0.7, 0.5, 0.35, 0.2] : [0.35, 0.25, 0.18, 0.12, 0.08], crit ? 0.11 : 0.07, { send: crit ? 0.5 : 0.3 })
      if (crit) {
        // звон и тяжёлый суб
        modal(t + 0.02, 1318, [1, 2.01, 2.99, 4.2], [1.6, 1.1, 0.7, 0.4], 0.05, { send: 0.7 })
        out(osc('sine', 55, t, 0.6, 0.5, { f2: 30 }), { send: 0.1 })
        out(noise(pink, t + 0.03, 0.5, 0.12, { type: 'bandpass', f: 5000, q: 0.8, f2: 1800 }), { send: 0.5 })
      }
    })
  }

  // лечение: мягкий хор-шиммер
  function heal() {
    play(t => {
      const chord = [440, 554.37, 659.25, 880, 1108.7]
      chord.forEach((f, i) => {
        for (const d of [-9, 0, 8]) {
          const st = t + i * 0.06
          const g = osc(i % 2 ? 'sine' : 'triangle', f, st, 1.5, 0.028, { a: 0.35, detune: d + rnd(-3, 3) })
          const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200
          g.connect(lp); out(lp, { send: 0.75, pan: (i - 2) * 0.18 })
        }
      })
      // искры-шиммер
      out(noise(white, t + 0.1, 1.2, 0.05, { a: 0.4, type: 'bandpass', f: 6000, q: 3, f2: 9000 }), { send: 0.8 })
      for (let i = 0; i < 6; i++) out(osc('sine', rnd(1700, 3400), t + 0.15 + i * rnd(0.08, 0.14), 0.35, 0.025, { a: 0.01 }), { send: 0.9, pan: rnd(-0.6, 0.6) })
    })
  }

  // щит: стеклянный звон + мягкая подложка
  function shield() {
    play(t => {
      modal(t, 1568, [1, 1.504, 2.17, 2.993, 4.12], [1.4, 1.1, 0.8, 0.5, 0.3], 0.08, { send: 0.6, a: 0.002 })
      modal(t + 0.004, 1574, [1, 2.17], [1.2, 0.6], 0.04, { send: 0.6, pan: 0.2 }) // биение
      out(noise(white, t, 0.03, 0.12, { type: 'highpass', f: 5000 }), { send: 0.4 })
      out(osc('sine', 196, t, 0.7, 0.14, { a: 0.08, f2: 262 }), { send: 0.3 })
    })
  }

  // яд: бульканье
  function poison() {
    play(t => {
      out(noise(brown, t, 0.9, 0.3, { a: 0.1, type: 'lowpass', f: 420, q: 4, f2: 260 }), { send: 0.25 })
      const n = 9
      for (let i = 0; i < n; i++) {
        const tt = t + rnd(0, 0.8), f = rnd(260, 620), d = rnd(0.04, 0.09)
        out(osc('sine', f, tt, d, rnd(0.08, 0.16), { a: 0.004, f2: f * rnd(1.8, 2.6) }), { send: 0.3, pan: rnd(-0.4, 0.4) })
      }
      out(osc('sawtooth', 70, t, 0.8, 0.04, { a: 0.1, f2: 55 }), { send: 0.1 })
    })
  }

  // смерть врага: низкий провал + пепел-шум
  function death() {
    play(t => {
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(120, t + 1.4)
      osc('sawtooth', 130, t, 1.5, 0.22, { a: 0.02, f2: 32 }).connect(lp)
      osc('sawtooth', 131.5, t, 1.5, 0.18, { a: 0.02, f2: 31 }).connect(lp)
      out(lp, { send: 0.45 })
      out(osc('sine', 70, t, 1.3, 0.5, { a: 0.01, f2: 26 }), { send: 0.1 })
      // пепел: шипение с опадающим спектром
      out(noise(pink, t + 0.15, 1.8, 0.16, { a: 0.25, type: 'bandpass', f: 4200, q: 0.6, f2: 700 }), { send: 0.6 })
      for (let i = 0; i < 10; i++) out(noise(white, t + 0.2 + rnd(0, 1.3), 0.012, rnd(0.03, 0.08), { type: 'highpass', f: 4000 }), { send: 0.5, pan: rnd(-0.7, 0.7) })
      out(noise(brown, t, 0.5, 0.6, { type: 'lowpass', f: 300 }), { send: 0.3 })
    })
  }

  // переворот карты
  function card() {
    play(t => {
      out(noise(pink, t, 0.1, 0.18, { a: 0.03, type: 'bandpass', f: 1800, q: 0.9, f2: 4200 }), { send: 0.12 })
      out(noise(white, t + 0.09, 0.025, 0.2, { type: 'bandpass', f: 2600, q: 1.1 }), { send: 0.15 })
      out(osc('sine', 320, t + 0.09, 0.05, 0.08, { f2: 180 }), { send: 0.05 })
    })
  }

  // клик кнопки: тихий костяной щелчок
  function click() {
    play(t => {
      out(noise(white, t, 0.012, 0.9, { type: 'bandpass', f: 3800, q: 2 }), { send: 0.05 })
      modal(t, 1650, [1, 2.7], [0.03, 0.015], 0.3, { send: 0.08 })
    })
  }

  // ---------- петли ----------
  function startAmb() {
    if (loops.amb || !enabled() || !init()) return
    const t = now(), g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1, t + 2.5)
    g.connect(ambBus)
    const nodes = []
    // низкий дрон: две пилы через узкий ФНЧ + медленное дыхание фильтра
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 170; lp.Q.value = 2.5; lp.connect(g)
    for (const [f, d] of [[55, -6], [55, 7], [82.4, 3], [41.2, 0]]) {
      const o = ctx.createOscillator(); o.type = f < 50 ? 'sine' : 'sawtooth'; o.frequency.value = f; o.detune.value = d
      const og = ctx.createGain(); og.gain.value = f < 50 ? 0.5 : 0.22
      o.connect(og).connect(lp); o.start(t); nodes.push(o)
    }
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; const lfoG = ctx.createGain(); lfoG.gain.value = 70
    lfo.connect(lfoG).connect(lp.frequency); lfo.start(t); nodes.push(lfo)
    // сквозняк по коридорам: коричневый шум с медленной громкостью
    const w = ctx.createBufferSource(); w.buffer = brown; w.loop = true
    const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 380; wf.Q.value = 0.6
    const wg = ctx.createGain(); wg.gain.value = 0.25
    const wl = ctx.createOscillator(); wl.frequency.value = 0.045; const wlg = ctx.createGain(); wlg.gain.value = 0.15
    wl.connect(wlg).connect(wg.gain)
    w.connect(wf).connect(wg).connect(g); w.start(t); wl.start(t); nodes.push(w, wl)
    const send = ctx.createGain(); send.gain.value = 0.4; wg.connect(send).connect(ambVerb)
    const L = { g, nodes, drip: 0 }
    loops.amb = L
    const drip = () => {
      if (loops.amb !== L) return
      if (enabled()) {
        const tt = now() + 0.01, f = rnd(900, 1500)
        const dg = osc('sine', f, tt, 0.07, rnd(0.25, 0.45), { a: 0.002, f2: f * rnd(1.6, 2.2) })
        const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null
        if (p) { p.pan.value = rnd(-0.8, 0.8); dg.connect(p) }
        const s = ctx.createGain(); s.gain.value = 1.6; (p || dg).connect(s).connect(ambVerb); (p || dg).connect(g)
      }
      L.drip = later(rnd(2600, 8500), drip)
    }
    L.drip = later(rnd(1200, 3000), drip)
  }

  function startFire() {
    if (loops.fire || !enabled() || !init()) return
    const t = now(), g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol.fire, t + 0.8)
    g.connect(sfxBus)
    const s = ctx.createGain(); s.gain.value = 0.25; g.connect(s).connect(verbIn)
    // ровный рёв пламени
    const r = ctx.createBufferSource(); r.buffer = brown; r.loop = true
    const rf = ctx.createBiquadFilter(); rf.type = 'lowpass'; rf.frequency.value = 650
    const rg = ctx.createGain(); rg.gain.value = 0.55
    const fl = ctx.createOscillator(); fl.frequency.value = 0.9; const flg = ctx.createGain(); flg.gain.value = 0.18
    fl.connect(flg).connect(rg.gain)
    r.connect(rf).connect(rg).connect(g); r.start(t); fl.start(t)
    const h = ctx.createBufferSource(); h.buffer = pink; h.loop = true
    const hf = ctx.createBiquadFilter(); hf.type = 'bandpass'; hf.frequency.value = 2200; hf.Q.value = 0.5
    const hg = ctx.createGain(); hg.gain.value = 0.05
    h.connect(hf).connect(hg).connect(g); h.start(t)
    const L = { g, nodes: [r, fl, h], tm: 0 }
    loops.fire = L
    const crackle = () => {
      if (loops.fire !== L) return
      if (enabled()) {
        const tt = now() + 0.005, burst = Math.random() < 0.25 ? 3 : 1
        for (let i = 0; i < burst; i++) {
          const ti = tt + i * rnd(0.008, 0.03)
          const src = ctx.createBufferSource(); src.buffer = white
          const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = rnd(1500, 6500); f.Q.value = rnd(1, 4)
          const cg = ctx.createGain(); env(cg.gain, ti, 0.0008, rnd(0.15, 0.6), rnd(0.006, 0.02))
          src.connect(f).connect(cg).connect(g); src.start(ti, Math.random()); src.stop(ti + 0.05); track(src)
        }
      }
      L.tm = later(-Math.log(1 - Math.random()) * 90 + 15, crackle) // пуассон ~10/с
    }
    crackle()
  }

  function stopLoop(k) {
    const L = loops[k]; if (!L) return
    loops[k] = null
    clearTimeout(L.drip); clearTimeout(L.tm); timers.delete(L.drip); timers.delete(L.tm)
    if (!ctx) return
    const t = now()
    L.g.gain.cancelScheduledValues(t); L.g.gain.setValueAtTime(Math.max(0.0001, L.g.gain.value), t); L.g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6)
    for (const n of L.nodes) { try { n.stop(t + 0.7) } catch (e) {} }
    setTimeout(() => { try { L.g.disconnect() } catch (e) {} }, 900)
  }

  function ambience(on = true) { want.amb = !!on; if (on) { if (enabled() && init()) { sync(); startAmb() } } else stopLoop('amb') }
  function fire(on = true) { want.fire = !!on; if (on) { if (enabled() && init()) { sync(); startFire() } } else stopLoop('fire') }

  function setMuted(b) { muted = !!b; sync() }

  // iOS / Telegram: контекст оживает только из жеста пользователя
  function unlock() {
    if (destroyed) return
    if (!init()) return
    try {
      const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0)
    } catch (e) {}
    if (ctx.state !== 'running') ctx.resume().catch(() => {})
    sync()
  }
  const onGesture = () => { unlock(); if (ctx && ctx.state === 'running') detachGesture() }
  const EV = ['pointerdown', 'touchend', 'keydown', 'click']
  function detachGesture() { for (const e of EV) window.removeEventListener(e, onGesture, true) }
  if (typeof window !== 'undefined' && opts.autoUnlock !== false) for (const e of EV) window.addEventListener(e, onGesture, true)
  // вкладка скрыта — глушим, чтобы гул не играл в фоне Telegram
  const onVis = () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else if (enabled()) ctx.resume().catch(() => {}) }
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVis)
  // настройки звука могут смениться в меню — подхватываем
  let lastEn = null
  const poll = setInterval(() => { if (ctx) { const v = enabled(); if (v !== lastEn) { lastEn = v; sync() } } }, 600)

  function destroy() {
    stopLoop('amb'); stopLoop('fire'); destroyed = true
    clearInterval(poll); detachGesture(); document.removeEventListener('visibilitychange', onVis)
    for (const id of timers) clearTimeout(id); timers.clear()
    if (ctx) { const c = ctx; setTimeout(() => c.close().catch(() => {}), 800) }
  }

  return {
    clack, roll, toSlot, hit, heal, shield, poison, death, card, click, ambience, fire, setMuted, unlock, destroy,
    get ctx() { return ctx }, get voices() { return voices }, get muted() { return muted },
  }
}
