// Уровень качества графики боя: 'high' | 'medium' | 'low'.
// getQuality() — быстрая оценка по железу (без рендера); watchFps() — уточнение по реальному FPS первых секунд.
// Ручное переопределение: ?q=high|medium|low в адресе или localStorage 'kd_q'.

const LEVELS = ['low', 'medium', 'high']
let cachedGpu = null

export function gpuInfo() {
  if (cachedGpu) return cachedGpu
  let renderer = '', vendor = '', webgl2 = false, maxTex = 0
  try {
    const c = document.createElement('canvas')
    let gl = c.getContext('webgl2', { powerPreference: 'high-performance' })
    webgl2 = !!gl
    if (!gl) gl = c.getContext('webgl') || c.getContext('experimental-webgl')
    if (gl) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info')
      renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || '')
      vendor = String(ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR) || '')
      maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  } catch (e) {}
  cachedGpu = { renderer, vendor, webgl2, maxTex }
  return cachedGpu
}

function forced() {
  try {
    const q = new URLSearchParams(location.search).get('q')
    if (LEVELS.includes(q)) return q
    const s = localStorage.getItem('kd_q')
    if (LEVELS.includes(s)) return s
  } catch (e) {}
  return null
}

export function isMobile() {
  const tw = window.Telegram?.WebApp
  const plat = tw?.platform || ''
  if (/android|ios/i.test(plat)) return true
  if (navigator.userAgentData?.mobile) return true
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent))
}

// Оценка по GPU-строке: 3 — сильный, 2 — средний, 1 — слабый, 0 — программный рендер
function gpuScore(r) {
  const s = r.toLowerCase()
  if (!s) return 2
  if (/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/.test(s)) return 0
  if (/rtx|radeon rx|radeon pro|geforce (gtx|rtx)|quadro|apple m\d|apple gpu|arc a\d/.test(s)) return 3
  // мобильные
  const adreno = s.match(/adreno[^\d]*(\d{3})/)
  if (adreno) { const n = +adreno[1]; return n >= 730 ? 3 : n >= 640 ? 2 : 1 }
  const mali = s.match(/mali-?(g|t)(\d+)/)
  if (mali) { const n = +mali[2]; if (mali[1] === 't') return 1; return n >= 710 || /g7\d\d|g6[1-9]\d/.test(s) ? 2 : n >= 76 && n < 100 ? 2 : 1 }
  if (/immortalis/.test(s)) return 3
  if (/powervr|sgx|videocore|tegra [234]/.test(s)) return 1
  if (/xclipse/.test(s)) return 2
  if (/intel.*(hd graphics [2-5]\d{2}|hd graphics$|gma)/.test(s)) return 1
  if (/intel.*(iris|uhd|xe)/.test(s)) return 2
  if (/geforce|radeon|nvidia|amd/.test(s)) return 2
  return 2
}

export function getQuality() {
  const f = forced(); if (f) return f
  const { renderer, webgl2, maxTex } = gpuInfo()
  if (!webgl2) return 'low'
  const mob = isMobile()
  const mem = navigator.deviceMemory || (mob ? 3 : 8)
  const cores = navigator.hardwareConcurrency || 4
  const dpr = window.devicePixelRatio || 1
  let g = gpuScore(renderer)
  if (g === 0) return 'low'
  let score = g
  if (mem <= 2) score -= 1.5; else if (mem <= 4) score -= 0.5
  if (cores <= 4) score -= 0.5
  if (maxTex && maxTex < 8192) score -= 0.5
  // большой экран с высоким dpr на телефоне — дорого заливать пиксели
  if (mob && dpr >= 3 && g < 3) score -= 0.5
  if (mob && g >= 3 && mem >= 6) score = Math.min(score, 3)
  if (mob && /ios/i.test(window.Telegram?.WebApp?.platform || '') && score < 2) score = 2 // A-чипы тянут средний
  return score >= 2.75 ? 'high' : score >= 1.5 ? 'medium' : 'low'
}

// Рекомендуемый pixelRatio рендера (ограничение заливки пикселей).
export function pixelRatioFor(q) {
  const dpr = window.devicePixelRatio || 1
  if (q === 'high') return Math.min(dpr, 2)
  if (q === 'medium') return Math.min(dpr, 1.5)
  return Math.min(dpr, 1)
}

// Рекомендации параметров сцены по уровню — stage может брать их как есть.
export function settingsFor(q) {
  return {
    high: { pixelRatio: pixelRatioFor('high'), shadows: true, shadowMap: 1024, bloom: true, bloomRes: 0.5, grain: true, particles: 1, fogLayers: 3, msaa: 4, physicsHz: 60, maxLights: 4 },
    medium: { pixelRatio: pixelRatioFor('medium'), shadows: true, shadowMap: 512, bloom: true, bloomRes: 0.25, grain: false, particles: 0.6, fogLayers: 2, msaa: 0, physicsHz: 60, maxLights: 3 },
    low: { pixelRatio: pixelRatioFor('low'), shadows: false, shadowMap: 0, bloom: false, bloomRes: 0, grain: false, particles: 0.3, fogLayers: 1, msaa: 0, physicsHz: 30, maxLights: 2 },
  }[q] || settingsFor('medium')
}

export const lower = q => LEVELS[Math.max(0, LEVELS.indexOf(q) - 1)]

// Мерит FPS после прогрева; если ниже порога — зовёт onDowngrade(nextLevel, fps).
// Опции: warmup (мс, пропуск компиляции шейдеров), duration (мс), threshold (fps), current (текущий уровень), repeat (проверять снова после понижения).
// Возвращает stop().
export function watchFps(onDowngrade, opts = {}) {
  const warmup = opts.warmup ?? 1200, duration = opts.duration ?? 3500, threshold = opts.threshold ?? 40
  let current = opts.current || getQuality(), repeat = opts.repeat ?? true
  if (forced() && opts.respectForced !== false) return () => {}
  let raf = 0, t0 = 0, frames = 0, start = performance.now(), stopped = false, hiddenHit = false
  const onVis = () => { if (document.hidden) hiddenHit = true }
  document.addEventListener('visibilitychange', onVis)
  const tick = now => {
    if (stopped) return
    raf = requestAnimationFrame(tick)
    if (now - start < warmup) return
    if (!t0) { t0 = now; frames = 0; hiddenHit = false; return }
    frames++
    const el = now - t0
    if (el >= duration) {
      const fps = frames * 1000 / el
      if (hiddenHit) { t0 = 0; return } // вкладку прятали — мерить заново
      if (fps < threshold && current !== 'low') {
        const next = lower(current)
        try { onDowngrade?.(next, Math.round(fps)) } catch (e) {}
        current = next
        if (repeat && next !== 'low') { start = now; t0 = 0; return } // дать новому уровню прогреться и перемерить
      }
      stop()
    }
  }
  function stop() { stopped = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis) }
  raf = requestAnimationFrame(tick)
  return stop
}
