// 3D battle controller: same server protocol as src/battle.js (battle/get long-poll, battle/act, ev replay, seq, timer),
// drives the 3D scene (stage.js) and the thin HUD (hud.js). Contract: src/b3d/CONTRACT.md, notes: src/b3d/README.md.
import gsap from 'gsap'
import { t, getLang } from '../i18n.js'
import { CT, cardHTML, cname, avaArt, AV as AV_ } from '../cards.js'
import { sfx, soundOn, setSound } from '../sfx.js'
import { api, errToast, toast, haptic, S, setState, esc, UI, fitN } from '../main.js'
import { buildVm, fighterName, INTENT_KINDS, LX, cardPreOnly } from './vm.js'

// sibling modules are written in parallel: load them lazily, a missing one falls back to a mock (never breaks the build)
const MODS = import.meta.glob(['./stage.js', './hud.js', './audio.js'])
async function loadMod(name) {
  const f = MODS[`./${name}.js`]; if (!f) return null
  try { return await f() } catch (e) { console.error('[b3d] module ' + name, e); return null }
}

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const wait = ms => new Promise(r => setTimeout(r, ms))
const clone = o => JSON.parse(JSON.stringify(o))
const rand3 = () => [0, 0, 0].map(() => 1 + Math.floor(Math.random() * 6))
const Q = () => new URLSearchParams(location.search)

export function hasWebGL2() {
  try { const c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')) } catch (e) { return false }
}
// main.js switch: 3D battle when WebGL2 is available and ?b2=1 is not set
export function use3d() { return !Q().has('b2') && (Q().get('mock') === '1' || hasWebGL2()) }

let B = null
export function openBattle3d(bid, view, onEnd) {
  if (B) B.destroy()
  B = new Battle3d(bid, view, onEnd); window.__B = window.__B3 = B
  return B
}

// ---------------- Telegram: fullscreen + landscape lock while in battle ----------------
function tgEnter() {
  const tw = window.Telegram?.WebApp; if (!tw) return null
  const at = v => { try { return !!tw.isVersionAtLeast?.(v) } catch (e) { return false } }
  const st = { tw, full: false, locked: false, onRs: null }
  try { if (at('7.7')) tw.disableVerticalSwipes?.() } catch (e) {}
  if (at('8.0')) {
    if (!tw.isFullscreen) { try { tw.requestFullscreen?.(); st.full = true } catch (e) {} }
    // lockOrientation locks the CURRENT orientation: only lock once the phone is actually horizontal
    st.onRs = () => { if (!st.locked && innerWidth > innerHeight) { try { tw.lockOrientation?.(); st.locked = true } catch (e) {} } }
    st.onRs(); addEventListener('resize', st.onRs)
  }
  return st
}
function tgLeave(st) {
  if (!st || st.left) return; st.left = true
  if (st.onRs) removeEventListener('resize', st.onRs)
  try { if (st.locked) st.tw.unlockOrientation?.() } catch (e) {}
  try { if (st.full && st.tw.isFullscreen) st.tw.exitFullscreen?.() } catch (e) {}
}

// ---------------- audio: real module or a stub over sfx.js ----------------
function stubAudio() {
  return { clack: v => sfx.clack(v), roll: () => sfx.dice(), hit: crit => sfx.boom(), heal: () => sfx.build(), shield: () => sfx.shield(),
    death: () => sfx.boom(), poison: () => sfx.fail(), card: () => sfx.hop(), toSlot: () => sfx.clack(.4), click: () => sfx.tap(),
    ambience() {}, fire() {}, setMuted() {}, unlock() {}, destroy() {} }
}
function safeAudio(a) {
  const s = stubAudio(), out = {}
  for (const k of Object.keys(s)) out[k] = (...x) => { try { return (a[k] || s[k])(...x) } catch (e) { console.error('[b3d] audio.' + k, e) } }
  return out
}

class Battle3d {
  constructor(bid, v, onEnd) {
    this.bid = bid; this.onEnd = onEnd; this.v = v; this.D = clone(v.f); this.lastE = v.e; this.bornAt = Date.now()
    this._skew = (v.now || Date.now() / 1000) - Date.now() / 1000
    this.alive = true; this.busy = false; this.throwing = false; this.polling = false
    this.slots = [0, 2, 1]          // dice index in [attack, defense, resource]
    this.sel = -1; this.cardSel = -1; this.tgt = -1; this.thrown = false; this.thrownTurn = null; this.left = null
    this.diceSig = ''; this.intentSig = {}; this.tgtShown = null
    this.el = document.createElement('div'); this.el.className = 'b3d'
    this.el.style.cssText = 'position:fixed;inset:0;z-index:40;background:#07050a;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none'
    document.body.appendChild(this.el); document.body.classList.add('in-battle')
    this.tg = tgEnter()
    this.ready = this.init()
  }

  async init() {
    const mock = Q().get('mock') === '1'
    const [ms, mh, ma] = await Promise.all([mock ? null : loadMod('stage'), mock ? null : loadMod('hud'), loadMod('audio')])
    if (!this.alive) return
    this.audio = ma?.createAudio ? safeAudio(ma.createAudio()) : stubAudio()
    this.audio.setMuted(!soundOn())
    this.mocked = { stage: !ms?.createStage, hud: !mh?.createHud }
    if (!mock && (this.mocked.stage || this.mocked.hud)) console.warn('[b3d] using mock', this.mocked)
    const opt = { quality: Q().get('q') || 'auto', onClack: v => this.audio.clack(v), onLand: () => {} }
    try { this.stage = (ms?.createStage || mockStage)(this.el, opt) }
    catch (e) { console.error('[b3d] createStage', e); this.stage = mockStage(this.el, opt); this.mocked.stage = true }
    try { this.hud = (mh?.createHud || mockHud)(this.el, this.stage, { t }) }
    catch (e) { console.error('[b3d] createHud', e); this.hud = mockHud(this.el, this.stage, { t }); this.mocked.hud = true }
    if (!this.alive) { this.teardownScene(); return }
    this.bindHud(); this.bindPointer()
    this.onResize = () => { this.call('resize'); this.render() }
    addEventListener('resize', this.onResize)
    try { this.tg?.tw.onEvent?.('viewportChanged', this.onResize); this.tg?.tw.onEvent?.('fullscreenChanged', this.onResize) } catch (e) {}
    this.onKey = e => this.key(e); addEventListener('keydown', this.onKey)
    this.timer = setInterval(() => this.tick(), 500)
    this.call('setFoes', this.foes().map(f => ({ i: f.i, art: this.art(f), name: fighterName(f), boss: !!f.boss, plr: f.kind !== 'mob', dead: this.fd(f.i).hp <= 0 })))
    this.syncStage(); this.tick(); this.render()
    this.audio.ambience(true); this.audio.fire(true)
    gsap.fromTo(this.el, { opacity: 0 }, { opacity: 1, duration: .35 })
    if (this.v.over) return this.finish(this.v)
    this.after()
  }

  destroy() {
    if (!this.alive && this.dead) return
    this.alive = false; this.dead = true
    clearInterval(this.timer)
    if (this.onResize) { removeEventListener('resize', this.onResize); try { this.tg?.tw.offEvent?.('viewportChanged', this.onResize); this.tg?.tw.offEvent?.('fullscreenChanged', this.onResize) } catch (e) {} }
    if (this.onKey) removeEventListener('keydown', this.onKey)
    this.teardownScene()
    this.el.remove(); document.body.classList.remove('in-battle')
    tgLeave(this.tg)
    if (B === this) B = null
  }
  teardownScene() {
    try { this.audio?.ambience(false); this.audio?.fire(false); this.audio?.destroy() } catch (e) {}
    try { this.hud?.destroy() } catch (e) { console.error(e) }
    try { this.stage?.destroy() } catch (e) { console.error(e) }
  }

  // safe call into the stage: 'dice.rest' etc.; errors are logged (QA collects them), never break the battle loop
  call(path, ...a) {
    const st = this.stage; if (!st) return
    const p = path.split('.'), name = p.pop(), obj = p.reduce((o, k) => o?.[k], st)
    const fn = obj?.[name]; if (typeof fn !== 'function') return
    try { return fn.apply(obj, a) } catch (e) { console.error('[b3d] stage.' + path, e) }
  }
  hudCall(name, ...a) { const fn = this.hud?.[name]; if (typeof fn !== 'function') return; try { return fn.apply(this.hud, a) } catch (e) { console.error('[b3d] hud.' + name, e) } }

  get me() { return this.v.f[this.v.me] }
  get myTurn() { return this.v.turn === this.v.me && !this.v.over }
  get skew() { return this._skew ?? 0 }
  foes() { return this.v.f.filter(f => f.team !== this.me.team) }
  allies() { return this.v.f.filter(f => f.team === this.me.team && f.i !== this.v.me) }
  fd(i) { return this.D[i] || this.v.f[i] }
  art(f) { return f.kind === 'mob' ? `/art/enemies/${f.mob}.webp?v=${AV_}` : avaArt(f.ava) }
  turnKey() { return this.v.round + ':' + this.v.turn }
  isFoe(i) { const f = this.v.f[i]; return !!f && f.team !== this.me.team }
  // id used by stage fx / hud.floatNum: 'me' for the player, fighter index for foes, null for allies (no 3D body)
  sid(i) { return i === this.v.me ? 'me' : this.isFoe(i) ? i : null }
  hid(i) { return i === this.v.me ? 'me' : i }
  aliveFoes() { return this.foes().filter(f => this.fd(f.i).hp > 0) }

  // ---------------- view sync ----------------
  render() {
    if (!this.hud || !this.alive) return
    this.fixTarget()
    this.vm = buildVm(this)
    this.hudCall('render', this.vm)
  }
  fixTarget() {
    const alive = this.aliveFoes()
    if (this.tgt < 0 || !alive.find(f => f.i === this.tgt)) this.tgt = alive.length ? alive.reduce((a, b) => this.fd(a.i).hp <= this.fd(b.i).hp ? a : b).i : -1
  }
  syncStage() {
    if (!this.stage) return
    this.fixTarget()
    const show = this.aliveFoes().length > 1 && !this.vm?.aoe ? this.tgt : -1
    if (show !== this.tgtShown) { this.tgtShown = show; this.call('setTarget', show) }
    for (const f of this.foes()) {
      const d = this.fd(f.i), it = f.kind === 'mob' && d.hp > 0 && f.intent ? { kind: f.intent[0], value: INTENT_KINDS.includes(f.intent[0]) ? f.intent[1] : null } : null
      const sig = JSON.stringify(it)
      if (this.intentSig[f.i] !== sig) { this.intentSig[f.i] = sig; this.call('setIntent', f.i, it) }
    }
    this.syncDice()
  }
  // dice on the altar follow the turn: cleared on others' turns, resting in the bowl before my throw, in the slots after it
  syncDice() {
    if (!this.stage || this.throwing) return
    const key = this.turnKey(), v = this.v
    if (!this.myTurn) { if (this.diceSig !== 'clear') { this.diceSig = 'clear'; this.call('dice.select', -1); this.call('dice.clear') } return }
    if (v.phase === 'roll' && !this.thrown) { if (this.diceSig !== 'rest:' + key) { this.diceSig = 'rest:' + key; this.call('dice.rest', rand3()) } return }
    const sig = `slots:${key}:${this.slots.join()}:${(this.me.dice || []).join()}`
    if (this.diceSig !== sig) { this.diceSig = sig; this.call('dice.toSlots', this.slots.slice(), (this.me.dice || [1, 1, 1]).slice()) }
    this.call('dice.select', v.phase === 'roll' ? this.sel : -1)
  }

  tick() {
    const v = this.v, cur = v.f[v.turn]
    let left = null
    if (!v.over && v.dl && cur && cur.kind === 'human') left = Math.max(0, Math.round(v.dl - Date.now() / 1000 + this.skew))
    if (left !== this.left) { this.left = left; this.render() }
  }

  // ---------------- input ----------------
  bindHud() {
    const on = (ev, fn) => { try { this.hud.on?.(ev, fn) } catch (e) { console.error('[b3d] hud.on ' + ev, e) } }
    on('act', () => this.mainAction())
    on('reroll', () => this.reroll())
    on('surrender', () => this.surrender(true))       // the HUD asks "surrender?" itself
    on('sound', () => { setSound(!soundOn()); this.audio.setMuted(!soundOn()); this.render() })
    on('tip', id => { if (+id) this.ack(+id) })
    on('card', a => this.onCard(a))
    on('play', k => this.playCard(typeof k === 'object' ? k.k : k))
    on('target', i => this.setTarget(+i))
    on('slot', s => this.tapToken(+s))
  }
  // same handlers the HUD triggers; used by QA and the keyboard
  ui(ev, arg) {
    return ({ act: () => this.mainAction(), reroll: () => this.reroll(), surrender: () => this.surrender(true), card: () => this.onCard(arg),
      play: () => this.playCard(arg), target: () => this.setTarget(arg), slot: () => this.tapToken(arg) })[ev]?.()
  }
  key(e) {
    if (e.target?.closest?.('input,textarea') || document.querySelector('.ov,.rs4,.result')) return
    if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); this.mainAction() }
    else if (e.key === 'r' || e.key === 'к') this.reroll()
    else if (['1', '2', '3'].includes(e.key)) this.tapToken(+e.key - 1)
  }

  bindPointer() {
    const el = this.el
    const onStage = e => e.target === el || e.target?.tagName === 'CANVAS' || !!e.target?.closest?.('[data-b3stage]')
    const pt = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    let down = null
    el.addEventListener('pointerdown', e => {
      this.audio?.unlock()
      if (!onStage(e) || !this.alive) return
      const [x, y] = pt(e)
      const foe = this.hitFoe(x, y)
      if (foe != null && this.aliveFoes().length > 1 && !(this.canThrow() && this.inTray(x, y))) return this.setTarget(foe)
      if (this.canThrow()) {
        down = e.pointerId; try { el.setPointerCapture(e.pointerId) } catch (x) {}
        this.call('dice.grab', x, y); this.audio.roll(); this.hudCall('tip', '')
        return
      }
      if (this.myTurn && this.v.phase === 'roll' && this.thrown) { const s = this.hitSlot(x, y); if (s >= 0) this.tapToken(s) }
    })
    el.addEventListener('pointermove', e => { if (down === e.pointerId) { const [x, y] = pt(e); this.call('dice.move', x, y) } })
    const up = e => {
      if (down !== e.pointerId) return; down = null
      const tops = this.call('dice.release')
      if (tops) this.landed()
    }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  }
  inTray(x, y) {
    const r = this.call('trayAnchor'); if (!r) return true
    const cx = r.x, cy = r.y, w = (r.w || 0) * .75 + 40, h = (r.h || 0) * .75 + 40
    return Math.abs(x - cx) < w && Math.abs(y - cy) < h
  }
  hitFoe(x, y) {
    let best = null, bd = 1e9
    for (const f of this.aliveFoes()) {
      const a = this.call('foeAnchor', f.i); if (!a) continue
      const top = a.top ?? a.y - 100, bot = a.bottom ?? a.y + 100, hw = Math.max(40, (bot - top) * .36)
      if (y < top - 10 || y > bot + 10 || Math.abs(x - a.x) > hw) continue
      const d = Math.abs(x - a.x); if (d < bd) { bd = d; best = f.i }
    }
    return best
  }
  hitSlot(x, y) {
    let best = -1, bd = 1e9
    for (let s = 0; s < 3; s++) { const a = this.call('slotAnchor', s); if (!a) continue; const d = Math.hypot(x - a.x, y - a.y); if (d < bd) { bd = d; best = s } }
    const r = this.call('trayAnchor'), lim = Math.max(48, (r?.w || 300) * .16)
    return bd <= lim ? best : -1
  }

  // ---------------- throw ----------------
  canThrow() { return this.myTurn && this.v.phase === 'roll' && !this.thrown && !this.busy && !this.throwing && this.stage?.dice?.mode !== 'fly' }
  autoThrow() {
    if (!this.canThrow()) return
    this.audio.roll(); this.hudCall('tip', '')
    const tops = this.call('dice.throwAuto')
    this.landed(!tops)
  }
  async diceDone() {
    const d = this.stage?.dice; if (!d) return
    let p; try { p = typeof d.done === 'function' ? d.done() : d.done } catch (e) { console.error(e) }
    await Promise.race([Promise.resolve(p).catch(() => {}), wait(4500)])
  }
  async landed(noThrow) {
    if (this.throwing) return
    this.busy = true; this.throwing = true; this.render()
    this.ack(1)
    if (!noThrow) { this.call('dice.setResult', this.me.dice.slice()); await this.diceDone() }
    if (!this.alive) return
    this.thrown = true; this.thrownTurn = this.turnKey()
    this.autoSlots()
    await wait(350)                                   // let the player read the result
    this.call('dice.toSlots', this.slots.slice(), this.me.dice.slice()); this.audio.toSlot()
    this.diceSig = `slots:${this.turnKey()}:${this.slots.join()}:${this.me.dice.join()}`
    await wait(720)
    this.throwing = false; this.busy = false; this.render(); this.syncDice()
    this.tip(2)
  }
  multiTip() {
    if (this.tgtTip || !this.myTurn || this.aliveFoes().length < 2) return
    this.tgtTip = true; setTimeout(() => this.alive && !this.tipN && this.hudCall('tip', LX().target, { at: 'foe', ms: 3000 }), 600)
  }
  autoSlots() {
    const d = this.me.dice, o = [0, 1, 2].sort((a, b) => d[b] - d[a])
    const low = this.fd(this.me.i).hp < this.me.mx * .35
    this.slots = low ? [o[1], o[0], o[2]] : [o[0], o[2], o[1]]
  }
  tapToken(s) {
    if (!(s >= 0 && s <= 2) || !this.myTurn || this.v.phase !== 'roll' || !this.thrown || this.busy) return
    sfx.tap()
    if (this.sel < 0) this.sel = s
    else if (this.sel === s) this.sel = -1
    else {
      const a = this.sel, x = this.slots[a]; this.slots[a] = this.slots[s]; this.slots[s] = x; this.sel = -1; haptic()
      this.call('dice.swap', a, s); this.audio.toSlot(); this.ack(2)
      this.diceSig = `slots:${this.turnKey()}:${this.slots.join()}:${this.me.dice.join()}`
    }
    this.call('dice.select', this.sel)
    this.render()
  }

  // ---------------- actions ----------------
  mainAction() {
    const v = this.v; if (!this.myTurn || this.busy || this.throwing || v.over) return
    if (v.phase === 'roll' && !this.thrown) return this.autoThrow()
    if (v.phase === 'roll') return this.commit()
    return this.endTurn()
  }
  async send(op, extra = {}) {
    this.busy = true; this.sending = true; this.render()
    try {
      const v = await api('battle/act', { bid: this.bid, op, tgt: this.tgt, ...extra })
      await this.apply(v)
    } catch (e) {
      errToast(e)
      try { await this.apply(await api('battle/get', { bid: this.bid, seq: -9 })) } catch (x) {}
    }
    this.busy = false; this.sending = false; if (this.alive) { this.render(); this.syncStage() }
    this.after()
  }
  async reroll() {
    const v0 = this.v
    if (!this.myTurn || v0.phase !== 'roll' || !this.thrown || this.busy || this.throwing || (this.me.rr || 0) <= 0) return
    const keep = [true, true, true]
    if (this.sel >= 0) keep[this.slots[this.sel]] = false; else keep.fill(false)
    this.sel = -1; this.call('dice.select', -1); this.busy = true; this.throwing = true; this.render()
    let v
    try { v = await api('battle/act', { bid: this.bid, op: 'reroll', keep }) }
    catch (e) { this.busy = false; this.throwing = false; this.render(); return errToast(e) }
    if (!this.alive) return
    this.audio.roll()
    this._skew = v.now - Date.now() / 1000
    this.lastE = v.e; this.v = v; this.D = clone(v.f)
    const tops = this.call('dice.throwAuto', { keep })
    if (tops) { this.call('dice.setResult', v.f[v.me].dice.slice()); await this.diceDone() }
    await wait(300)
    this.call('dice.toSlots', this.slots.slice(), v.f[v.me].dice.slice())
    this.diceSig = `slots:${this.turnKey()}:${this.slots.join()}:${v.f[v.me].dice.join()}`
    await wait(650)
    this.busy = false; this.throwing = false; this.render(); this.syncStage()
    if (v.over) this.finish(v)
  }
  commit() {
    sfx.tap(); haptic('medium'); this.ack(2); this.tip(0)
    this.sel = -1; this.call('dice.select', -1)
    this.send('commit', { slots: { a: this.slots[0], d: this.slots[1], r: this.slots[2] } })
  }
  onCard(a) {
    const k = typeof a === 'object' && a ? a.k : +a
    if (typeof a === 'object' && a?.play) return this.playCard(k)
    if (!this.me.hand?.[k] && k !== -1) return
    sfx.tap()
    this.cardSel = this.cardSel === k || k < 0 ? -1 : k
    this.render(); this.syncStage()   // forecasts and the target marker follow the selected card
  }
  playCard(k) {
    const h = this.me.hand?.[k]; if (!h || !this.myTurn || this.busy || this.throwing) return
    const c = CT.cards[h.c], mana = this.fd(this.v.me).mana ?? this.me.mana
    if (cardPreOnly(h.c) && this.v.phase === 'act') { this.hudCall('tip', LX().pre_only, { at: 'cards' }); sfx.fail(); return }
    if (c && c.cost > mana) { this.hudCall('tip', LX().low_mana, { at: 'cards' }); sfx.fail(); return }
    this.cardSel = -1; this.hudCall('peekCard', null)
    haptic('medium'); this.audio.card()
    if ((S.st?.tut ?? 4) >= 2) this.ack(3); if (this.tipN === 3) this.tip(0)
    this.send('play', { k })
  }
  endTurn() {
    sfx.tap(); this.cardSel = -1; this.hudCall('peekCard', null)
    const tut = S.st?.tut ?? 4; if (tut >= 2 && tut < 4) this.ack(tut + 1); this.tip(0)
    this.send('end')
  }
  setTarget(i) {
    if (!(i >= 0) || !this.isFoe(i) || this.fd(i).hp <= 0 || this.aliveFoes().length < 2) return
    if (this.tgt !== i) { this.tgt = i; sfx.tap(); haptic() }
    this.syncStage(); this.render()
  }
  surrender(yes) {
    if (this.v.over || this.done) return
    if (yes) return this.send('surrender')
    const o = document.createElement('div'); o.className = 'ov confirm'
    o.innerHTML = `<div class="sh"><h2>${t('surrender_q')}</h2><div class="row"><button class="btn dim" data-n>${t('no')}</button><button class="btn red" data-y>${t('yes')}</button></div></div>`
    document.body.appendChild(o)
    o.onclick = e => { if (e.target === o || e.target.closest('[data-n]')) o.remove() }
    $('[data-y]', o).onclick = () => { o.remove(); this.send('surrender') }
  }

  // ---------------- tutorial ----------------
  tip(n) {
    const tut = S.st?.tut ?? 4
    if (!n || tut >= 4) { if (this.tipN) this.hudCall('tip', ''); this.tipN = 0; return }
    if (n <= tut || this.tipN === n) return
    this.tipN = n
    // hint by action (docs/b3d/ux_balance.md 1.6): 2–5 words next to the object, closes when the step is done
    this.hudCall('tip', LX().tut[n], { sticky: true, at: ['', 'tray', 'slots', 'cards', 'act'][n], id: n })
  }
  ack(n) {
    if (this.tipN && this.tipN <= n) { this.hudCall('tip', ''); this.tipN = 0 }
    if (!S.st || (S.st.tut ?? 4) >= n) return
    S.st.tut = n; api('tut', { t: n }).catch(() => {})
  }

  // ---------------- applying server views ----------------
  async apply(v) {
    if (!this.alive) return
    this._skew = v.now - Date.now() / 1000
    const evs = (v.ev || []).filter(e => e.e > this.lastE)
    const prevTurnKey = this.turnKey(), wasMine = this.myTurn
    this.v = { ...this.v, f: this.v.f.map(f => ({ ...f, ...(v.f[f.i] || {}) })) }   // hands/dice update; hp replayed below
    for (const e of evs) { if (!this.alive) return; await this.play(e) }
    if (!this.alive) return
    this.lastE = v.e; this.v = v; this.D = clone(v.f)
    if (this.thrownTurn !== this.turnKey() || v.phase !== 'roll') this.thrown = false
    if (this.turnKey() !== prevTurnKey) {
      this.sel = -1; this.cardSel = -1; this.hudCall('peekCard', null)
      if (this.myTurn) { this.hudCall('turnBanner', t('your_turn')); haptic('light') }
      else if (wasMine && !this.sending && !v.over) { toast(LX().timeout); this.tip(0) }    // the server played the turn on timeout
    }
    this.syncStage(); this.render()
    if (this.myTurn && v.phase === 'act') { const tut = S.st?.tut ?? 4; if (tut === 2) this.tip(3); else if (tut === 3) this.tip(4) }
    if (this.myTurn && v.phase === 'roll') this.multiTip()
    if (v.over) this.finish(v)
  }

  // poll while others act
  async after() {
    if (this.polling) return
    this.polling = true
    try {
      while (this.alive && !this.v.over && !this.myTurn) {
        try { const v = await api('battle/get', { bid: this.bid, seq: this.v.seq }); if (!this.alive) return; await this.apply(v) }
        catch (e) { await wait(1500) }
      }
    } finally { this.polling = false }
    if (this.alive && this.myTurn && this.v.phase === 'roll' && !this.thrown) { this.tip(1); this.multiTip() }
  }

  float(i, n, kind) { this.hudCall('floatNum', this.hid(i), n, kind) }
  fx(name, i, ...a) { const s = this.sid(i); if (s != null) this.call('fx.' + name, s, ...a) }
  refresh() { this.render() }

  async play(e) {
    const D = this.D, me = this.v.me
    switch (e.t) {
      case 'turn': {
        const prev = this.v.f[this.v.turn], nxt = this.v.f[e.i]
        this.v.turn = e.i
        if (e.i !== me) {
          if (nxt && (!prev || prev.team !== nxt.team || prev.i === me)) this.hudCall('turnBanner', nxt.team === this.me.team ? t('ally_turn') : t('enemy_turn'), { enemy: nxt.team !== this.me.team })
          this.syncDice(); this.refresh()
        }
        await wait(e.i === me ? 50 : 250); break
      }
      case 'roll': {
        if (e.i !== me) { D[e.i].dice = e.dice; this.refresh(); if (this.isFoe(e.i)) this.audio.roll(); await wait(450) }
        break
      }
      case 'commit': {
        if (e.i === me) { if (e.fate) { this.call('fx.text', t('fate'), { tone: 'gold' }); sfx.big() } }
        else { if (e.fate) this.call('fx.text', t('fate'), { tone: 'blood' }); await wait(220) }
        break
      }
      case 'card': {
        if (e.i !== me) {
          const who = this.v.f[e.i]
          this.call('fx.text', `${fighterName(who)} ${t('opp_played')}: ${cname(e.c)}`, { tone: this.isFoe(e.i) ? 'ghost' : 'gold', card: e.c, lv: e.lv, by: e.i })
          sfx.hop(); await wait(900)
        } else { sfx.hop(); await wait(150) }
        D[e.i].mana = e.mana; break
      }
      case 'intent': { await wait(220); break }
      case 'dmg': case 'poison': case 'self': {
        const d = D[e.d]; d.hp = e.hp; d.arm = e.arm
        if (e.n || e.bl) {
          const crit = e.n >= 10, tgt = this.sid(e.d)
          if (e.t === 'dmg') {
            if (tgt != null && tgt !== 'me' && e.s >= 0) this.fx('slash', e.d)
            this.fx('hit', e.d, e.n, { crit, blocked: e.bl || 0 }); this.audio.hit(crit)
            if (e.d === me) haptic('heavy')
          } else if (e.t === 'poison') { this.fx('poison', e.d); this.fx('hit', e.d, e.n, { poison: true }); this.audio.poison() }
          else { this.fx('hit', e.d, e.n, { self: true }); sfx.fail() }
          if (e.d === me && e.n) this.call('fx.shake', crit ? .35 : .2)
          else if (crit) this.call('fx.shake', .25)
          if (e.bl) this.float(e.d, e.bl, 'block')
          if (e.n) setTimeout(() => this.alive && this.float(e.d, e.n, e.t === 'poison' ? 'poison' : crit && this.isFoe(e.d) ? 'crit' : 'dmg'), e.bl ? 180 : 0)
        }
        this.refresh(); await wait(crit_(e) ? 520 : 400); break
      }
      case 'heal': { D[e.d].hp = e.hp; this.fx('heal', e.d, e.n); this.float(e.d, e.n, 'heal'); this.audio.heal(); this.refresh(); await wait(320); break }
      case 'arm': { D[e.d].arm = e.arm; this.fx('shield', e.d, e.n); this.float(e.d, e.n, 'arm'); this.audio.shield(); this.refresh(); await wait(280); break }
      case 'st': {
        D[e.d].st = { ...(D[e.d].st || {}) }
        if (e.k === 'cleanse') { delete D[e.d].st.poison; delete D[e.d].st.weak } else D[e.d].st[e.k] = e.n
        if (e.k === 'poison') { this.fx('poison', e.d); this.audio.poison() }
        this.float(e.d, t('st_' + e.k) || '✦', 'st'); this.refresh(); await wait(260); break
      }
      case 'mana': { D[e.i].mana = e.n; if (e.i === me) { this.me.mana = e.n; this.refresh(); this.float(me, e.n, 'mana') } break }
      case 'die': {
        D[e.d].hp = 0
        if (this.isFoe(e.d)) { this.fx('death', e.d); this.intentSig[e.d] = 'null'; this.call('setIntent', e.d, null) }
        this.audio.death(); this.refresh(); await wait(this.isFoe(e.d) ? 900 : 500); break
      }
      case 'draw': case 'end': case 'over': break
    }
  }

  // ---------------- result screen (same as src/battle.js) ----------------
  finish(v) {
    if (this.done) return; this.done = true
    const win = v.over.win === this.me.team
    this.call('fx.text', win ? t('victory') : t('defeat'), { tone: win ? 'gold' : 'blood' })
    setTimeout(async () => {
      let rw = v.rw
      for (let k = 0; !rw && k < 4; k++) { await wait(500); try { rw = (await api('battle/get', { bid: this.bid, seq: -9 })).rw } catch (e) {} }
      rw = rw || {}
      let st = S.st; try { st = await api('state'); setState(st) } catch (e) {}
      if (!this.alive) return
      win ? sfx.big() : sfx.fail(); haptic(win ? 'heavy' : 'light')
      tgLeave(this.tg)            // the result screen is vertical: release the landscape lock
      if (getLang() === 'ru') return this.finishR4(v, win, rw, st, rw.got?.[0])
      this.finishEN(v, win, rw, st)
    }, 1100)
  }
  finishEN(v, win, rw, st) {
    const R = CT.ranks, ri = st.rank, next = R[ri + 1], lo = R[ri][0]
    const pct = next ? Math.max(0, Math.min(100, (st.rating - lo) / (next[0] - lo) * 100)) : 100
    const card = rw.got?.[0]
    const o = document.createElement('div'); o.className = 'result ' + (win ? 'win' : 'lose')
    o.innerHTML = `<div class="rs-rays"></div><div class="rs-in">
      <small class="rs-over">${t('match_over')}</small><h1>${win ? t('victory') : t('defeat')}</h1><p class="rs-sub">${win ? t('win_sub') : t('lose_sub')}</p>
      ${v.mode === 'boss' && rw.dmg != null ? `<p class="rs-sub">${t('boss_hp')}: −${rw.dmg}</p>` : ''}
      <div class="rs-ph"><i>◆</i>${win ? t('win_rewards') : t('rewards')}<i>◆</i></div>
      <div class="rs-pan">
        <div class="rp gold"><img src="${UI('rw_gold.png')}"><b>+${rw.gold || 0}</b><small>${t('gold')}</small></div>
        <div class="rp xp"><img src="${UI('rw_xp.png')}"><b>+${rw.xp || 0}</b><small>${t('xp')}</small></div>
      </div>
      ${win && st.streak > 1 ? `<p class="rs-streak">🔥 ${t('streak')}: ×${st.streak}</p>` : ''}
      ${card ? `<div class="rs-new"><div class="ribbon">${t('new_card')}</div><div class="rs-card">${cardHTML(card, { lv: st.cards[card]?.lv })}</div></div>` : ''}
      ${rw.rating != null ? `<div class="rs-rank"><div class="rr-l"><i class="rk big rk${ri}"></i><small>${CT.ranks[ri][2]}</small></div>
        <div class="rr-m"><b>${st.rating}</b><small>${t('pts')}</small><span class="rr-d ${rw.rating >= 0 ? 'up' : 'dn'}">${rw.rating >= 0 ? '+' : ''}${rw.rating}</span>
        <div class="pbar"><i style="width:${pct}%"></i></div>${next ? `<small class="rr-to">${t('to_rank', { r: next[2], n: next[0] - st.rating })}</small>` : ''}</div>
        ${next ? `<div class="rr-l dim"><i class="rk big rk${ri + 1}"></i><small>${next[2]}</small></div>` : ''}</div>` : ''}
      <div class="rs-btns"><button class="imgbtn" id="rsAgain"><img src="${UI('btn_again.png')}"><b class="ib-r">${t('again')}</b></button><button class="imgbtn" id="rsOk"><img src="${UI('btn_menu.png')}"><b class="ib-r">${t('to_menu')}</b></button></div></div>`
    document.body.appendChild(o)
    gsap.fromTo($('h1', o), { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: .55, ease: 'back.out(1.6)' })
    gsap.fromTo($$('.rs-in > *:not(h1)', o), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .35, stagger: .07, delay: .25 })
    const done = again => { o.remove(); this.destroy(); this.onEnd && this.onEnd(v, again) }
    $('#rsOk', o).onclick = () => done(false)
    $('#rsAgain', o).onclick = () => done(true)
  }
  // RU result screen per reference r4 (copied from src/battle.js finishR4)
  finishR4(v, win, rw, st, card) {
    const P = (x, y, w, h) => `left:calc(${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`
    const R = f => `/art/r/${f}?v=${AV_}`
    const sp = n => String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    const pl = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c }
    const RK = CT.ranks, ri = st.rank, next = RK[ri + 1], rn = i => RK[i]?.[1] || ''
    const lo = RK[ri][0], pct = next ? Math.max(0, Math.min(1, (st.rating - lo) / (next[0] - lo))) : 1
    const secs = Math.max(0, Math.round((Date.now() - (this.bornAt || Date.now())) / 1000))
    const mmss = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`
    const own = card && st.cards[card], cr = card && CT.cards[card]?.r
    const rib = card ? (own?.n > 1 ? `КАРТА ×${own.n}` : 'НОВАЯ КАРТА!') : 'КАРТА НЕ ВЫПАЛА'
    const sub = v.mode === 'boss' && rw.dmg != null ? `Урон боссу: −${rw.dmg}` : win ? 'Соперник повержен • Победа одержана!' : 'Судьба отвернулась • Попробуй ещё раз'
    const dr = rw.rating
    const o = document.createElement('div'); o.className = 'rs4 ' + (win ? 'win' : 'lose')
    o.innerHTML = `<div class="rs4-s"><img class="rs4-bg" src="${R(win ? 'rs_win.webp' : 'rs_lose.webp')}" alt="">
      <span class="rs4-ava" style="${P(40, 28, 116, 116)}"><img src="${avaArt(st.ava)}" onerror="this.remove()"></span>
      <b class="rs4-name" style="${P(226, 34, 300, 34)}">${esc(st.name)}</b>
      <b class="rs4-lv" style="${P(66, 154, 82, 34)}">LVL ${st.lvl}</b>
      <b class="rs4-num" style="${P(752, 28, 70, 40)}">${fitN(sp(st.gems), 70, 30)}</b>
      <b class="rs4-num" style="${P(926, 28, 112, 40)}">${fitN(sp(st.gold), 112, 30)}</b>
      ${win ? '' : `<i class="rs4-plate" style="${P(150, 170, 852, 250)}"></i><h1 class="rs4-h" style="${P(150, 210, 852, 170)}">Поражение</h1>`}
      <p class="rs4-sub" style="${P(300, 414, 552, 42)}">${sub}</p>
      <p class="rs4-ph" style="${P(400, 512, 352, 40)}">${win ? 'НАГРАДЫ ЗА ПОБЕДУ' : 'НАГРАДЫ'}</p>
      <b class="rs4-rw g" style="${P(220, 698, 274, 76)}">+${sp(rw.gold || 0)}</b>
      <b class="rs4-rw x" style="${P(640, 698, 274, 76)}">+${sp(rw.xp || 0)}</b>
      <p class="rs4-pill fire" style="${P(306, 824, 182, 36)}">${win ? `Серия побед: ×${Math.max(1, st.streak || 1)}` : 'Серия прервана'}</p>
      <p class="rs4-pill" style="${P(686, 824, 200, 36)}">Время матча: ${mmss}</p>
      <p class="rs4-sm" style="${P(430, 878, 292, 34)}">${card ? t('r_' + cr).toUpperCase() + ' КАРТА' : ''}</p>
      <b class="rs4-rib" style="${P(392, 922, 368, 66)};--fs:${Math.min(54, Math.floor(540 / rib.length))}">${rib}</b>
      <div class="rs4-card" style="${P(401, 1000, 350, 504)}">${card ? cardHTML(card, { lv: own?.lv }) : '<div class="rs4-q"><b>?</b></div>'}</div>
      ${card ? `<p class="rs4-added" style="${P(380, 1526, 392, 40)}">Карта добавлена в коллекцию<i>✓</i></p>` : ''}
      <b class="rs4-rt" style="${P(470, 1610, 212, 70)}">${sp(st.rating)}</b>
      <p class="rs4-rk" style="${P(236, 1694, 180, 36)}">${rn(ri)}</p>
      ${next ? `<p class="rs4-rk" style="${P(726, 1694, 180, 36)}">${rn(ri + 1)}</p>` : ''}
      ${dr != null ? `<b class="rs4-dr${dr < 0 ? ' dn' : ''}" style="${P(864, 1574, 66, 34)}">${dr >= 0 ? '+' : '−'}${Math.abs(dr)}</b>` : ''}
      <i class="rs4-bar" style="${P(228, 1743, Math.max(22, 694 * pct), 22)}"></i>
      <i class="rs4-knob" style="left:calc(${228 + 694 * pct - 22} * var(--u));top:calc(${1754 - 22} * var(--u))"></i>
      <p class="rs4-lo" style="${P(212, 1780, 124, 30)}">${sp(st.rating)}</p>
      ${next ? `<p class="rs4-hi" style="${P(812, 1780, 124, 30)}">${sp(next[0])}</p>
      <p class="rs4-to" style="${P(340, 1778, 472, 34)}">До ранга «${rn(ri + 1)}» осталось ${next[0] - st.rating} ${pl(next[0] - st.rating, 'очко', 'очка', 'очков')}</p>` : ''}
      <p class="rs4-ft" style="${P(372, 1998, 440, 32)}">Кости Судьбы • Сезон: ${t('season_name')}</p>
      <button class="rs4-hit" id="rsAgain" style="${P(178, 1852, 386, 130)}" aria-label="${t('again')}"></button>
      <button class="rs4-hit" id="rsOk" style="${P(632, 1852, 334, 130)}" aria-label="${t('to_menu')}"></button>
    </div>`
    document.body.appendChild(o)
    gsap.fromTo(o, { opacity: 0 }, { opacity: 1, duration: .3 })
    gsap.fromTo($('.rs4-h', o) || $('.rs4-sub', o), { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: .55, ease: 'back.out(1.6)' })
    gsap.fromTo($$('.rs4-rw', o), { scale: .4, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, delay: .3, stagger: .1, ease: 'back.out(2)' })
    gsap.fromTo($('.rs4-card', o), { scale: .5, opacity: 0, y: 40 }, { scale: 1, opacity: 1, y: 0, duration: .55, delay: .55, ease: 'back.out(1.5)' })
    gsap.fromTo([$('.rs4-bar', o), $('.rs4-knob', o)], { opacity: 0 }, { opacity: 1, duration: .4, delay: .8 })
    const done = again => { o.remove(); this.destroy(); this.onEnd && this.onEnd(v, again) }
    $('#rsOk', o).onclick = () => done(false)
    $('#rsAgain', o).onclick = () => done(true)
  }
}
const crit_ = e => e.n >= 10

// =====================================================================================================
// Mocks (?mock=1, or when stage.js / hud.js are missing): flat DOM stand-ins with the contract's API,
// so the logic can be run against the real server without WebGL.
// =====================================================================================================
function mockStage(host, opt = {}) {
  const box = document.createElement('div'); box.dataset.b3stage = '1'
  box.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse at 50% 70%,#2a1b33,#07050a 70%);overflow:hidden'
  host.appendChild(box)
  let W = 1, H = 1, foes = [], vals = [1, 2, 3], order = [0, 1, 2], mode = 'rest', sel = -1, hidden = false, tgt = -1, intents = {}, donePr = Promise.resolve(), doneRes = null
  const dEls = [0, 1, 2].map(() => { const d = document.createElement('b'); d.style.cssText = 'position:absolute;width:44px;height:44px;margin:-22px;border-radius:8px;background:#e9dcc2;color:#2a1810;display:flex;align-items:center;justify-content:center;font:700 22px serif;transition:left .4s,top .4s,opacity .3s;box-shadow:0 4px 10px #000a'; box.appendChild(d); return d })
  const slotEls = [0, 1, 2].map(s => { const d = document.createElement('i'); d.style.cssText = 'position:absolute;width:60px;height:60px;margin:-30px;border-radius:50%;border:2px solid #6b5326'; box.appendChild(d); return d })
  const tray = document.createElement('i'); tray.style.cssText = 'position:absolute;border-radius:50%;border:2px solid #4a3a5a;background:#120c18'; box.insertBefore(tray, box.firstChild)
  const foeBox = document.createElement('div'); box.appendChild(foeBox)
  const fxl = document.createElement('div'); fxl.style.cssText = 'position:absolute;left:0;right:0;top:40%;text-align:center;color:#ffd98a;font:700 20px serif;pointer-events:none;text-shadow:0 2px 8px #000'; box.appendChild(fxl)
  const foePos = k => { const n = foes.length || 1; return { x: W * (.5 + (k - (n - 1) / 2) * .22), top: H * .1, bottom: H * .5 } }
  const trayA = () => ({ x: W / 2, y: H * .66, w: Math.min(W * .32, 420), h: H * .17 })
  const slotA = s => ({ x: W / 2 + (s - 1) * Math.min(W * .1, 130), y: H * .85 })
  const pos = k => {
    if (mode === 'slots') { const s = order.indexOf(k); return slotA(s) }
    const t = trayA(); return { x: t.x + (k - 1) * 56 + (mode === 'fly' ? (Math.random() - .5) * 60 : 0), y: t.y + (mode === 'hold' ? -20 : 0) }
  }
  const draw = () => {
    const t = trayA(); Object.assign(tray.style, { left: t.x - t.w / 2 + 'px', top: t.y - t.h / 2 + 'px', width: t.w + 'px', height: t.h + 'px' })
    slotEls.forEach((e, s) => { const a = slotA(s); e.style.left = a.x + 'px'; e.style.top = a.y + 'px'; e.style.borderColor = s === sel ? '#ffd98a' : '#6b5326' })
    dEls.forEach((e, k) => { const p = pos(k); e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; e.textContent = mode === 'fly' ? '?' : vals[k]; e.style.opacity = hidden ? 0 : 1 })
    foeBox.innerHTML = foes.map((f, k) => { const p = foePos(k), it = intents[f.i]; return `<div data-b3foe="${f.i}" style="position:absolute;left:${p.x - 70}px;top:${p.top}px;width:140px;height:${p.bottom - p.top}px;border-radius:12px;background:url('${f.art}') center/cover;opacity:${f.dead ? .25 : 1};outline:${f.i === tgt ? '2px solid #ffd98a' : 'none'}">${it ? `<b style="position:absolute;left:50%;top:-18px;transform:translateX(-50%);color:#ff9a4a;font:700 16px serif">${it.kind} ${it.value ?? ''}</b>` : ''}</div>` }).join('')
  }
  const land = () => { mode = 'rest'; hidden = false; draw(); opt.onLand?.(); doneRes?.() }
  const throwIt = () => { mode = 'fly'; hidden = false; donePr = new Promise(r => { doneRes = r }); draw(); for (let i = 0; i < 4; i++) setTimeout(() => opt.onClack?.(.5), 120 * i); setTimeout(land, 650); return vals.slice() }
  const say = (txt, c = '#ffd98a') => { fxl.style.color = c; fxl.textContent = txt; clearTimeout(say.t); say.t = setTimeout(() => fxl.textContent = '', 1400) }
  const st = {
    mock: true,
    resize() { W = host.clientWidth || 1; H = host.clientHeight || 1; draw() },
    destroy() { box.remove() },
    setFoes(l) { foes = l.slice(0, 3); draw() },
    setTarget(i) { tgt = i; draw() },
    setIntent(i, it) { intents[i] = it; draw() },
    foeAnchor(i) { const k = foes.findIndex(f => f.i === i); if (k < 0) return null; const p = foePos(k); return { x: p.x, y: (p.top + p.bottom) / 2, top: p.top, bottom: p.bottom } },
    slotAnchor: s => slotA(s), trayAnchor: () => trayA(),
    dice: {
      get mode() { return mode },
      rest(v) { vals = v.slice(); mode = 'rest'; hidden = false; sel = -1; draw() },
      grab() { if (mode === 'fly') return; mode = 'hold'; draw() },
      move() {},
      release() { return mode === 'hold' ? throwIt() : null },
      throwAuto() { return throwIt() },
      setResult(v) { vals = v.slice() },
      get done() { return donePr },
      toSlots(o, v) { order = o.slice(); vals = v.slice(); mode = 'slots'; hidden = false; draw() },
      swap(a, b) { const x = order[a]; order[a] = order[b]; order[b] = x; draw() },
      select(s) { sel = s; draw() },
      clear() { hidden = true; mode = 'rest'; sel = -1; draw() },
      screenPos: k => pos(k),
    },
    fx: {
      hit(i, n, o = {}) { say(`${i === 'me' ? 'Ты' : '#' + i}: −${n}${o.crit ? ' КРИТ' : ''}`, '#ff6a5a') },
      slash() {}, heal(i, n) { say(`+${n}`, '#8fe08a') }, shield(i, n) { say(`🛡${n}`, '#8ab8ff') }, poison() {}, death(i) { say('†') },
      text(s, o = {}) { say(s, o.tone === 'blood' ? '#ff6a5a' : o.tone === 'ghost' ? '#c9b8ff' : '#ffd98a') }, shake() {},
    },
  }
  st.resize()
  return st
}

function mockHud(root, stage, { t }) {
  const el = document.createElement('div'); el.dataset.b3hud = '1'
  el.style.cssText = 'position:absolute;inset:0;pointer-events:none;color:#e9dcc2;font:13px "PT Serif",serif'
  root.appendChild(el)
  const H = {}; const emit = (k, a) => (H[k] || []).forEach(f => f(a))
  const btn = 'pointer-events:auto;background:#1a1220cc;border:1px solid #8a6a2a;color:#e9dcc2;border-radius:8px;padding:6px 10px;font:13px serif;cursor:pointer'
  let vm = null
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-b3]'); if (!b) return
    const a = b.dataset.b3, x = b.dataset.x
    if (a === 'card') emit('card', +x); else if (a === 'play') emit('card', { k: +x, play: true }); else if (a === 'target') emit('target', +x)
    else if (a === 'slot') emit('slot', +x); else emit(a)
  })
  const hud = {
    mock: true,
    on(k, f) { (H[k] = H[k] || []).push(f) },
    destroy() { el.remove() },
    render(v) {
      vm = v
      const fa = f => stage.foeAnchor(f.i) || { x: 0, top: 0 }
      el.innerHTML = `<div style="position:absolute;left:10px;top:8px">${t('round')} ${v.round} ${v.timerText ? '· ⌛ ' + v.timerText : ''} ${v.myTurn ? '· ' + v.phase : ''}</div>
        <button data-b3="surrender" style="${btn};position:absolute;right:10px;top:8px">⚑</button>
        ${v.foes.map(f => { const a = fa(f); return `<div data-b3="target" data-x="${f.i}" style="pointer-events:auto;position:absolute;left:${a.x + 72}px;top:${a.top}px;width:150px;${f.tgt ? 'color:#ffd98a' : ''}${f.dead ? ';opacity:.4' : ''}">${esc(f.name)}${f.boss ? ' ☠' : ''}<br>${f.hp}/${f.mx} 🛡${f.arm}${f.plr ? `<br>🎲${(f.dice || []).join(',')} ◆${f.mana} ▤${f.nh}` : ''}${Object.keys(f.st).length ? '<br>' + JSON.stringify(f.st) : ''}${f.act ? ' ◀' : ''}</div>` }).join('')}
        <div data-b3me style="position:absolute;left:10px;bottom:10px">${esc(v.me.name)} ${v.me.hp}/${v.me.mx} 🛡${v.me.arm} ◆${v.me.mana} ${Object.keys(v.me.st).length ? JSON.stringify(v.me.st) : ''}
          ${v.allies.map(a => `<br>${esc(a.name)} ${a.hp}/${a.mx}${a.act ? ' ◀' : ''}`).join('')}</div>
        ${v.slots.map((s, i) => { const a = stage.slotAnchor(i); return `<button data-b3="slot" data-x="${i}" style="${btn};position:absolute;left:${a.x - 45}px;top:${a.y + 30}px;width:90px;padding:2px;${v.sel === i ? 'border-color:#ffd98a' : ''}">${s.preview || s.label}</button>` }).join('')}
        <div style="position:absolute;left:50%;bottom:6px;transform:translateX(-50%);display:flex;gap:4px">${v.hand.map(h => `<button data-b3="card" data-x="${h.k}" style="${btn};width:74px;font-size:11px;${h.playable ? '' : 'opacity:.5;'}${v.cardSel === h.k ? 'border-color:#ffd98a' : ''}">${h.cost}◆ ${esc(h.name)}</button>`).join('')}</div>
        ${v.cardSel >= 0 && v.hand[v.cardSel] ? `<div style="position:absolute;left:50%;bottom:64px;transform:translateX(-50%);${btn}">${esc(v.hand[v.cardSel].text)} <button data-b3="play" data-x="${v.cardSel}" style="${btn}" ${v.hand[v.cardSel].playable ? '' : 'disabled'}>${t('play_card')}</button></div>` : ''}
        <div style="position:absolute;right:10px;bottom:10px;display:flex;gap:6px">
          ${v.rerolls ? `<button data-b3="reroll" style="${btn}">${t('reroll')} ${v.rerolls}${v.rerollOne ? ' (1)' : ''}</button>` : ''}
          <button data-b3="act" style="${btn};${v.action.style === 'main' ? 'background:#8a6a2a' : ''}" ${v.action.enabled ? '' : 'disabled'}>${v.action.label || '—'}</button></div>
        <div data-b3tip style="position:absolute;left:50%;top:22%;transform:translateX(-50%);max-width:320px;text-align:center">${hud._tip || ''}</div>
        <div data-b3banner style="position:absolute;left:0;right:0;top:30%;text-align:center;font:700 28px serif;color:#ffd98a">${hud._ban || ''}</div>`
    },
    peekCard() {},
    tip(s) { hud._tip = s || ''; vm && hud.render(vm) },
    turnBanner(s) { hud._ban = s; vm && hud.render(vm); clearTimeout(hud._bt); hud._bt = setTimeout(() => { hud._ban = ''; vm && hud.render(vm) }, 1200) },
    floatNum(i, n, kind) {
      const a = i === 'me' ? { x: 80, top: root.clientHeight - 60 } : stage.foeAnchor(i) || { x: 60, top: 60 }
      const e = document.createElement('b'); e.textContent = (['dmg', 'crit', 'poison'].includes(kind) ? '−' : typeof n === 'number' ? '+' : '') + n
      e.style.cssText = `position:absolute;left:${a.x}px;top:${a.top + 20}px;font:700 22px serif;color:${{ dmg: '#ff5a4a', crit: '#fff1c9', poison: '#7fd36a', heal: '#8fe08a', arm: '#8ab8ff', block: '#8ab8ff', mana: '#b48aff' }[kind] || '#e9dcc2'};transition:transform .7s,opacity .7s .3s`
      el.appendChild(e); requestAnimationFrame(() => { e.style.transform = 'translateY(-40px)'; e.style.opacity = 0 }); setTimeout(() => e.remove(), 1100)
    },
  }
  return hud
}
