import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { GiCrossedSwords, GiCardPickup, GiSettingsKnobs, GiLaurelCrown, GiBrokenShield, GiFootsteps, GiPunchBlast, GiDeathSkull } from 'react-icons/gi';
import '@fontsource/cinzel/latin-700.css'; import '@fontsource/cinzel/latin-ext-700.css';
import '@fontsource/playfair-display-sc/cyrillic-700.css';
import '@fontsource/manrope/latin-500.css'; import '@fontsource/manrope/latin-700.css'; import '@fontsource/manrope/latin-800.css'; import '@fontsource/manrope/latin-ext-500.css'; import '@fontsource/manrope/latin-ext-700.css'; import '@fontsource/manrope/latin-ext-800.css'; import '@fontsource/manrope/cyrillic-500.css'; import '@fontsource/manrope/cyrillic-700.css'; import '@fontsource/manrope/cyrillic-800.css';
import './style.css';
import { Card, Back, TagIcon, artUrl } from './Card.jsx';
import Duel from './Duel.jsx';
import { CARDS, LIST, DECKS } from './data.js';
import { LANGS, tr } from './i18n.js';
import { prefs, save, bootTelegram, unlock, sfx, buzz } from './sys.js';
import { net } from './net.js';
import { mount, setAmbient, burst, refresh } from './fx.js';

const Swap = ({ k, children }) => <motion.main key={k} className={`scr s-${k}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>{children}</motion.main>;

function Lobby({ t, me, deck, setDeck, find }) {
  return <><header className="lob-top"><div className="ava big"><img src={`/art/ava_me.webp?v=${__V__}`} alt="" /></div><div className="who"><b>{me.name}</b><span>{t.wins} <i>{me.wins}</i> · {t.losses} <i>{me.losses}</i></span></div></header>
    <h1 className="logo"><span>Shadow</span><span>Duel</span></h1>
    <div className="lob-low">
      <div className="decks" role="radiogroup" aria-label={t.deck}>{Object.entries(DECKS).map(([k, d]) => { const A = TagIcon[d.tags[0]], B = TagIcon[d.tags[1]]; return <button key={k} role="radio" aria-checked={deck === k} className={`deck ${deck === k ? 'on' : ''}`} onClick={() => { sfx('pick'); buzz('light'); setDeck(k); }}>
        <img src={artUrl(d.list.at(-2))} alt="" /><span className="dt"><A /><B /></span><b>{d.name}</b></button>; })}</div>
      <p className="deckd">{t.deckD[deck]}</p>
      <button className="btn gold find" onClick={find}>{t.find}</button>
    </div></>;
}

function Collection({ t }) {
  const [f, setF] = useState([]), [big, setBig] = useState(null);
  const list = LIST.filter(c => !f.length || f.some(x => c.tags.includes(x) || c.rar === x));
  return <><h2>{t.cards}<small>{list.length}/40</small></h2>
    <div className="chips"><button className={!f.length ? 'on' : ''} onClick={() => setF([])}>{t.all}</button>{Object.entries(TagIcon).map(([k, I]) => <button key={k} className={f.includes(k) ? 'on' : ''} aria-pressed={f.includes(k)} onClick={() => setF(f.includes(k) ? f.filter(x => x !== k) : [...f, k])}><I />{t.tags[k]}</button>)}</div>
    <div className="grid">{list.map(c => <button key={c.id} onClick={() => { sfx('pick'); setBig(c.id); }} aria-label={c.name}><Card id={c.id} /></button>)}</div>
    {big && <div className="modal" onClick={() => setBig(null)}><div className="bigcard"><Card id={big} full t={t} /></div></div>}</>;
}

function Settings({ t, set, how }) {
  const Row = (k, label) => <button className="opt" role="switch" aria-checked={prefs[k]} onClick={() => { set({ [k]: !prefs[k] }); if (k === 'fx') { refresh(); if (prefs.fx) setAmbient(20); } sfx('tap'); buzz('light'); }}><span>{label}</span><i className={prefs[k] ? 'on' : ''} /></button>;
  return <><h2>{t.settings}</h2><div className="panel"><div className="opt col"><span>{t.lang}</span><div className="chips">{Object.entries(LANGS).map(([k, n]) => <button key={k} className={prefs.lang === k ? 'on' : ''} onClick={() => set({ lang: k })}>{n}</button>)}</div></div>
    {Row('sound', t.sound)}{Row('haptic', t.haptic)}{Row('fx', t.effects)}<button className="opt" onClick={how}><span>{t.howto}</span></button></div><p className="credit">{t.icons}</p></>;
}

function How({ t, done }) {
  const [i, setI] = useState(0), art = ['nyx', 'aurelian', 'veil_of_eclipse'][i];
  return <div className="modal how"><div className="hbar">{t.how.map((_, k) => <i key={k} className={k <= i ? 'on' : ''} />)}</div>
    <motion.div key={i} className="hcard" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}><div className="bigcard sm"><Card id={art} full t={t} /></div><h3>{t.how[i][0]}</h3><p>{t.how[i][1]}</p></motion.div>
    <button className="btn gold" onClick={() => { sfx('tap'); i < 2 ? setI(i + 1) : done(); }}>{i < 2 ? t.next : t.start}</button></div>;
}

function Result({ t, v, again, home }) {
  const top = v.won ? 'win' : 'lose', hero = v.won ? 'aurelian' : 'nyx';
  useEffect(() => { sfx(top); buzz(v.won ? 'win' : 'heavy'); if (v.won) setTimeout(() => burst(innerWidth / 2, innerHeight * .4, 60, '#ffcf66', 8), 450); }, []);
  const S = (I, n, l) => <div><I /><b>{n}</b><small>{l}</small></div>;
  return <div className={`res ${top}`}><motion.h1 initial={{ scale: .7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .5 }}>{v.won ? t.victory : t.defeat}</motion.h1>
    <motion.div className="bigcard sm" initial={{ scale: .4, opacity: 0, rotate: -6 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: .6, delay: .15 }}><Card id={hero} big /></motion.div>
    <motion.div className="stats" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6 }}>{S(GiFootsteps, Math.ceil(v.n / 2), t.turns)}{S(GiPunchBlast, v.me.dealt, t.dealt)}{S(GiDeathSkull, v.me.kills, t.kills)}</motion.div>
    <motion.div className="acts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}><button className="btn gold" onClick={again}>{t.again}</button><button className="btn ghost" onClick={home}>{t.lobby}</button></motion.div></div>;
}

function App() {
  const [ready, setReady] = useState(false), [scr, setScr] = useState('lobby'), [me, setMe] = useState({ name: 'Duelist', wins: 0, losses: 0 }), [down, setDown] = useState(false), [res, setRes] = useState(null), [, up] = useState(0), [how, setHow] = useState(false), [bad, setBad] = useState(false), [pct, setPct] = useState(0);
  const feed = useRef(null), now = useRef(scr), stop = useRef(0); now.current = scr;
  const t = tr(prefs.lang), set = p => { save(p); up(x => x + 1); document.documentElement.lang = prefs.lang; };
  const go = s => { sfx('tap'); setScr(s); };
  useEffect(() => { document.documentElement.lang = prefs.lang; setAmbient(scr === 'duel' ? 12 : 22); }, [scr]);
  useEffect(() => {
    net.on = m => {
      if (m.t === 'down') return setDown(true);
      if (m.t === 'hello') { setDown(false); setMe(m.me); setReady(true); if (!m.duel && now.current === 'duel') setScr('lobby'); return; }
      if (m.t === 'error') return setBad(true);
      if (feed.current) feed.current(m);
      else if (m.t === 'state') { (feed.pending ||= []).push(m); if (!stop.current) setScr('duel'); }
    };
    net.connect();
    // art that is needed at once; the rest loads quietly afterwards
    const first = ['/art/lobby.webp', '/art/arena.webp', ...['common','rare','epic','legendary'].map(r=>`/art/frame_${r}.webp`), '/art/back.webp', '/art/ava_me.webp', '/art/ava_opp.webp'].map(x => /ava|frame_x/.test(x) ? x + '?v=' + __V__ : x).concat(LIST.map(c => artUrl(c.id)));
    let n = 0; Promise.all(first.map(u => new Promise(ok => { const i = new Image(); i.onload = i.onerror = () => { setPct(++n / first.length); ok(); }; i.src = u; }))).then(() => { setPct(1); setTimeout(() => LIST.forEach(c => { new Image().src = artUrl(c.id, 1); }), 1500); });
  }, []);
  const search = () => { if (stop.current) return; feed.pending = []; go('find'); stop.current = setTimeout(() => { stop.current = 0; if (!net.send({ t: 'start', deck: prefs.deck })) { setScr('lobby'); } }, 1900); };
  const find = () => { unlock(); if (!prefs.seen) { setHow('go'); return; } search(); };
  const load = !ready || pct < 1;
  return <>
    <div className={`bg ${scr === 'duel' ? 'arena' : 'hall'}`} /><canvas className="pfx" ref={e => e && !e.d && (e.d = 1, mount(e))} />
    {load ? <main className="scr s-load"><h1 className="logo"><span>Shadow</span><span>Duel</span></h1><div className="lbar"><i style={{ transform: `scaleX(${pct})` }} /></div><p>{bad ? t.openIn : t.loading}</p></main> :
      <AnimatePresence mode="wait">
        {scr === 'lobby' && <Swap k="lobby"><Lobby t={t} me={me} deck={prefs.deck} setDeck={d => set({ deck: d })} find={find} /></Swap>}
        {scr === 'cards' && <Swap k="cards"><Collection t={t} /></Swap>}
        {scr === 'settings' && <Swap k="settings"><Settings t={t} set={set} how={() => setHow('see')} /></Swap>}
        {scr === 'find' && <Swap k="find"><div className="vs"><div className="ava huge l"><img src={`/art/ava_me.webp?v=${__V__}`} alt="" /></div><div className="ring" /><div className="ava huge r"><img src={`/art/ava_opp.webp?v=${__V__}`} alt="" /></div></div><h2>{t.searching}</h2><button className="btn ghost" onClick={() => { clearTimeout(stop.current); stop.current = 0; go('lobby'); }}>{t.cancel}</button></Swap>}
        {scr === 'duel' && <Swap k="duel"><Duel feed={feed} t={t} down={down} onEnd={v => { setRes(v); setMe(m => ({ ...m, wins: m.wins + (v.won ? 1 : 0), losses: m.losses + (v.won ? 0 : 1) })); setScr('result'); }} /></Swap>}
        {scr === 'result' && res && <Swap k="result"><Result t={t} v={res} again={search} home={() => go('lobby')} /></Swap>}
      </AnimatePresence>}
    {!load && ['lobby', 'cards', 'settings'].includes(scr) && <nav>{[['cards', GiCardPickup, t.cards], ['lobby', GiCrossedSwords, t.duel], ['settings', GiSettingsKnobs, t.settings]].map(([k, I, l]) => <button key={k} className={scr === k ? 'on' : ''} aria-current={scr === k ? 'page' : undefined} onClick={() => { unlock(); go(k); buzz('light'); }}><I /><span>{l}</span></button>)}</nav>}
    {down && !load && scr !== 'duel' && <div className="toast">{t.offline}</div>}
    {how && <How t={t} done={() => { set({ seen: true }); const g = how === 'go'; setHow(false); if (g) search(); }} />}
  </>;
}
addEventListener('pointerdown', unlock);
bootTelegram().then(() => createRoot(document.getElementById('root')).render(<App />));
