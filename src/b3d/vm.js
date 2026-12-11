// Builds the view-model (vm) for the HUD from the battle controller state. Pure: reads, never mutates.
// Contract: src/b3d/CONTRACT.md (vm shape) + docs/b3d/ux_balance.md part 1 (forecasts, button labels, "before strike" cards).
// Fields beyond the contract are marked "extra".
import { t, getLang } from '../i18n.js'
import { CT, cname, ename, effText, effects, enemyArt, avaArt } from '../cards.js'
import { soundOn } from '../sfx.js'

export const SLOT_KEYS = ['attack', 'defense', 'resource']
export const INTENT_KINDS = ['atk', 'aoe', 'def', 'heal', 'poison', 'buff', 'weak']
export const TURN_SEC = 45

const L = {
  ru: { dmg: 'Урон', arm: 'Броня', mana: 'Мана', armor: 'броня', hit: 'Бей', apply: 'Применить', foe_turn: 'Ход соперника', pre: 'до удара', pre_only: 'только до удара',
    low_mana: 'Мало маны', more: 'Ещё', no_rr: 'Нет бросков', ghost: 'призрак', you: 'Ты',
    intent: { atk: 'Атака', aoe: 'Удар по всем', def: 'Защита', heal: 'Лечение', poison: 'Яд', buff: 'Мощь', weak: 'Слабость' },
    tut: { 1: 'Встряхни и брось', 2: 'Тап по гнезду — поменять', 3: 'Карта за ману', 4: 'Конец хода' }, target: 'Тап по врагу — сменить цель',
    timeout: 'Время вышло — ход сыгран за тебя' },
  en: { dmg: 'Damage', arm: 'Armor', mana: 'Mana', armor: 'armor', hit: 'Strike', apply: 'Apply', foe_turn: 'Opponent turn', pre: 'before strike', pre_only: 'before strike only',
    low_mana: 'Not enough mana', more: 'Reroll', no_rr: 'No rerolls', ghost: 'shadow', you: 'You',
    intent: { atk: 'Attack', aoe: 'Hits all', def: 'Defend', heal: 'Heal', poison: 'Poison', buff: 'Might', weak: 'Weaken' },
    tut: { 1: 'Shake and throw', 2: 'Tap a slot to swap', 3: 'Spend mana on cards', 4: 'End turn' }, target: 'Tap an enemy to retarget',
    timeout: 'Time is up — the turn was played for you' },
}
export const LX = () => L[getLang() === 'ru' ? 'ru' : 'en']

export const fighterName = f => (f.kind === 'mob' ? ename(f.mob) : f.name) || ''
export const fighterArt = f => (f.kind === 'mob' ? enemyArt(f.mob) : avaArt(f.ava))
const clean = st => Object.fromEntries(Object.entries(st || {}).filter(([, n]) => n))

// cards that only make sense before the dice are committed (engine clears boost/atkplus at end of turn)
const PRE_OPS = new Set(['boost', 'atkplus', 'dice', 'reroll'])
const PRE_ONLY_OPS = new Set(['boost', 'atkplus'])
export const cardPre = cid => { const e = CT.cards[cid]?.eff || []; return e.some(([op]) => PRE_OPS.has(op)) }
export const cardPreOnly = cid => { const e = CT.cards[cid]?.eff || []; return e.length > 0 && e.every(([op]) => PRE_ONLY_OPS.has(op)) }

// attack value the attack slot will deal (same formula as the server's commit)
export function attackValue(dice, k, st = {}) {
  let a = (dice[k] || 0) * (st.boost ? 2 : 1) + (st.atkplus || 0)
  if (dice[0] && dice[0] === dice[1] && dice[1] === dice[2]) a = Math.floor(a * 1.5) + 2
  return a
}
// engine.hit(): weak on the source first, then armor (unless pierce)
function hitCalc(n, src, tgt, pierce) {
  if (n <= 0 || tgt.hp <= 0) return { lost: 0, arm: tgt.arm }
  if (src?.st?.weak) n = Math.round(n * 0.7)
  let arm = tgt.arm || 0
  if (!pierce) { const b = Math.min(arm, n); arm -= b; n -= b }
  return { lost: Math.min(tgt.hp, n), arm }
}
const triple = d => d[0] && d[0] === d[1] && d[1] === d[2]

// expected effect of the enemy turn on my side (mobs only: their intents are public; players are unknown)
function incoming(c, sim) {
  const v = c.v, meF = v.f[v.me]
  for (const f of v.f) {
    if (f.team === meF.team || f.kind !== 'mob' || !f.intent || sim[f.i].hp <= 0) continue
    const [op, val] = f.intent
    const mine = v.f.filter(x => x.team === meF.team && sim[x.i].hp > 0)
    if (op === 'atk') { const tg = mine.reduce((a, b) => (sim[a.i].hp < sim[b.i].hp || (sim[a.i].hp === sim[b.i].hp && a.i < b.i) ? a : b), mine[0]); if (tg) applyHit(sim, f, tg.i, val) }
    else if (op === 'aoe') mine.forEach(x => applyHit(sim, f, x.i, val))
  }
}
function applyHit(sim, src, i, n, pierce) { const r = hitCalc(n, sim[src.i], sim[i], pierce); sim[i].hp -= r.lost; sim[i].arm = r.arm; return r.lost }

// Simulates what my pending action does: committing the dice (roll phase, after the throw) or the selected card.
function simulate(c) {
  const v = c.v, me = v.me, meF = v.f[me]
  const sim = {}; v.f.forEach(f => { const d = c.D[f.i] || f; sim[f.i] = { hp: Math.max(0, d.hp), arm: d.arm || 0, st: { ...(d.st || {}) }, mx: f.mx } })
  const roll = v.phase === 'roll', tgt = c.tgt
  const foes = v.f.filter(f => f.team !== meF.team)
  const pickT = () => { const a = foes.filter(f => sim[f.i].hp > 0); return a.find(f => f.i === tgt) || a.reduce((x, y) => (sim[x.i].hp < sim[y.i].hp || (sim[x.i].hp === sim[y.i].hp && x.i < y.i) ? x : y), a[0]) }
  let atk = null, dealt = 0
  // selected card first (cards before the strike change the strike)
  const h = c.cardSel >= 0 ? meF.hand?.[c.cardSel] : null
  if (h && CT.cards[h.c]) {
    let t0 = pickT()
    for (const [op, n] of effects(h.c, h.lv)) {
      const s = sim[me]
      if (['dmg', 'pierce', 'exec', 'fate'].includes(op) && t0) {
        const val = op === 'exec' ? n * (sim[t0.i].hp <= sim[t0.i].mx * 0.3 ? 2 : 1) : op === 'fate' ? (meF.dice || []).reduce((a, b) => a + b, 0) * n : n
        dealt += applyHit(sim, { i: me }, t0.i, val, op === 'pierce')
        if (sim[t0.i].hp <= 0) t0 = pickT() || t0
      } else if (op === 'aoe') foes.forEach(f => { if (sim[f.i].hp > 0) dealt += applyHit(sim, { i: me }, f.i, n) })
      else if (op === 'arm') s.arm += n
      else if (op === 'teamarm') v.f.forEach(f => { if (f.team === meF.team && sim[f.i].hp > 0) sim[f.i].arm += n })
      else if (op === 'heal') s.hp = Math.min(s.mx, s.hp + n)
      else if (op === 'life') s.hp = Math.min(s.mx, s.hp + dealt)
      else if (op === 'self') s.hp = Math.max(0, s.hp - n)
      else if (op === 'boost') s.st.boost = 1
      else if (op === 'atkplus') s.st.atkplus = (s.st.atkplus || 0) + n
    }
  }
  const dice = meF.dice || [0, 0, 0]
  if (roll && c.thrown && dice[0]) {
    const st = sim[me].st
    atk = attackValue(dice, c.slots[0], st)
    const t1 = pickT()
    if (t1) { const before = sim[t1.i].hp; applyHit(sim, { i: me }, t1.i, atk); atk = { n: atk, lost: before - sim[t1.i].hp, i: t1.i, arm: (c.D[t1.i] || t1).arm || 0 } }
    else atk = { n: atk, lost: 0, i: -1, arm: 0 }
    sim[me].arm += dice[c.slots[1]] || 0
  }
  const afterMine = Object.fromEntries(Object.entries(sim).map(([i, x]) => [i, x.hp]))
  incoming(c, sim)
  return { sim, afterMine, atk }
}

export function buildVm(c) {
  const v = c.v, D = c.D, meF = v.f[v.me], meD = D[v.me] || meF, X = LX()
  const myTurn = v.turn === v.me && !v.over
  const roll = myTurn && v.phase === 'roll'
  const cur = v.f[v.turn]
  const foes = v.f.filter(f => f.team !== meF.team)
  const allies = v.f.filter(f => f.team === meF.team && f.i !== v.me)
  const many = foes.filter(f => (D[f.i]?.hp ?? f.hp) > 0).length > 1
  const hasDice = (roll && c.thrown) || (myTurn && v.phase === 'act')
  const dice = meF.dice || [0, 0, 0]
  const mana = myTurn ? (meD.mana ?? meF.mana ?? 0) : 0
  const fc = myTurn && !c.busy ? simulate(c) : null
  const selCard = c.cardSel >= 0 ? meF.hand?.[c.cardSel] : null
  const aoeSel = !!selCard && (CT.cards[selCard.c]?.eff || []).some(([op]) => op === 'aoe' || op === 'poisonall')
  const hand = (meF.hand || []).map((h, k) => {
    const cd = CT.cards[h.c] || {}, preOnly = cardPreOnly(h.c), late = preOnly && myTurn && v.phase === 'act'
    const okMana = (cd.cost ?? 99) <= mana
    return { id: h.c, k, name: cname(h.c), cost: cd.cost ?? 0, text: effText(h.c, h.lv), rarity: cd.r, suit: cd.suit, lv: h.lv || 1,
      pre: cardPre(h.c),                                  // extra: show the "before strike" mark
      tag: cardPre(h.c) ? (late ? X.pre_only : X.pre) : '', // extra: label for that mark
      playable: myTurn && !c.busy && okMana && !late,
      why: late ? X.pre_only : !okMana ? X.low_mana : '' }  // extra: reason when not playable (hud shows it on the play button)
  })
  // main button: Throw -> "Strike N" (apply) -> End turn
  let action
  if (v.over) action = { label: '', enabled: false, style: 'wait' }
  else if (!myTurn) {
    const lbl = cur && cur.team === meF.team ? t('ally_turn') : cur && cur.kind !== 'mob' ? X.foe_turn : t('enemy_turn')
    action = { label: lbl, enabled: false, style: 'wait' }
  }
  else if (v.phase === 'roll' && !c.thrown) action = { label: t('tap_throw'), enabled: !c.busy && !c.throwing, style: 'main' }
  else if (v.phase === 'roll') { const a = fc?.atk; action = { label: a && a.lost > 0 ? `${X.hit} ${a.lost}` : X.apply, enabled: !c.busy, style: 'main' } }
  else {
    const left = hand.some(h => h.playable)
    action = { label: t('end_turn'), enabled: !c.busy, style: 'end', warn: left }  // extra: warn — playable cards remain
  }
  const rr = meF.rr || 0
  const canReroll = roll && c.thrown && rr > 0 && !c.busy && !c.throwing
  const fcOf = i => (fc ? Math.max(0, fc.sim[i].hp) : null)
  const meHp = Math.max(0, meD.hp), meFc = fcOf(v.me)
  return {
    round: v.round,
    timer: c.left,                          // seconds left in the current human turn, null when no timer
    timerMax: TURN_SEC,
    timerText: c.left != null && c.left > 0 ? `${Math.floor(c.left / 60)}:${String(c.left % 60).padStart(2, '0')}` : '',
    phase: v.phase, myTurn, waiting: !myTurn && !v.over, over: !!v.over,
    mode: v.mode, turn: v.turn,             // extra
    sound: soundOn(),                       // extra: hud shows the sound toggle and emits 'sound'
    me: { i: v.me, name: meF.name, ava: avaArt(meF.ava), hp: meHp, mx: meF.mx, arm: meD.arm || 0, mana, st: clean(meD.st),
      rr, deck: meF.deck_n ?? meF.nd, disc: meF.disc_n,
      fc: meFc != null && meFc !== meHp ? meFc : null,
      forecast: meFc != null && meFc !== meHp ? { from: meHp, to: meFc, text: `${X.you} ${meHp} → ${meFc}` } : null },
    allies: allies.map(a => {
      const x = D[a.i] || a, hp = Math.max(0, x.hp), f2 = fcOf(a.i)
      return { i: a.i, name: a.name, ava: avaArt(a.ava), hp, mx: a.mx, arm: x.arm || 0, st: clean(x.st), act: v.turn === a.i, dead: x.hp <= 0,
        fc: f2 != null && f2 !== hp ? f2 : null }
    }),
    foes: foes.map(f => {
      const x = D[f.i] || f, mob = f.kind === 'mob', dead = x.hp <= 0, hp = Math.max(0, x.hp)
      let it = null
      if (mob && !dead && f.intent) {
        const k = f.intent[0], raw = f.intent[1], weak = x.st?.weak && (k === 'atk' || k === 'aoe')
        const val = INTENT_KINDS.includes(k) ? (weak ? Math.round(raw * 0.7) : raw) : null
        it = { kind: k, value: val, raw, text: X.intent[k] || '' }
      }
      const to = fc ? Math.max(0, fc.afterMine[f.i]) : null
      return { i: f.i, name: fighterName(f), art: fighterArt(f), hp, mx: f.mx, arm: x.arm || 0, st: clean(x.st),
        plr: !mob, ghost: f.kind === 'ghost', sub: f.kind === 'ghost' ? X.ghost : '', boss: !!f.boss, intent: it,
        dice: mob ? null : (x.dice || f.dice || []).filter(d => d > 0), mana: mob ? null : (x.mana ?? f.mana), nh: mob ? null : f.nh,
        fc: to != null && to !== hp ? to : null,
        forecast: to != null && to !== hp ? { from: hp, to, text: `${fighterName(f)} ${hp} → ${to}` } : null,
        tgt: many && !aoeSel && f.i === c.tgt && !dead, act: v.turn === f.i, dead }
    }),
    slots: SLOT_KEYS.map((key, s) => {
      const k = c.slots[s], val = hasDice ? dice[k] : 0
      let preview = ''
      if (hasDice) {
        if (s === 0) {
          const a = roll && fc?.atk ? fc.atk : { n: attackValue(dice, k, meD.st || {}), lost: null, arm: 0 }
          preview = `${X.dmg} ${a.n}${triple(dice) ? ' ✦' : ''}${roll && a.arm > 0 && a.lost != null ? ` → ${a.lost} (${X.armor} ${a.arm})` : ''}`
        } else if (s === 1) preview = `${X.arm} +${val}`
        else preview = `${X.mana} +${val}`
      }
      return { v: val, label: t(key), key, preview }
    }),
    sel: roll && c.thrown ? c.sel : -1,
    hand, cardSel: c.cardSel,
    aoe: aoeSel,                              // extra: selected card hits all foes (hide the single-target marker)
    rerolls: canReroll ? rr : 0,
    rerollOne: canReroll && c.sel >= 0,      // extra: reroll applies to the selected slot only
    rerollLabel: rr > 0 ? `${X.more} ${rr}` : X.no_rr, // extra: "Ещё 1" / "Нет бросков"
    throwHint: roll && !c.thrown && !c.busy && !c.throwing,
    multiTarget: many,
    action,
  }
}
