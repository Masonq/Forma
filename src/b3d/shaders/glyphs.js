// Шрифты и иконки для canvas-текстур (число намерения, надписи в сцене).
import '@fontsource/cinzel/700.css'
import '@fontsource/pt-serif/700.css'
import '@fontsource/pt-serif/cyrillic-700.css'

export const F_NUM = "'Cinzel', 'PT Serif', Georgia, serif"
export const F_TXT = "'Cinzel', 'PT Serif', Georgia, serif"   // кириллицу Cinzel не содержит — глифы берутся из PT Serif

let fontsP = null
export function fontsReady() {
  if (!fontsP) {
    const fs = document.fonts
    fontsP = fs ? Promise.all([
      fs.load("700 64px 'Cinzel'", '0123456789'),
      fs.load("700 64px 'PT Serif'", 'АБВабв0123'),
    ]).catch(() => {}).then(() => true) : Promise.resolve(true)
  }
  return fontsP
}

// Иконки в сетке 24×24 (Path2D понимает SVG-пути)
export const ICONS = {
  sword: 'M20 3l1 1-9.5 9.5 1.5 1.5-1.5 1.5-1.8-1.8L6 18.4V20H4v-2h1.6l3.7-3.7-1.8-1.8L9 11l1.5 1.5L20 3z',
  swords: 'M20 3l1 1-9.5 9.5 1.5 1.5-1.5 1.5-1.8-1.8L6 18.4V20H4v-2h1.6l3.7-3.7-1.8-1.8L9 11l1.5 1.5L20 3zM4 3L3 4l5.2 5.2 1.4-1.4zM15.8 13.6l-1.4 1.4 1.8 1.8-1.5 1.5 1.5 1.5 3.6-3.6-1.5-1.5-1.5 1.5z',
  shield: 'M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z',
  heart: 'M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z',
  drop: 'M12 2c3 5 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 3-7 6-12z',
  up: 'M12 3l7 8h-4.5v10h-5V11H5z',
  down: 'M12 21l-7-8h4.5V3h5v10H19z',
}

export function drawIcon(ctx, name, cx, cy, size, fill, stroke) {
  const d = ICONS[name]; if (!d) return
  const p = new Path2D(d), s = size / 24
  ctx.save(); ctx.translate(cx - 12 * s, cy - 12 * s); ctx.scale(s, s)
  if (stroke) { ctx.lineWidth = 2.4; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(p) }
  ctx.fillStyle = fill; ctx.fill(p)
  ctx.restore()
}
