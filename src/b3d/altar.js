// Stone altar in the middle of the crypt: a round drum of old stone with an oval bowl on top where the dice roll,
// and three niches cut along the front edge (attack, guard, resource). All textures are painted procedurally on canvas.
import * as THREE from 'three'
import * as CANNON from 'cannon-es'

// ---------------- geometry constants (world units; the bowl floor is y = 0) ----------------
export const ALTAR = {
  R: 3.0,            // drum radius
  RIM: 0.5,          // top surface height
  FLOOR: -1.5,       // crypt floor
  bowl: { cx: 0, cz: -0.38, a: 2.12, b: 1.12, n: 3.4 },   // superellipse |x/a|^n + |z/b|^n = 1
  SLOT: 0.78, SLOT_DEPTH: 0.25, SLOT_R: 1.92, SLOT_ANG: [-0.53, 0, 0.53],
  SLOT_COL: ['#c7313b', '#7fa6c9', '#c79bff'],
}
ALTAR.slots = ALTAR.SLOT_ANG.map(t => ({ x: ALTAR.SLOT_R * Math.sin(t), z: ALTAR.SLOT_R * Math.cos(t), rot: t, y: ALTAR.RIM - ALTAR.SLOT_DEPTH }))

// ---------------- procedural texture toolkit ----------------
export function rng(seed = 1) { let s = seed >>> 0 || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296) }
export function canvas(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
// tileable value-noise fbm, w×h floats in 0..1
export function fbm(w, h, { cell = 32, oct = 5, gain = 0.5, seed = 1 } = {}) {
  const out = new Float32Array(w * h); let amp = 1, tot = 0, cs = cell
  const r = rng(seed)
  for (let o = 0; o < oct; o++) {
    const gx = Math.max(1, Math.round(w / cs)), gy = Math.max(1, Math.round(h / cs)), L = new Float32Array(gx * gy)
    for (let i = 0; i < L.length; i++) L[i] = r()
    const sx = gx / w, sy = gy / h
    for (let y = 0; y < h; y++) {
      const fy = y * sy, iy = Math.floor(fy), ty = fy - iy, uy = ty * ty * (3 - 2 * ty), y0 = (iy % gy) * gx, y1 = ((iy + 1) % gy) * gx
      for (let x = 0; x < w; x++) {
        const fx = x * sx, ix = Math.floor(fx), tx = fx - ix, ux = tx * tx * (3 - 2 * tx), x0 = ix % gx, x1 = (ix + 1) % gx
        const a = L[y0 + x0] + (L[y0 + x1] - L[y0 + x0]) * ux, b = L[y1 + x0] + (L[y1 + x1] - L[y1 + x0]) * ux
        out[y * w + x] += (a + (b - a) * uy) * amp
      }
    }
    tot += amp; amp *= gain; cs = Math.max(1, cs / 2)
  }
  for (let i = 0; i < out.length; i++) out[i] /= tot
  return out
}
export function floatsToCanvas(F, w, h, map) {
  const c = canvas(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data
  for (let i = 0; i < F.length; i++) { const [r, gg, b] = map(F[i], i); d[i * 4] = r; d[i * 4 + 1] = gg; d[i * 4 + 2] = b; d[i * 4 + 3] = 255 }
  g.putImageData(im, 0, 0); return c
}
// greyscale height canvas -> tangent-space normal canvas (wraps at edges)
export function normalFromHeight(hc, strength = 2) {
  const w = hc.width, h = hc.height, src = hc.getContext('2d').getImageData(0, 0, w, h).data
  const H = new Float32Array(w * h); for (let i = 0; i < H.length; i++) H[i] = src[i * 4] / 255
  const c = canvas(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const l = H[y * w + (x + w - 1) % w], r = H[y * w + (x + 1) % w], u = H[((y + h - 1) % h) * w + x], dn = H[((y + 1) % h) * w + x]
    let nx = (l - r) * strength, ny = (dn - u) * strength, nz = 1; const k = 1 / Math.hypot(nx, ny, nz)
    const i = (y * w + x) * 4; d[i] = (nx * k * .5 + .5) * 255; d[i + 1] = (ny * k * .5 + .5) * 255; d[i + 2] = (nz * k * .5 + .5) * 255; d[i + 3] = 255
  }
  g.putImageData(im, 0, 0); return c
}
export function tex(c, { srgb = false, rep = null, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = aniso; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]) }
  return t
}
const mix = (a, b, k) => a + (b - a) * k
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]
// draw a wandering crack on both colour and height canvases
function crack(gs, r, x, y, len, w0, seg = 10) {
  let a = r() * Math.PI * 2; const pts = [[x, y]]
  for (let k = 0; k < len; k++) { a += (r() - .5) * 1.1; x += Math.cos(a) * seg; y += Math.sin(a) * seg; pts.push([x, y]) }
  for (const [g, col, wk] of gs) {
    g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'
    for (let i = 1; i < pts.length; i++) { g.lineWidth = Math.max(.6, w0 * wk * (1 - i / pts.length * .7)); g.beginPath(); g.moveTo(...pts[i - 1]); g.lineTo(...pts[i]); g.stroke() }
  }
  return pts
}

// Generic tileable stone: colour, normal and roughness canvases
export function stoneSet(size = 512, { seed = 3, base = '#3a3540', dark = '#1b1720', light = '#4a4450', cracks = 14, moss = 0, rough = [.86, .98], blocks = 0 } = {}) {
  const r = rng(seed), F = fbm(size, size, { cell: size / 4, oct: 6, seed }), G = fbm(size, size, { cell: size / 16, oct: 4, seed: seed + 9 })
  const M = moss ? fbm(size, size, { cell: size / 6, oct: 4, seed: seed + 17 }) : null
  const B = hex(base), D = hex(dark), L = hex(light), MO = hex('#2c3a24')
  const col = floatsToCanvas(F, size, size, (v, i) => {
    const k = Math.min(1, Math.max(0, (v - .3) * 1.8 + (G[i] - .5) * .5))
    let c = k < .5 ? D.map((d, j) => mix(d, B[j], k * 2)) : B.map((b, j) => mix(b, L[j], (k - .5) * 2))
    if (M) { const m = Math.max(0, (M[i] - (1 - moss)) * 6) * (1 - k * .5); c = c.map((x, j) => mix(x, MO[j], Math.min(.85, m))) }
    return c
  })
  const hgt = floatsToCanvas(F, size, size, (v, i) => { const h = (v * .7 + G[i] * .3) * 255; return [h, h, h] })
  const g = col.getContext('2d'), hg = hgt.getContext('2d')
  if (blocks) {   // masonry courses
    const rows = blocks, rh = size / rows
    for (let y = 0; y < rows; y++) {
      const n = 2 + (y % 2), off = (y % 2) * size / n / 2
      for (const [gg, cc, w] of [[g, 'rgba(10,8,14,.75)', 3], [hg, 'rgb(20,20,20)', 4]]) {
        gg.strokeStyle = cc; gg.lineWidth = w; gg.beginPath(); gg.moveTo(0, y * rh); gg.lineTo(size, y * rh)
        for (let i = 0; i <= n; i++) { const x = (off + i * size / n) % size; gg.moveTo(x, y * rh); gg.lineTo(x, (y + 1) * rh) }
        gg.stroke()
      }
    }
  }
  for (let i = 0; i < cracks; i++) crack([[g, 'rgba(13,10,16,.85)', 1], [hg, 'rgb(15,15,15)', 1.6]], r, r() * size, r() * size, 6 + r() * 12, 1 + r() * 2.2, size / 60)
  for (let i = 0; i < size * size / 260; i++) {   // pits and grain
    const x = r() * size, y = r() * size, s = .5 + r() * 1.6, d = r() < .6
    g.fillStyle = d ? `rgba(8,6,12,${.15 + r() * .25})` : `rgba(140,128,130,${.05 + r() * .08})`; g.fillRect(x, y, s, s)
    if (d) { hg.fillStyle = 'rgba(0,0,0,.5)'; hg.fillRect(x, y, s, s) }
  }
  const nor = normalFromHeight(hgt, 3.2)
  const rgh = floatsToCanvas(G, size, size, v => { const x = mix(rough[0], rough[1], v) * 255; return [x, x, x] })
  return { col, nor, rgh, hgt }
}

// ---------------- shapes ----------------
function superPts(cx, cz, a, b, n, N = 96) {
  const p = []
  for (let i = 0; i < N; i++) {
    const t = i / N * Math.PI * 2, c = Math.cos(t), s = Math.sin(t)
    p.push([cx + a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), cz + b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n)])
  }
  return p
}
function roundSquare(x, z, half, rad, rot, seg = 5) {
  const p = [], c = Math.cos(rot), s = Math.sin(rot), e = half - rad
  for (const [qx, qz, a0] of [[e, e, 0], [-e, e, Math.PI / 2], [-e, -e, Math.PI], [e, -e, Math.PI * 1.5]])
    for (let k = 0; k <= seg; k++) { const a = a0 + k / seg * Math.PI / 2, lx = qx + Math.cos(a) * rad, lz = qz + Math.sin(a) * rad; p.push([x + lx * c + lz * s, z - lx * s + lz * c]) }
  return p
}
// edge wobble of the drum (same for slab outline and body top so they line up)
const EDGE = (() => { const r = rng(41), K = 9, ph = Array.from({ length: K }, () => r() * 6.28), am = Array.from({ length: K }, (_, i) => (.04 + r() * .05) / (1 + i * .35)); return t => { let v = 0; for (let i = 0; i < K; i++) v += Math.sin(t * (i + 2) + ph[i]) * am[i]; return v } })()
const edgeR = t => ALTAR.R * (1 + EDGE(t) * .25)
// world (x,z) -> shape (x,-z)
const toShape = pts => pts.map(([x, z]) => new THREE.Vector2(x, -z))
export function inBowl(x, z, inset = 0) { const { cx, cz, a, b, n } = ALTAR.bowl; return Math.pow(Math.abs((x - cx) / (a - inset)), n) + Math.pow(Math.abs((z - cz) / (b - inset)), n) <= 1 }
export function clampToBowl(p, inset) {   // p = [x, z] world
  const { cx, cz, a, b, n } = ALTAR.bowl, A = a - inset, Bz = b - inset, dx = p[0] - cx, dz = p[1] - cz
  const v = Math.pow(Math.abs(dx / A), n) + Math.pow(Math.abs(dz / Bz), n); if (v <= 1) return p
  const k = Math.pow(v, -1 / n); p[0] = cx + dx * k; p[1] = cz + dz * k; return p
}

// ---------------- the altar top texture (unique, covers the whole disc) ----------------
const RUNES = [[[.3,0,.3,1],[.3,.25,.75,0],[.3,.5,.75,.25]],[[.25,1,.25,0],[.25,0,.75,.3],[.75,.3,.75,1]],[[.3,0,.3,1],[.3,.3,.7,.5],[.7,.5,.3,.7]],
  [[.3,0,.3,1],[.3,0,.7,.25],[.3,.3,.7,.55]],[[.7,0,.3,.5],[.3,.5,.7,1]],[[.2,0,.8,1],[.8,0,.2,1]],[[.25,0,.25,1],[.75,0,.75,1],[.25,.35,.75,.65]],
  [[.5,0,.5,1],[.3,.35,.7,.6]],[[.5,0,.5,1],[.5,.45,.2,0],[.5,.45,.8,0]],[[.7,0,.3,.4],[.3,.4,.7,.6],[.7,.6,.3,1]],[[.5,0,.5,1],[.5,0,.2,.3],[.5,0,.8,.3]],
  [[.35,0,.35,1],[.35,0,.7,.3]],[[.5,0,.2,.35],[.5,0,.8,.35],[.2,.35,.8,1],[.8,.35,.2,1]],[[.2,0,.2,1],[.8,0,.8,1],[.2,0,.8,1],[.8,0,.2,1]]]
function rune(g, i, w, h) { g.beginPath(); for (const [x0, y0, x1, y1] of RUNES[i % RUNES.length]) { g.moveTo((x0 - .5) * w, (y0 - .5) * h); g.lineTo((x1 - .5) * w, (y1 - .5) * h) } g.stroke() }
// slot icons (drawn centred at 0,0 in a unit box of size s)
export function slotIcon(g, k, s) {
  g.beginPath()
  if (k === 0) {        // sword
    g.moveTo(0, -s * .5); g.lineTo(s * .09, -s * .36); g.lineTo(s * .07, s * .18); g.lineTo(-s * .07, s * .18); g.lineTo(-s * .09, -s * .36); g.closePath()
    g.moveTo(-s * .26, s * .18); g.lineTo(s * .26, s * .18); g.lineTo(s * .26, s * .26); g.lineTo(-s * .26, s * .26); g.closePath()
    g.moveTo(-s * .045, s * .26); g.lineTo(s * .045, s * .26); g.lineTo(s * .045, s * .44); g.lineTo(-s * .045, s * .44); g.closePath()
    g.moveTo(s * .08, s * .5); g.arc(0, s * .5, s * .08, 0, 7)
  } else if (k === 1) { // shield
    g.moveTo(0, -s * .46); g.quadraticCurveTo(s * .2, -s * .34, s * .4, -s * .36); g.quadraticCurveTo(s * .42, s * .18, 0, s * .48)
    g.quadraticCurveTo(-s * .42, s * .18, -s * .4, -s * .36); g.quadraticCurveTo(-s * .2, -s * .34, 0, -s * .46); g.closePath()
  } else {              // crystal
    g.moveTo(0, -s * .5); g.lineTo(s * .28, -s * .16); g.lineTo(s * .18, s * .42); g.lineTo(0, s * .5); g.lineTo(-s * .18, s * .42); g.lineTo(-s * .28, -s * .16); g.closePath()
  }
}
function slotIconInner(g, k, s) {
  g.beginPath()
  if (k === 1) { g.moveTo(0, -s * .3); g.lineTo(0, s * .34); g.moveTo(-s * .26, -s * .1); g.lineTo(s * .26, -s * .1) }
  else if (k === 2) { g.moveTo(-s * .28, -s * .16); g.lineTo(0, -s * .02); g.lineTo(s * .28, -s * .16); g.moveTo(0, -s * .5); g.lineTo(0, -s * .02); g.lineTo(0, s * .5) }
  else { g.moveTo(0, -s * .42); g.lineTo(0, s * .12) }
}

function topTextures(N) {
  const R0 = ALTAR.R * 1.08, px = N / (2 * R0), W = (x, z) => [(x + R0) * px, (z + R0) * px]
  const st = stoneSet(N, { seed: 11, base: '#3e3944', dark: '#1d1922', light: '#575058', cracks: 0, moss: 0, rough: [.82, .96] })
  const col = st.col, hgt = st.hgt, g = col.getContext('2d'), hg = hgt.getContext('2d')
  const em = canvas(N), eg = em.getContext('2d'); eg.fillStyle = '#000'; eg.fillRect(0, 0, N, N)
  const rgh = st.rgh, rg = rgh.getContext('2d')
  const r = rng(5), c = N / 2
  const all = (f) => { f(g, 'col'); f(hg, 'h'); f(eg, 'e') }
  // worn, polished ring around the bowl (dice wear) — lighter and smoother
  const { cx, cz, a, b, n } = ALTAR.bowl
  const ring = (inset, ctx, style, w) => { const p = superPts(cx, cz, a + inset, b + inset, n, 160); ctx.strokeStyle = style; ctx.lineWidth = w * px; ctx.beginPath(); p.forEach(([x, z], i) => { const [X, Y] = W(x, z); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y) }); ctx.closePath(); ctx.stroke() }
  ring(.16, g, 'rgba(110,100,105,.22)', .3); ring(.16, rg, 'rgba(150,150,150,.55)', .32)
  // concentric dressing marks of the mason
  for (let k = 0; k < 7; k++) { const rr = (1.1 + k * .28) * px * 1.0 + ALTAR.R * px * .55; g.strokeStyle = 'rgba(10,8,14,.12)'; g.lineWidth = 1.2; g.beginPath(); g.arc(c, c, rr * (1 + k * .01), 0, 7); g.stroke() }
  // engraved groove around the bowl and outer rune band
  ring(.3, g, 'rgba(14,10,16,.9)', .035); ring(.3, hg, 'rgb(30,30,30)', .045)
  const band = [ALTAR.R - .3, ALTAR.R - .1]
  for (const rr of band) { for (const [ctx, s, w] of [[g, 'rgba(14,10,16,.85)', .03], [hg, 'rgb(30,30,30)', .04], [eg, 'rgba(226,180,92,.55)', .018]]) { ctx.strokeStyle = s; ctx.lineWidth = w * px; ctx.beginPath(); ctx.arc(c, c, rr * px, 0, 7); ctx.stroke() } }
  const NR = 54
  for (let i = 0; i < NR; i++) {
    const t = i / NR * Math.PI * 2, rr = (band[0] + band[1]) / 2, x = Math.sin(t) * rr, z = Math.cos(t) * rr
    if (Math.abs(Math.atan2(x, z)) < .95) continue   // leave the front for the slot icons
    const [X, Y] = W(x, z)
    for (const [ctx, s, w] of [[g, 'rgba(12,9,14,.9)', .028], [hg, 'rgb(25,25,25)', .035], [eg, 'rgba(226,180,92,.9)', .016]]) {
      ctx.save(); ctx.translate(X, Y); ctx.rotate(-t + Math.PI); ctx.strokeStyle = s; ctx.lineWidth = w * px; ctx.lineCap = 'round'; rune(ctx, i * 5 + 3, .09 * px, .14 * px); ctx.restore()
    }
  }
  // slot surrounds: chamfer shadow, rune ticks, and the icon in front of each niche
  ALTAR.slots.forEach((s, k) => {
    const [X, Y] = W(s.x, s.z), h = ALTAR.SLOT / 2
    for (const [ctx, st2, w, d] of [[g, 'rgba(10,8,12,.8)', .06, .07], [hg, 'rgb(40,40,40)', .06, .07], [eg, ALTAR.SLOT_COL[k], .012, .14]]) {
      ctx.save(); ctx.translate(X, Y); ctx.rotate(-s.rot); ctx.strokeStyle = st2; ctx.lineWidth = w * px
      const e = (h + d) * px; ctx.beginPath(); ctx.roundRect(-e, -e, 2 * e, 2 * e, .16 * px); ctx.globalAlpha = ctx === eg ? .5 : 1; ctx.stroke(); ctx.restore()
    }
    const ir = ALTAR.SLOT_R + h + .3, ix = Math.sin(s.rot) * ir, iz = Math.cos(s.rot) * ir, [IX, IY] = W(ix, iz), S = .34 * px
    for (const [ctx, fill, stroke, w] of [[g, 'rgba(16,11,14,.92)', 'rgba(150,120,80,.35)', .012], [hg, 'rgb(35,35,35)', null, 0], [eg, null, ALTAR.SLOT_COL[k], .02]]) {
      ctx.save(); ctx.translate(IX, IY); ctx.rotate(-s.rot); ctx.lineJoin = 'round'; ctx.lineCap = 'round'
      slotIcon(ctx, k, S); if (fill) { ctx.fillStyle = fill; ctx.fill('evenodd') } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w * px; ctx.stroke() }
      if (ctx === eg) { ctx.globalAlpha = .7; slotIconInner(ctx, k, S); ctx.lineWidth = .012 * px; ctx.stroke() }
      ctx.restore()
    }
  })
  // cracks across the slab
  for (let i = 0; i < 9; i++) { const t = r() * Math.PI * 2, rr = ALTAR.R * (.75 + r() * .3); crack([[g, 'rgba(13,10,16,.9)', 1], [hg, 'rgb(10,10,10)', 1.4]], r, c + Math.sin(t) * rr * px, c + Math.cos(t) * rr * px, 6 + r() * 10, 1.4 + r() * 2.2, N / 90) }
  // moss creeping in from the edge (only on the outer band, never by the bowl)
  const M = fbm(N / 4, N / 4, { cell: 12, oct: 4, seed: 23 })
  const mc = floatsToCanvas(M, N / 4, N / 4, v => [44, 58, 36]), mctx = mc.getContext('2d'), md = mctx.getImageData(0, 0, N / 4, N / 4)
  for (let y = 0; y < N / 4; y++) for (let x = 0; x < N / 4; x++) {
    const wx = (x * 4) / px - R0, wz = (y * 4) / px - R0, d = Math.hypot(wx, wz) / ALTAR.R, v = M[y * N / 4 + x]
    const k = Math.max(0, Math.min(1, (d - .8) * 5)) * Math.max(0, (v - .5) * 4); md.data[(y * N / 4 + x) * 4 + 3] = Math.min(200, k * 255)
  }
  mctx.putImageData(md, 0, 0); g.save(); g.imageSmoothingEnabled = true; g.drawImage(mc, 0, 0, N, N); g.restore()
  rg.save(); rg.globalAlpha = .9; rg.filter = 'brightness(3)'; rg.drawImage(mc, 0, 0, N, N); rg.restore()
  // soft AO towards the bowl lip and the slots (painted dark rings just outside the holes)
  ring(.05, g, 'rgba(8,6,10,.55)', .12)
  return { col, nor: normalFromHeight(hgt, 4), rgh, em, R0 }
}

function sideTextures(W, H) {
  // drum side: weathered vertical streaks, masonry-like strata, rune band with a dim glow, moss at the bottom
  const F = fbm(W, H, { cell: 64, oct: 6, seed: 31 }), S = fbm(W, H, { cell: 16, oct: 3, seed: 37 })
  const B = hex('#3a3540'), D = hex('#17131b'), L = hex('#4d4650'), MO = hex('#2c3a24')
  const M = fbm(W, H, { cell: 48, oct: 4, seed: 43 })
  const col = floatsToCanvas(F, W, H, (v, i) => {
    const y = Math.floor(i / W) / H, x = i % W, streak = (Math.sin(x * .09 + S[i] * 6) * .5 + .5) * .25
    let k = Math.min(1, Math.max(0, (v - .3) * 1.7 - streak * .6 + .1))
    let c = k < .5 ? D.map((d, j) => mix(d, B[j], k * 2)) : B.map((b, j) => mix(b, L[j], (k - .5) * 2))
    const mk = Math.max(0, (M[i] - .48) * 4) * Math.max(0, (y - .55) * 2.4) + Math.max(0, (M[i] - .55) * 4) * Math.max(0, (.12 - y) * 6)
    c = c.map((q, j) => mix(q, MO[j], Math.min(.8, mk)))
    const sh = .55 + .45 * Math.min(1, (1 - y) * 3)   // darker towards the floor
    return c.map(q => q * sh)
  })
  const hgt = floatsToCanvas(F, W, H, (v, i) => { const h = (v * .6 + S[i] * .4) * 255; return [h, h, h] })
  const em = canvas(W, H), eg = em.getContext('2d'); eg.fillStyle = '#000'; eg.fillRect(0, 0, W, H)
  const g = col.getContext('2d'), hg = hgt.getContext('2d'), r = rng(9)
  // strata
  for (const yy of [.2, .78]) for (const [ctx, s, w] of [[g, 'rgba(10,8,12,.8)', 3], [hg, 'rgb(20,20,20)', 4]]) {
    ctx.strokeStyle = s; ctx.lineWidth = w; ctx.beginPath(); for (let x = 0; x <= W; x += 16) { const y = H * yy + Math.sin(x * .03) * 3 + (r() - .5) * 2; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y) } ctx.stroke()
  }
  // rune band (between y .36 and .56 of the side, measured from top)
  const y0 = H * .36, y1 = H * .58, NR = 44
  for (const [ctx, s, w] of [[g, 'rgba(14,10,16,.85)', 3], [hg, 'rgb(25,25,25)', 4], [eg, 'rgba(226,180,92,.7)', 1.6]]) { ctx.strokeStyle = s; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(W, y0); ctx.moveTo(0, y1); ctx.lineTo(W, y1); ctx.stroke() }
  for (let i = 0; i < NR; i++) {
    const x = (i + .5) / NR * W, y = (y0 + y1) / 2
    for (const [ctx, s, w] of [[g, 'rgba(12,9,14,.95)', 5], [hg, 'rgb(20,20,20)', 6], [eg, '#e2b45c', 2.4]]) {
      ctx.save(); ctx.translate(x, y); ctx.strokeStyle = s; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.globalAlpha = ctx === eg ? (.45 + r() * .55) : 1; rune(ctx, i * 3 + 1, W / NR * .42, (y1 - y0) * .66); ctx.restore()
    }
    if (i % 4 === 2) for (const [ctx, s] of [[g, 'rgba(12,9,14,.9)'], [eg, 'rgba(226,180,92,.5)']]) { ctx.fillStyle = s; ctx.beginPath(); ctx.arc(x + W / NR * .5, y, 3, 0, 7); ctx.fill() }
  }
  // chipped-off glyph segments: knock out some of the glow so it looks old
  eg.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 40; i++) { eg.fillStyle = `rgba(0,0,0,${.4 + r() * .6})`; eg.beginPath(); eg.arc(r() * W, y0 + r() * (y1 - y0), 6 + r() * 16, 0, 7); eg.fill() }
  eg.globalCompositeOperation = 'source-over'
  for (let i = 0; i < 16; i++) crack([[g, 'rgba(10,8,12,.9)', 1], [hg, 'rgb(10,10,10)', 1.4]], r, r() * W, r() * H * .9, 5 + r() * 9, 1.5 + r() * 2, 14)
  const rgh = floatsToCanvas(M, W, H, (v, i) => { const y = Math.floor(i / W) / H, x = (.86 + v * .12) * 255; return [x, x, x] })
  return { col, nor: normalFromHeight(hgt, 3.5), rgh, em }
}

function bowlFloorTextures(N) {
  const st = stoneSet(N, { seed: 61, base: '#221d27', dark: '#110e15', light: '#2e2834', cracks: 5, rough: [.9, .98] })
  const g = st.col.getContext('2d'), c = N / 2
  // AO vignette towards the walls (~20 % width)
  const vg = g.createRadialGradient(c, c, c * .45, c, c, c * 1.02); vg.addColorStop(0, 'rgba(6,4,8,0)'); vg.addColorStop(1, 'rgba(6,4,8,.75)')
  g.fillStyle = vg; g.fillRect(0, 0, N, N)
  // faint worn circle in the middle
  g.strokeStyle = 'rgba(226,180,92,.07)'; g.lineWidth = N * .004; g.beginPath(); g.ellipse(c, c, c * .5, c * .5, 0, 0, 7); g.stroke()
  return st
}

// ---------------- build ----------------
export function createAltar(scene, { quality = 'high' } = {}) {
  const hi = quality !== 'low', N = hi ? 1024 : 512
  const grp = new THREE.Group(); grp.name = 'altar'; scene.add(grp)
  const disposables = []
  const D = o => (disposables.push(o), o)

  // top slab with holes
  const outline = []; for (let i = 0; i < 200; i++) { const t = i / 200 * Math.PI * 2; outline.push([Math.sin(t) * edgeR(t), Math.cos(t) * edgeR(t)]) }
  const shape = new THREE.Shape(toShape(outline))
  const { cx, cz, a, b, n } = ALTAR.bowl
  shape.holes.push(new THREE.Path(toShape(superPts(cx, cz, a, b, n, 120))))
  ALTAR.slots.forEach(s => shape.holes.push(new THREE.Path(toShape(roundSquare(s.x, s.z, ALTAR.SLOT / 2, .1, s.rot)))))
  const bev = .06, bot = -.3
  const slabGeo = D(new THREE.ExtrudeGeometry(shape, { depth: ALTAR.RIM - bot - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 3, curveSegments: 1 }))
  slabGeo.rotateX(-Math.PI / 2); slabGeo.translate(0, bot + bev, 0)

  const T = topTextures(N), R0 = T.R0
  const fix = t => { t.repeat.set(1 / (2 * R0), 1 / (2 * R0)); t.offset.set(.5, .5); return t }
  // top uv: shape coords (x, -z) -> u = (x+R0)/2R0, v must give canvas row (z+R0)/2R0 from the top: flipY maps v -> 1-row
  const topMat = D(new THREE.MeshStandardMaterial({ color: 0xffffff, map: fix(tex(T.col, { srgb: true })), normalMap: fix(tex(T.nor)), roughnessMap: fix(tex(T.rgh)),
    roughness: 1, metalness: 0, normalScale: new THREE.Vector2(1.2, 1.2), emissive: new THREE.Color('#e2b45c'), emissiveMap: fix(tex(T.em)), emissiveIntensity: .35 }))
  const wall = stoneSet(hi ? 512 : 256, { seed: 71, base: '#2c2731', dark: '#141018', light: '#3d3743', cracks: 8, rough: [.85, .97] })
  const wallMat = D(new THREE.MeshStandardMaterial({ map: tex(wall.col, { srgb: true, rep: [.6, .6] }), normalMap: tex(wall.nor, { rep: [.6, .6] }), roughnessMap: tex(wall.rgh, { rep: [.6, .6] }), roughness: 1, normalScale: new THREE.Vector2(1.2, 1.2) }))
  const slab = new THREE.Mesh(slabGeo, [topMat, wallMat]); slab.castShadow = true; slab.receiveShadow = true; grp.add(slab)

  // drum body (open cylinder, wobbly radius matching the slab, flaring to the floor)
  const H = ALTAR.RIM - .1 - ALTAR.FLOOR, segR = hi ? 160 : 96, segY = 18
  const bodyGeo = D(new THREE.CylinderGeometry(1, 1, H, segR, segY, true, Math.PI))
  const pos = bodyGeo.attributes.position, nz = fbm(64, 32, { cell: 8, oct: 3, seed: 77 })
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), t = Math.atan2(x, z), yy = (y + H / 2) / H   // 0 bottom .. 1 top
    const u = ((t / (Math.PI * 2)) + 1) % 1, nn = nz[Math.min(31, Math.floor(yy * 31)) * 64 + Math.floor(u * 63)]
    let rr = edgeR(t) * (.965 + (1 - yy) * (1 - yy) * .13) + (nn - .5) * .1
    if (yy > .9) rr = mix(rr, edgeR(t) * .985, (yy - .9) * 10)
    pos.setXYZ(i, Math.sin(t) * rr, y, Math.cos(t) * rr)
  }
  bodyGeo.computeVertexNormals(); bodyGeo.translate(0, ALTAR.FLOOR + H / 2, 0)
  const ST = sideTextures(hi ? 2048 : 1024, hi ? 512 : 256)
  const sideMat = D(new THREE.MeshStandardMaterial({ map: tex(ST.col, { srgb: true }), normalMap: tex(ST.nor), roughnessMap: tex(ST.rgh), roughness: 1, normalScale: new THREE.Vector2(1.2, 1.2),
    emissive: new THREE.Color('#e2b45c'), emissiveMap: tex(ST.em), emissiveIntensity: .35 }))
  for (const m of [sideMat.map, sideMat.normalMap, sideMat.roughnessMap, sideMat.emissiveMap]) { m.wrapS = THREE.RepeatWrapping; m.repeat.set(2, 1) }
  const body = new THREE.Mesh(bodyGeo, sideMat); body.castShadow = true; body.receiveShadow = true; grp.add(body)

  // plinth ring and rubble at the foot
  const plinth = new THREE.Mesh(D(new THREE.CylinderGeometry(ALTAR.R * 1.13, ALTAR.R * 1.2, .22, segR, 1)), wallMat); plinth.position.y = ALTAR.FLOOR + .11; plinth.receiveShadow = true; grp.add(plinth)
  const rub = D(new THREE.DodecahedronGeometry(1, 0)), rr = rng(19)
  for (let i = 0; i < 16; i++) {
    const t = rr() * Math.PI * 2, d = ALTAR.R * (1.18 + rr() * .3), s = .08 + rr() * .2
    const m = new THREE.Mesh(rub, wallMat); m.position.set(Math.sin(t) * d, ALTAR.FLOOR + s * .5, Math.cos(t) * d); m.scale.set(s, s * (.6 + rr() * .5), s * (.8 + rr() * .5)); m.rotation.set(rr() * 3, rr() * 3, rr() * 3); m.castShadow = true; m.receiveShadow = true; grp.add(m)
  }

  // bowl floor
  const BF = bowlFloorTextures(hi ? 512 : 256)
  const bfShape = new THREE.Shape(toShape(superPts(cx, cz, a + .1, b + .1, n, 96)))
  const bfGeo = D(new THREE.ShapeGeometry(bfShape)); bfGeo.rotateX(-Math.PI / 2)
  { const uv = bfGeo.attributes.uv, p = bfGeo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - cx + a + .1) / (2 * (a + .1)), 1 - (p.getZ(i) - cz + b + .1) / (2 * (b + .1))) }
  const floorMat = D(new THREE.MeshStandardMaterial({ map: tex(BF.col, { srgb: true }), normalMap: tex(BF.nor), roughnessMap: tex(BF.rgh), roughness: 1, normalScale: new THREE.Vector2(.8, .8) }))
  const bowlFloor = new THREE.Mesh(bfGeo, floorMat); bowlFloor.receiveShadow = true; grp.add(bowlFloor)

  // slot floors: dark plates with the slot sign carved and glowing in the slot colour
  const slotMats = [], slotGlows = []
  const ringTex = (() => { const c = canvas(256), g = c.getContext('2d'); g.strokeStyle = '#fff'; g.lineWidth = 7; g.shadowColor = '#fff'; g.shadowBlur = 16; g.beginPath(); g.roundRect(28, 28, 200, 200, 34); g.stroke(); return tex(c, { srgb: true }) })()
  D(ringTex)
  ALTAR.slots.forEach((s, k) => {
    const c = canvas(256), g = c.getContext('2d'); g.fillStyle = '#141018'; g.fillRect(0, 0, 256, 256)
    const vg = g.createRadialGradient(128, 128, 40, 128, 128, 180); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.7)'); g.fillStyle = vg; g.fillRect(0, 0, 256, 256)
    const e = canvas(256), eg = e.getContext('2d'); eg.fillStyle = '#000'; eg.fillRect(0, 0, 256, 256)
    for (const [ctx, st2, w] of [[g, 'rgba(60,50,60,.6)', 6], [eg, '#fff', 5]]) { ctx.save(); ctx.translate(128, 128); ctx.strokeStyle = st2; ctx.lineWidth = w; ctx.lineJoin = 'round'; slotIcon(ctx, k, 150); ctx.stroke(); ctx.restore() }
    const m = D(new THREE.MeshStandardMaterial({ map: tex(c, { srgb: true }), roughness: .95, emissive: new THREE.Color(ALTAR.SLOT_COL[k]), emissiveMap: tex(e), emissiveIntensity: .2 }))
    const pl = new THREE.Mesh(D(new THREE.PlaneGeometry(ALTAR.SLOT + .04, ALTAR.SLOT + .04)), m); pl.rotation.set(-Math.PI / 2, 0, s.rot); pl.position.set(s.x, s.y, s.z); pl.receiveShadow = true; grp.add(pl)
    slotMats.push(m)
    const gm = D(new THREE.MeshBasicMaterial({ map: ringTex, color: new THREE.Color('#ffd88a'), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }))
    const gl = new THREE.Mesh(D(new THREE.PlaneGeometry(ALTAR.SLOT * 1.42, ALTAR.SLOT * 1.42)), gm); gl.rotation.set(-Math.PI / 2, 0, s.rot); gl.position.set(s.x, ALTAR.RIM + .012, s.z); gl.renderOrder = 2; grp.add(gl)
    slotGlows.push({ m: gm, plate: m, k: 0, want: 0, flash: 0 })
  })

  // candles on the back rim (they justify the warm key light)
  const candles = new THREE.Group(); grp.add(candles)
  const waxMat = D(new THREE.MeshStandardMaterial({ color: '#cbb894', roughness: .7, emissive: '#3a1c08', emissiveIntensity: .4 }))
  const flameTex = (() => { const c = canvas(64, 128), g = c.getContext('2d'); const gr = g.createRadialGradient(32, 84, 2, 32, 74, 44); gr.addColorStop(0, 'rgba(255,241,201,1)'); gr.addColorStop(.3, 'rgba(255,160,64,.9)'); gr.addColorStop(.7, 'rgba(200,70,26,.35)'); gr.addColorStop(1, 'rgba(200,70,26,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(32, 74, 18, 50, 0, 0, 7); g.fill(); return tex(c, { srgb: true }) })()
  D(flameTex)
  const flames = []
  const CP = [[-2.15, -1.55, .42], [-1.85, -1.95, .3], [-2.45, -1.05, .22], [2.2, -1.5, .36], [1.95, -1.92, .26]]
  const cg = D(new THREE.CylinderGeometry(1, 1.05, 1, 14))
  for (const [x, z, h] of CP) {
    const m = new THREE.Mesh(cg, waxMat); m.scale.set(.075, h, .075); m.position.set(x, ALTAR.RIM + h / 2, z); m.castShadow = true; candles.add(m)
    const f = new THREE.Sprite(D(new THREE.SpriteMaterial({ map: flameTex, color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })))
    f.material.color.setScalar(2.2); f.scale.set(.12, .26, 1); f.position.set(x, ALTAR.RIM + h + .11, z); candles.add(f); flames.push({ f, ph: Math.random() * 10 })
  }

  let glowT = 0
  function update(dt, t) {
    glowT += dt
    const breath = .35 + .1 * Math.sin(t * Math.PI * 2 / 4)
    topMat.emissiveIntensity = breath; sideMat.emissiveIntensity = breath * .9
    slotGlows.forEach(sg => {
      sg.flash = Math.max(0, sg.flash - dt / .4)
      sg.k += ((sg.want) - sg.k) * Math.min(1, dt / .15 * 2)
      const pul = sg.want ? .85 + .15 * Math.sin(t * 5) : 1
      sg.m.opacity = Math.min(1, sg.k * .9 * pul + sg.flash * .7)
      sg.plate.emissiveIntensity = .2 + sg.k * 1.0 + sg.flash * .9
    })
    flames.forEach(({ f, ph }) => { const k = 1 + .12 * Math.sin(t * 11 + ph) + .08 * Math.sin(t * 23 + ph * 2); f.scale.set(.12 * (2 - k) * .9 + .02, .26 * k, 1) })
  }

  // ---------------- physics colliders (die units: the dice module scales by its die size) ----------------
  function colliders(world, unit) {
    const u = v => v / unit
    const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() }); ground.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), -Math.PI / 2); world.addBody(ground)
    const pts = superPts(cx, cz, a, b, n, 48), th = .6
    for (let i = 0; i < pts.length; i++) {
      const p0 = pts[i], p1 = pts[(i + 1) % pts.length], mx = (p0[0] + p1[0]) / 2, mz = (p0[1] + p1[1]) / 2
      const dx = p1[0] - p0[0], dz = p1[1] - p0[1], len = Math.hypot(dx, dz)
      const nx = dz / len, nzz = -dx / len   // outward normal for ccw order (t increasing: x right, z forward) -> check sign below
      const outSign = Math.sign(nx * (mx - cx) + nzz * (mz - cz)) || 1
      const bx = mx + nx * outSign * th / 2, bz = mz + nzz * outSign * th / 2
      const body = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(u(len / 2 + .06), u(6), u(th / 2))) })
      body.position.set(u(bx), u(3), u(bz)); body.quaternion.setFromAxisAngle(new CANNON.Vec3(0, 1, 0), Math.atan2(-dz, dx))
      world.addBody(body)
    }
    // invisible lid well above the rim so nothing escapes the bowl
    const lid = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() }); lid.position.set(0, u(4.2), 0); lid.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), Math.PI / 2); world.addBody(lid)
    return ground
  }

  function setSlotGlow(s, on) { slotGlows.forEach((g, i) => { g.want = (i === s && on) ? 1 : 0 }) }
  function flashSlot(s) { if (slotGlows[s]) slotGlows[s].flash = 1 }
  function dispose() {
    scene.remove(grp)
    for (const d of disposables) { if (d.dispose) d.dispose(); for (const k of ['map', 'normalMap', 'roughnessMap', 'emissiveMap']) d[k]?.dispose?.() }
  }
  return { group: grp, update, colliders, setSlotGlow, flashSlot, dispose, flames, candlePos: new THREE.Vector3(0, ALTAR.RIM + .6, -1.7) }
}
