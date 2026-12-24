import React from 'react';
import { GiBroadsword, GiHearts, GiCrystalShine, GiHood, GiCheckedShield, GiEclipse, GiVortex, GiCrossedSwords, GiQueenCrown, GiSnowflake1, GiHourglass, GiPunchBlast, GiMoon, GiWingedSword, GiFangs, GiTwoShadows, GiSunbeams, GiCrown, GiEchoRipples, GiBloodySword, GiCrystalGrowth, GiShield } from 'react-icons/gi';
import { CARDS } from './data.js';
import { describe } from './i18n.js';
export const TagIcon = { shadow: GiHood, oath: GiCheckedShield, eclipse: GiEclipse, void: GiVortex, blade: GiCrossedSwords, legendary: GiQueenCrown };
export const SynIcon = { pact: GiHood, oath: GiCheckedShield, cycle: GiEclipse, blade: GiCrossedSwords, harvest: GiVortex, aura: GiCrown };
export const BuffIcon = { surge: GiTwoShadows, aegis: GiShield, bloom: GiCrystalGrowth, echo: GiEchoRipples, fury: GiBloodySword, leech: GiFangs, resonance: GiSunbeams, phantom: GiMoon };
export const artUrl = (id, big) => `/art/${big ? 'full' : 'mini'}/${id}.webp?v=${__V__}`;

export function Badge({ k, children, mod = '' }) { return <span className={`gem g-${k} ${mod}`}><i>{k === 'atk' ? <GiBroadsword /> : k === 'hp' ? <GiHearts /> : <GiCrystalShine />}</i><b>{children}</b></span>; }

/* u: live unit on the table (current numbers); full: large card with rules text */
export const Card = React.memo(function Card({ id, u, cost, full, big, t, dim }) {
  const c = CARDS[id], Tag = TagIcon[c.tags[0]], unit = c.type === 'unit';
  const atk = u ? u.atk : c.atk, hp = u ? u.hp : c.hp, price = cost ?? c.cost;
  return <div className={`card r-${c.rar} t-${c.type} ${full ? 'full' : 'mini'} ${dim ? 'dim' : ''}`}>
    <div className="art"><img src={artUrl(id, full || big)} alt={c.name} draggable="false" /></div>
    <div className="frame" />
    {!u && <Badge k="cost" mod={price < c.cost ? 'up' : ''}>{price}</Badge>}
    <span className="tag"><Tag /></span>
    <div className="plate"><span>{c.name}</span></div>
    {full && t && <div className="rules">
      <em>{t[c.type]} · {t[c.rar]} · {c.tags.map(x => t.tags[x]).join(', ')}</em>
      {describe(c, t).map((s, i) => <p key={i}>{s}</p>)}
    </div>}
    {unit && <><Badge k="atk" mod={u && atk > c.atk ? 'up' : ''}>{atk}</Badge><Badge k="hp" mod={u && hp < u.max ? 'down' : u && u.max > c.hp ? 'up' : ''}>{hp}</Badge></>}
    {u?.shield ? <div className="bubble" /> : null}
    {u?.frozen ? <div className="ice"><GiSnowflake1 /></div> : null}
  </div>;
});
export function Back() { return <div className="card mini back"><img src={`/art/back.webp?v=${__V__}`} alt="" draggable="false" /><div className="frame" /></div>; }
export { GiHourglass, GiPunchBlast, GiWingedSword };
