import { PROPS } from './props.js';

const $ = (s) => document.querySelector(s);
const tw = window.Telegram && window.Telegram.WebApp;
const tg = tw && tw.platform && tw.platform !== 'unknown' ? tw : null;
const haptic = (kind) => { try { if (tg && tg.HapticFeedback) { if (kind === 'ok' || kind === 'error') tg.HapticFeedback.notificationOccurred(kind === 'ok' ? 'success' : 'error'); else tg.HapticFeedback.impactOccurred('light'); } } catch (e) { /* no haptics */ } };

const SEEK_TIME = 60, TRIES = 3;
const enc = (h) => [h.type, Math.round(h.x * 10), Math.round(h.z * 10), Math.round(((h.ry % 6.283) + 6.283) % 6.283 * 100)].map((n) => n.toString(36)).join('.');
const dec = (s) => { const a = String(s).split('.').map((n) => parseInt(n, 36)); if (a.length !== 4 || a.some((n) => !Number.isFinite(n)) || !PROPS[a[0]]) return null; return { type: a[0], x: a[1] / 10, z: a[2] / 10, ry: a[3] / 100 }; };

export function startGame(E) {
  const ui = $('#ui'), top = $('#top'), sheet = $('#sheet'), toastEl = $('#toast');
  let state = 'home', sel = null, pickType = 0, placed = null, seek = null, toastT = 0;
  const challenge = (() => { const q = new URLSearchParams(location.search); const c = q.get('c') || (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || q.get('tgWebAppStartParam'); return c ? dec(c) : null; })();

  const toast = (txt, kind = '') => { toastEl.textContent = txt; toastEl.className = 'show ' + kind; clearTimeout(toastT); toastT = setTimeout(() => { toastEl.className = ''; }, 2300); };
  const setSheet = (html, cls = '') => { sheet.className = cls; sheet.innerHTML = html; requestAnimationFrame(() => sheet.classList.add('in')); };
  const setTop = (html) => { top.innerHTML = html; };
  const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', (e) => { e.preventDefault(); haptic(); fn(); }); };

  function home() {
    state = 'home'; E.clearHidden(); E.unmark(); E.clearWrong(); placed = null; seek = null; sel = null;
    E.onTap = null; E.onFrame = null; E.drone.orbit = true;
    ui.dataset.state = 'home';
    setTop(`<div class="title"><h1>Затаись</h1><p>Стань предметом. Спрячься в старом городе.<br>Пусть друг попробует тебя найти.</p></div>`);
    if (challenge) {
      setSheet(`<div class="card"><div class="row"><img class="thumb" src="${E.thumbs[challenge.type]}" alt=""><div><b>Друг спрятался в городе</b><span>Он где-то здесь. У тебя ${SEEK_TIME} секунд и ${TRIES} попытки.</span></div></div></div>
        <button class="btn primary" id="b-ch">Найти его</button><button class="btn ghost" id="b-hide">Спрятаться самому</button>`);
      on('b-ch', () => startSeek(challenge, true));
    } else {
      setSheet(`<button class="btn primary" id="b-hide">Спрятаться</button><button class="btn" id="b-seek">Искать</button>`);
      on('b-seek', () => startSeek(randomHide(), false));
    }
    on('b-hide', choose);
  }

  function choose() {
    state = 'choose'; E.clearHidden(); E.unmark(); placed = null; E.onTap = null; ui.dataset.state = 'choose';
    setTop(`<div class="pill"><button class="back" id="b-back" aria-label="Назад">‹</button><span>Кем станешь?</span></div>`);
    setSheet(`<div class="grid">${PROPS.map((p, k) => `<button class="tile" data-k="${k}"><img src="${E.thumbs[k]}" alt=""><span>${p.name}</span></button>`).join('')}</div>`);
    on('b-back', home);
    sheet.querySelectorAll('.tile').forEach((t) => t.addEventListener('click', () => { haptic(); pickType = +t.dataset.k; place(); }));
  }

  function place() {
    state = 'place'; ui.dataset.state = 'place'; E.drone.orbit = false;
    const p = PROPS[pickType];
    setTop(`<div class="pill"><button class="back" id="b-back" aria-label="Назад">‹</button><img class="mini" src="${E.thumbs[pickType]}" alt=""><span>Тапни место в городе</span></div>`);
    on('b-back', choose);
    const bar = () => {
      setSheet(placed ? `<div class="two"><button class="btn" id="b-rot">Повернуть</button><button class="btn primary" id="b-ok">Готово</button></div>` : `<p class="tip">Двигай город одним пальцем, приближай и поворачивай двумя. Прячься там, где таких предметов много.</p>`);
      on('b-rot', () => { placed.ry += Math.PI / 4; E.setHidden(pickType, placed.x, placed.z, placed.ry); });
      on('b-ok', hiddenDone);
    };
    bar();
    E.onTap = (sx, sy) => {
      const g = E.groundPoint(sx, sy); if (!g) return;
      if (!E.city.walkable(g.x, g.z, p.r * 0.7) || !E.visible(g.x, 0.4, g.z)) { toast('Сюда нельзя: здесь стена, вода или край города', 'warn'); haptic('error'); return; }
      for (const d of E.city.decoys[pickType]) if (Math.hypot(d.x - g.x, d.z - g.z) < p.r * 1.6) { toast('Слишком близко к такому же предмету', 'warn'); return; }
      const first = !placed; placed = { type: pickType, x: g.x, z: g.z, ry: placed ? placed.ry : Math.random() * 6.28 };
      E.setHidden(pickType, placed.x, placed.z, placed.ry); E.mark(placed.x, placed.z, Math.max(0.9, p.r * 1.5)); haptic();
      if (first) bar();
    };
  }

  function hiddenDone() {
    state = 'hidden'; ui.dataset.state = 'hidden'; E.onTap = null; E.unmark();
    const p = PROPS[placed.type];
    setTop(`<div class="pill"><img class="mini" src="${E.thumbs[placed.type]}" alt=""><span>Ты спрятался: ${p.name.toLowerCase()}</span></div>`);
    setSheet(`<button class="btn primary" id="b-share">Отправить вызов другу</button><div class="two"><button class="btn" id="b-self">Найти самому</button><button class="btn" id="b-re">Перепрятаться</button></div><button class="btn ghost" id="b-home">На главную</button>`);
    on('b-share', share); on('b-self', () => startSeek({ ...placed }, false)); on('b-re', place); on('b-home', home);
    E.flyTo(placed.x, placed.z, 70, undefined, 900);
  }

  function share() {
    const link = location.origin + location.pathname + '?c=' + enc(placed);
    const text = `Я спрятался в старом городе. Найди меня за ${SEEK_TIME} секунд!`;
    if (tg && tg.openTelegramLink) { tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text)); return; }
    if (navigator.share) { navigator.share({ title: 'Затаись', text, url: link }).catch(() => {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => toast('Ссылка скопирована'), () => toast(link));
  }

  function randomHide() {
    const type = Math.floor(Math.random() * PROPS.length), p = PROPS[type], P = E.PLAY;
    for (let k = 0; k < 400; k++) {
      const x = P.x0 + 4 + Math.random() * (P.x1 - P.x0 - 8), z = P.z0 + 4 + Math.random() * (P.z1 - P.z0 - 8);
      if (!E.city.walkable(x, z, p.r + 0.2)) continue;
      if (E.city.decoys[type].some((d) => Math.hypot(d.x - x, d.z - z) < p.r * 2.2)) continue;
      return { type, x, z, ry: Math.random() * 6.28 };
    }
    return { type, x: 6, z: 12, ry: 0 };
  }

  function startSeek(h, fromFriend) {
    state = 'seek'; ui.dataset.state = 'seek'; E.drone.orbit = false; E.unmark(); E.clearWrong(); sel = null;
    const hid = E.setHidden(h.type, h.x, h.z, h.ry); hid.twitch = true; hid.next = 5;
    const p = PROPS[h.type];
    seek = { h, left: SEEK_TIME, tries: TRIES, wrong: new Set(), over: false, fromFriend };
    setTop(`<div class="hud"><div class="chip"><img class="mini" src="${E.thumbs[h.type]}" alt=""><span>${p.name}</span></div><div class="timer" id="timer"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle id="arc" cx="22" cy="22" r="19"/></svg><b id="sec">${SEEK_TIME}</b></div><div class="tries" id="tries">${'<i></i>'.repeat(TRIES)}</div></div>`);
    setSheet(`<p class="tip">${fromFriend ? 'Друг' : 'Кто-то'} прячется здесь: ${p.name.toLowerCase()}. Таких в городе много, но он иногда шевелится. Тапни подозрительный.</p>`);
    E.flyTo(0, 2, 170, 0.5, 1100);
    const arc = $('#arc'), sec = $('#sec'), C = 2 * Math.PI * 19; arc.style.strokeDasharray = C;
    E.onFrame = (dt) => {
      if (seek.over) return;
      seek.left -= dt; const l = Math.max(0, seek.left);
      sec.textContent = Math.ceil(l); arc.style.strokeDashoffset = C * (1 - l / SEEK_TIME);
      $('#timer').classList.toggle('low', l < 10);
      if (l <= 0) finish(false, 'time');
    };
    E.onTap = (sx, sy) => {
      if (seek.over) return;
      const k = E.pickProp(h.type, sx, sy);
      if (k < 0) { sel = null; E.unmark(); setSheet(`<p class="tip">Тапни по предмету: ${p.name.toLowerCase()}.</p>`); return; }
      if (seek.wrong.has(k)) { toast('Этот уже проверен'); return; }
      sel = k; const pos = E.propPos(h.type, k); E.mark(pos.x, pos.z, Math.max(0.9, p.r * 1.5)); haptic();
      setSheet(`<button class="btn primary" id="b-guess">Это он!</button>`);
      on('b-guess', guess);
    };
  }

  function guess() {
    if (sel === null || seek.over) return;
    const h = seek.h, hid = E.getHidden(), p = PROPS[h.type];
    if (sel === hid.k) { finish(true); return; }
    const pos = E.propPos(h.type, sel), d = Math.hypot(pos.x - h.x, pos.z - h.z);
    seek.wrong.add(sel); seek.tries--; E.addWrong(pos.x, pos.z, p.r); E.unmark(); sel = null; haptic('error');
    document.querySelectorAll('#tries i').forEach((el, k) => el.classList.toggle('used', k >= seek.tries));
    if (seek.tries <= 0) { finish(false, 'tries'); return; }
    const hint = d < 12 ? 'Горячо! Он совсем рядом' : d < 30 ? 'Тепло. Он недалеко' : d < 60 ? 'Прохладно. Поищи в другом квартале' : 'Холодно. Он далеко отсюда';
    toast('Мимо. ' + hint, 'warn');
    setSheet(`<p class="tip">Осталось попыток: ${seek.tries}. Смотри, какой предмет шевелится.</p>`);
  }

  function finish(win, why) {
    seek.over = true; E.onTap = null; const h = seek.h, p = PROPS[h.type], hid = E.getHidden(); if (hid) hid.twitch = false;
    const used = Math.round(SEEK_TIME - seek.left);
    E.mark(h.x, h.z, Math.max(1, p.r * 1.6), win ? 0x7ed957 : 0xffc04a);
    E.flyTo(h.x, h.z, 46, undefined, 1300);
    haptic(win ? 'ok' : 'error'); ui.dataset.state = 'over';
    const head = win ? `<h2>Нашёл!</h2><p>За ${used} с, ошибок: ${TRIES - seek.tries}.</p>` : `<h2>${why === 'time' ? 'Время вышло' : 'Попытки кончились'}</h2><p>Он прятался здесь.</p>`;
    setSheet(`<div class="result ${win ? 'win' : 'lose'}">${head}</div><button class="btn primary" id="b-again">Искать ещё</button><div class="two"><button class="btn" id="b-hide2">Спрятаться</button><button class="btn" id="b-home">На главную</button></div>`);
    on('b-again', () => startSeek(randomHide(), false)); on('b-hide2', choose); on('b-home', home);
  }

  home();
}
