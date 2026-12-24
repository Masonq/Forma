import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GiCrystalShine, GiStack, GiDramaMasks, GiFlyingFlag, GiHearts, GiCardPlay } from 'react-icons/gi';
import { Card, Back, SynIcon, BuffIcon } from './Card.jsx';
import { CARDS } from './data.js';
import { prefs, buzz, sfx } from './sys.js';
import { burst, bolt } from './fx.js';
import { net } from './net.js';
import { describe } from './i18n.js';

const COL = { shadow: '#9b6bff', void: '#d05cff', eclipse: '#ff9d5c', oath: '#ffcf66', blade: '#b9c8ff' };
const wait = ms => new Promise(r => setTimeout(r, ms));
const el = id => document.getElementById(id);
const mid = id => { const r = el(id)?.getBoundingClientRect(); return r ? [r.left + r.width / 2, r.top + r.height / 2] : [innerWidth / 2, innerHeight / 2]; };

export default function Duel({ feed, t, onEnd, down }) {
  const [v, setV] = useState(null), [sel, setSel] = useState(null), [busy, setBusy] = useState(true), [show, setShow] = useState(null);
  const [floats, setFloats] = useState([]), [banner, setBanner] = useState(null), [call, setCall] = useState(null), [emo, setEmo] = useState({}), [menu, setMenu] = useState(null), [end, setEnd] = useState(0), [left, setLeft] = useState(30), [info, setInfo] = useState(null), [hint, setHint] = useState('');
  const q = useRef([]), run = useRef(false), root = useRef(), fid = useRef(0), alive = useRef(true), sent = useRef(false), vr = useRef(null);
  const put = x => { vr.current = x; setV(x); };
  const float = (id, text, kind) => { const [x, y] = mid(id), k = ++fid.current; setFloats(f => [...f, { k, x, y, text, kind }]); setTimeout(() => alive.current && setFloats(f => f.filter(z => z.k !== k)), 900); };
  const shake = () => prefs.fx && root.current?.animate([0, -4, 4, -3, 3, 0].map(y => ({ transform: `translate(${y / 2}px,${y}px)` })), { duration: 160 });
  const spot = (mine, l) => `u-${mine ? 'me' : 'opp'}-${l}`, face = mine => mine ? 'h-me' : 'h-opp';

  useEffect(() => () => { alive.current = false; }, []);
  useEffect(() => { feed.current = m => {
    if (m.t === 'state') { q.current.push(m); pump(); }
    if (m.t === 'emote') emote('opp', m.k);
    if (m.t === 'illegal') { sent.current = false; }
  }; const p = feed.pending || []; feed.pending = []; p.forEach(m => feed.current(m)); return () => { feed.current = null; }; }, []);

  async function pump() {
    if (run.current) return; run.current = true;
    while (q.current.length && alive.current) {
      const m = q.current.shift(); setBusy(true); setSel(null); setHint('');
      const skip = document.hidden || q.current.length > 1;
      if (!vr.current && m.ev.length) put(m.ev[0].v);
      if (!skip) for (const e of m.ev) { if (!alive.current) return; await one(e); }
      put(m.v); setShow(null); sent.current = false; setBusy(false); setEnd(Date.now() + m.left);
      if (m.v.over) { await wait(m.ev.length ? 500 : 0); if (alive.current) onEnd(m.v); }
    }
    run.current = false;
  }

  async function one(e) {
    const m = e.mine;
    switch (e.t) {
      case 'turn': put(e.v); setBanner(m ? t.yourTurn : t.oppTurn); if (m) { sfx('turn'); buzz('medium'); } await wait(780); setBanner(null); break;
      case 'play': {
        const c = CARDS[e.id], col = COL[c.tags[0]]; setShow({ id: e.id, m }); sfx(c.type === 'unit' ? 'play' : 'spell'); buzz('light');
        await wait(m ? 620 : 950); setShow(null); put(e.v); await wait(40);
        if (c.type === 'unit') { const [x, y] = mid(spot(m, e.l)); burst(x, y, c.rar === 'legendary' ? 46 : 20, col, 4.5); if (c.rar === 'legendary') shake(); }
        else { const [x, y] = [innerWidth / 2, innerHeight * .42]; burst(x, y, 40, col, 6); for (let i = 0; i < 4; i++) bolt(x, y, x + (Math.random() - .5) * innerWidth, m ? y - 160 : y + 160, col); }
        await wait(280); break; }
      case 'attack': {
        const a = el(spot(m, e.l))?.firstElementChild, d = m ? -1 : 1; a?.animate([{ transform: 'none' }, { transform: `translateY(${-d * 10}px) scale(1.04)`, offset: .3 }, { transform: `translateY(${d * 46}px) scale(1.08)`, offset: .6 }, { transform: 'none' }], { duration: 420, easing: 'ease-in-out' });
        await wait(250); const [x, y] = mid(e.hero ? face(!m) : spot(!m, e.l)); burst(x, y, 12, '#ffd87a', 5); if (e.hero) { const [p, r] = mid(spot(m, e.l)); bolt(p, r, x, y, '#ffcf66'); } break; }
      case 'hit': put(e.v); float(spot(m, e.l), '-' + e.n, 'dmg'); sfx(e.n >= 5 ? 'big' : 'hit'); buzz('medium'); if (e.n >= 5) shake(); await wait(330); break;
      case 'hero': put(e.v); float(face(m), '-' + e.n, 'dmg big'); sfx(e.n >= 5 ? 'big' : 'hit'); buzz('medium'); if (e.n >= 5) shake(); await wait(420); break;
      case 'heal': put(e.v); float(face(m), '+' + e.n, 'heal'); sfx('heal'); { const [x, y] = mid(face(m)); burst(x, y, 14, '#7dffb0', 2.5); } await wait(330); break;
      case 'shield': put(e.v); sfx('shield'); { const [x, y] = mid(spot(m, e.l)); burst(x, y, 16, '#ffe9a8', 4); } await wait(300); break;
      case 'die': { const [x, y] = mid(spot(m, e.l)); burst(x, y, 30, '#8b5cf6', 5); sfx('die'); put(e.v); await wait(380); break; }
      case 'syn': put(e.v); setCall({ kind: 'syn', k: e.k, m }); sfx('buff'); await wait(m ? 950 : 750); setCall(null); break;
      case 'buff': put(e.v); setCall({ kind: 'buff', k: e.k, m }); sfx('buff'); await wait(m ? 1200 : 850); setCall(null); break;
      case 'draw': put(e.v); if (m) sfx('pick'); await wait(m ? 260 : 120); break;
      case 'fx': case 'freeze': case 'thaw': put(e.v); if (e.k === 'shield') sfx('shield'); await wait(e.k === 'artend' ? 100 : 260); break;
      case 'end': put(e.v); shake(); sfx('big'); buzz('heavy'); { const [x, y] = mid(face(!e.won)); burst(x, y, 60, '#ffcf66', 8); } await wait(900); break;
      default: put(e.v);
    }
  }

  const mine = v && !busy && v.mine && !v.over;
  useEffect(() => { if (!mine) return; let beep = 99; const f = () => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); setLeft(s); if (s <= 5 && s > 0 && s < beep) { beep = s; sfx('tick'); } }; f(); const i = setInterval(f, 250); return () => clearInterval(i); }, [mine, end]);

  if (!v) return <div className="duel" />;
  const card = sel && v.me.cards.find(c => c.uid === sel), C = card && CARDS[card.id];
  const want = C && (C.type === 'unit' ? 'me' : C.target ? 'opp' : 'any');
  const emote = (who, k) => { setEmo(x => ({ ...x, [who]: k })); setTimeout(() => alive.current && setEmo(x => ({ ...x, [who]: undefined })), 2200); };
  const act = m => { if (!mine || sent.current) return; if (net.send(m)) { sent.current = true; setSel(null); setHint(''); setBusy(true); } };
  const legal = c => { const k = CARDS[c.id]; if (c.cost > v.me.mana) return t.noMana; if (k.target && !v.opp.board.some(Boolean)) return t.noTarget; return ''; };
  const pick = c => { sfx('pick'); buzz('light'); if (!mine) { setInfo(c.id); return; } setSel(sel === c.uid ? null : c.uid); setHint(sel === c.uid ? '' : legal(c)); };
  const lane = (side, l) => { if (card && !legal(card) && (want === side || want === 'any')) { if (want === 'opp' && !v.opp.board[l]) return; act({ t: 'play', uid: card.uid, lane: want === 'any' ? null : l }); return; } const u = v[side].board[l]; if (u) setInfo(u.id); };
  const drop = (c, p) => {
    const why = legal(c); if (!mine) return; if (why) { setHint(why); setSel(c.uid); return; }
    const k = CARDS[c.id], hit = document.elementsFromPoint(p.x, p.y).map(e => e.closest?.('[data-lane]')).find(Boolean), need = k.type === 'unit' ? 'me' : k.target ? 'opp' : null;
    if (!need) { if (p.y < el('hand').getBoundingClientRect().top - 10) act({ t: 'play', uid: c.uid, lane: null }); return; }
    if (hit && hit.dataset.side === need && (need === 'me' || v.opp.board[+hit.dataset.lane])) act({ t: 'play', uid: c.uid, lane: +hit.dataset.lane });
  };

  const Row = side => <div className={`row ${side}`}>{v[side].board.map((u, l) => {
    const on = card && !hint && (want === side || want === 'any' && side === 'me') && (side === 'me' || u);
    return <button key={l} id={`u-${side}-${l}`} data-lane={l} data-side={side} className={`slot ${on ? 'on' : ''} ${u ? 'has' : ''}`} aria-label={u ? CARDS[u.id].name : String(l + 1)} onClick={() => lane(side, l)}>
      <span className="holder"><AnimatePresence mode="popLayout">{u && <motion.span key={u.uid} className={`unit ${u.ready ? '' : 'nap'}`} initial={{ scale: 1.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: .7, opacity: 0, filter: 'brightness(2.2) saturate(0)' }} transition={{ duration: .28 }}><Card id={u.id} u={u} /></motion.span>}</AnimatePresence></span>
    </button>; })}</div>;

  const Side = side => { const p = v[side], B = p.buff && BuffIcon[p.buff.k]; return <div className={`side ${side} ${v.mine === (side === 'me') ? 'act' : ''}`}>
    <div className="ava" id={`h-${side}`}><img src={`/art/ava_${side}.webp?v=${__V__}`} alt="" /><AnimatePresence>{emo[side] !== undefined && <motion.span className="say" initial={{ scale: .6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>{t.emotes[emo[side]]}</motion.span>}</AnimatePresence></div>
    <div className="who"><div className="nm"><b>{p.name}</b>{side === 'opp' && <small>{t.bot}</small>}</div><div className="hp"><i style={{ width: p.hp / 30 * 100 + '%' }} /><span><GiHearts />{p.hp}</span></div></div>
    <div className="marks">
      {p.art && <button className="mark art" onClick={() => setInfo(p.art.id)} aria-label={CARDS[p.art.id].name}><img src={`/art/mini/${p.art.id}.webp?v=${__V__}`} alt="" /><em>{p.art.left}</em></button>}
      {p.syn.map(k => { const I = SynIcon[k]; return <button key={k} className="mark syn" onClick={() => setCall({ kind: 'syn', k, m: side === 'me', hold: 1 })} aria-label={t.syn[k][0]}><I /></button>; })}
      {B && <button className="mark buff" onClick={() => setCall({ kind: 'buff', k: p.buff.k, m: side === 'me', hold: 1 })} aria-label={t.buff[p.buff.k][0]}><B /></button>}
    </div>
  </div>; };

  const n = v.me.cards.length, CI = call && (call.kind === 'syn' ? SynIcon : BuffIcon)[call.k];
  return <div className="duel" ref={root}>
    <div className="dtop">{Side('opp')}<div className="oh" aria-hidden="true"><i />{v.opp.hand}</div><button className="ico" onClick={() => setMenu('quit')} aria-label={t.surrender}><GiFlyingFlag /></button></div>
    <div className="table">
      {Row('opp')}
      <div className="mid">
        <AnimatePresence mode="wait">{banner ? <motion.div key="b" className="banner" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>{banner}</motion.div>
          : mine ? <motion.div key="t" className={`clock ${left <= 5 ? 'hot' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}><i style={{ transform: `scaleX(${left / 30})` }} /><span>{card && !hint ? (want === 'me' ? t.pickLane : want === 'opp' ? t.pickFoe : C.name) : t.yourTurn}</span><b>{left}</b></motion.div>
          : <div key="n" className="clock off"><span>{v.mine ? t.yourTurn : t.oppTurn}</span></div>}</AnimatePresence>
      </div>
      {Row('me')}
    </div>
    <div className="dbar">{C && !hint && <div className="tip"><b>{C.name}.</b> {describe(C, t).join('. ') || `${t[C.type]}, ${C.atk}/${C.hp}`}</div>}{Side('me')}
      <div className="mana" aria-label={`Mana ${v.me.mana}/${v.me.cap}`}><b><GiCrystalShine />{v.me.mana}<small>/{v.me.cap}</small></b><span>{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < v.me.mana ? 'f' : i < v.me.cap ? 'e' : ''} />)}</span></div>
    </div>
    <div className="hand" id="hand" style={{ '--n': n }}>
      <AnimatePresence>{v.me.cards.map((c, i) => { const k = i - (n - 1) / 2, on = sel === c.uid; return <motion.button key={c.uid} layout="position" className={`hc ${on ? 'on' : ''}`} style={{ zIndex: on ? 30 : i }} aria-label={`${CARDS[c.id].name}, ${c.cost}`}
        initial={{ y: 120, opacity: 0 }} animate={{ y: on ? -24 : Math.abs(k) * 4, rotate: on ? 0 : k * 3.2, scale: on ? 1.08 : 1, opacity: 1 }} exit={{ y: -90, opacity: 0, transition: { duration: .18 } }} transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        drag={mine} dragSnapToOrigin dragMomentum={false} dragElastic={1} whileDrag={{ zIndex: 60, scale: 1.12, rotate: 0, pointerEvents: 'none' }} onDragStart={() => { setSel(c.uid); setHint(legal(c)); }} onDragEnd={(e, i2) => drop(c, { x: i2.point.x - scrollX, y: i2.point.y - scrollY })} onTap={() => pick(c)}>
        <span className="sway" style={{ animationDelay: -i * .45 + 's' }}><Card id={c.id} cost={c.cost} dim={mine && c.cost > v.me.mana} /></span></motion.button>; })}</AnimatePresence>
    </div>
    <div className="dbot">
      <span className="dk" title={t.deckLeft}><GiStack />{v.me.deck}<small>/40</small></span>
      {card ? <button className="btn ghost" onClick={() => setInfo(card.id)}>{C.name}</button> : <button className="btn ghost" disabled={!mine} onClick={() => act({ t: 'pass' })}>{t.pass}</button>}
      {card && want === 'any' && !hint ? <button className="btn gold sm" onClick={() => act({ t: 'play', uid: card.uid, lane: null })}><GiCardPlay />{t.cast}</button> : <button className="ico" onClick={() => setMenu('emo')} aria-label="Emotes"><GiDramaMasks /></button>}
    </div>
    {hint && <div className="toast">{hint}</div>}{down && <div className="toast">{t.offline}</div>}
    <AnimatePresence>{show && <motion.div key="s" className="showcase" initial={{ opacity: 0, scale: .5, y: show.m ? 160 : -160 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .55 }} transition={{ duration: .26, ease: [.2, .8, .2, 1] }}><Card id={show.id} full t={t} /></motion.div>}</AnimatePresence>
    <AnimatePresence>{call && <motion.div key="c" className={`call ${call.kind} ${call.hold ? 'hold' : ''}`} onClick={() => setCall(null)} initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}><i><CI /></i><div><b>{t[call.kind][call.k][0]}</b><p>{t[call.kind][call.k][1]}</p></div></motion.div>}</AnimatePresence>
    <div className="floats" aria-hidden="true">{floats.map(f => <span key={f.k} className={f.kind} style={{ left: f.x, top: f.y }}>{f.text}</span>)}</div>
    {info && <div className="modal" onClick={() => setInfo(null)}><div className="bigcard"><Card id={info} full t={t} /></div></div>}
    {menu === 'emo' && <div className="modal" onClick={() => setMenu(null)}><div className="sheet emos">{t.emotes.map((x, i) => <button key={i} className="btn ghost" onClick={() => { emote('me', i); net.send({ t: 'emote', k: i }); }}>{x}</button>)}</div></div>}
    {menu === 'quit' && <div className="modal" onClick={() => setMenu(null)}><div className="sheet" onClick={e => e.stopPropagation()}><h3>{t.surrenderQ}</h3><button className="btn gold" onClick={() => setMenu(null)}>{t.no}</button><button className="btn ghost" onClick={() => { net.send({ t: 'surrender' }); setMenu(null); }}>{t.yes}</button></div></div>}
  </div>;
}
