const EN = {
  energy: 'ENERGY', multiplier: 'Multiplier', full_power: 'Full power!', drag_hint: 'Swipe across the board to shake the dice, release to throw',
  tab_board: 'Board', tab_city: 'Empire', tab_friends: 'Friends', tab_album: 'Collection', tab_shop: 'Shop',
  roll: 'ROLL', hold_auto: 'Hold for auto-roll', auto_on: 'Auto-roll · tap to stop', no_dice: 'Out of dice', next_die: '+1 in {}',
  full: 'Full', mult_hint: 'Multiplier: costs ×{} dice, pays ×{}',
  t_start: 'START', t_coin: 'Coins', t_attack: 'Attack', t_heist: 'Heist', t_shield: 'Shield', t_chest: 'Chest', t_chance: 'Chance',
  passed_start: 'Passed START', shield_plus: 'Shield +1', shield_full: 'Shields full',
  ch_dice: 'Lucky break!', ch_jackpot: 'Jackpot!', ch_card: 'Rare find!', ch_tax: 'Tax collector',
  attack_title: 'Attack!', attack_pick: 'Pick a building to strike', revenge: 'Revenge', friend: 'Friend', rival: 'Rival',
  hit: 'Direct hit!', blocked: 'Shield blocked it', empty: 'Nothing to hit there', destroyed: 'Destroyed!', you_got: 'You got',
  heist_title: 'Vault heist', heist_pick: 'Crack 3 safes', heist_left: '{} left', heist_total: 'Stolen', heist_done: 'Heist complete!',
  collect: 'Collect', ok: 'OK', close: 'Close', continue: 'Continue',
  city_progress: 'Build all 5 to level 5 to unlock the next city', build: 'Build', repair: 'Repair', maxed: 'Max', damaged: 'Damaged',
  b_casino: 'Casino', b_hotel: 'Hotel', b_bank: 'Bank', b_tower: 'Penthouse', b_marina: 'Marina', b_cars: 'Car Showroom',
  need_coins: 'Not enough coins', city_up: 'New city unlocked!', city_up_sub: '+{} dice and full shields',
  networth: 'Net worth', level: 'City {}',
  invite_title: 'Invite friends', invite_sub: 'You both get {} dice. Friends appear as raid targets and you can trade cards.',
  invite_btn: 'Invite a friend', copy_link: 'Copy link', copied: 'Link copied', friends_none: 'No friends yet. Invite someone and raid them!',
  rank_friends: 'Friends', rank_global: 'Global', your_rank: 'Your place: #{}', online: 'online', ago: '{} ago',
  album_title: 'Luxury Life', album_sub: 'Collect all 9 cards', album_reward: 'Reward: {} dice + {} coins', album_done: 'Album completed',
  sell_dups: 'Swap duplicates for dice', sell_none: 'No duplicates yet', sold: '+{} dice', gift: 'Gift', gift_to: 'Gift a duplicate to', gift_sent: 'Card sent',
  cards_from_chest: 'Cards found',
  shop_title: 'Shop', daily: 'Daily gift', daily_take: 'Take', daily_in: 'Next gift in {}', dice_pack: '{} dice', shields_pack: '3 shields', best: 'Best value',
  promo: 'Promo code', promo_ph: 'Enter code', apply: 'Apply', promo_bad: 'Invalid code', promo_used: 'Already used', only_tg: 'Purchases work inside Telegram',
  paid: 'Thanks! Dice added.',
  news: 'Activity', news_none: 'Nothing yet', n_attack: '{} attacked your {}', n_attack_blocked: '{} attacked — shield held', n_heist: '{} stole {} coins',
  n_friend: '{} joined by your invite: +{} dice', n_gift: '{} sent you a card', n_grant: 'Gift from the team: +{} dice',
  settings: 'Settings', lang: 'Language', sound: 'Sound', on: 'On', off: 'Off', how: 'How to play',
  how_text: 'Roll the dice to move around the board. Coins tiles pay out, Attack lets you hit a rival building, Heist lets you crack 3 of 9 safes in a rival vault, Shield protects your city, Chest gives cards. Spend coins to build your empire. A multiplier multiplies both the dice cost and every reward.',
  err: 'Connection problem, try again', guest: 'Playing as guest. Open in Telegram to save progress across devices and play with friends.',
}
const RU = {
  energy: 'ЭНЕРГИЯ', multiplier: 'Множитель', full_power: 'Полная сила!', drag_hint: 'Води пальцем по полю, чтобы трясти кубики, отпусти — бросок',
  tab_board: 'Поле', tab_city: 'Империя', tab_friends: 'Друзья', tab_album: 'Коллекция', tab_shop: 'Магазин',
  roll: 'БРОСОК', hold_auto: 'Удерживай для автоброска', auto_on: 'Автобросок · нажми, чтобы стоп', no_dice: 'Кубики закончились', next_die: '+1 через {}',
  full: 'Полно', mult_hint: 'Множитель: ×{} кубиков, награда ×{}',
  t_start: 'СТАРТ', t_coin: 'Монеты', t_attack: 'Атака', t_heist: 'Налёт', t_shield: 'Щит', t_chest: 'Сундук', t_chance: 'Шанс',
  passed_start: 'Круг пройден', shield_plus: 'Щит +1', shield_full: 'Щиты полные',
  ch_dice: 'Удача!', ch_jackpot: 'Джекпот!', ch_card: 'Редкая находка!', ch_tax: 'Налоговая',
  attack_title: 'Атака!', attack_pick: 'Выбери здание для удара', revenge: 'Месть', friend: 'Друг', rival: 'Соперник',
  hit: 'Точное попадание!', blocked: 'Щит отразил удар', empty: 'Там нечего ломать', destroyed: 'Разрушено!', you_got: 'Ты получил',
  heist_title: 'Налёт на сейф', heist_pick: 'Вскрой 3 сейфа', heist_left: 'Осталось: {}', heist_total: 'Украдено', heist_done: 'Налёт удался!',
  collect: 'Забрать', ok: 'ОК', close: 'Закрыть', continue: 'Дальше',
  city_progress: 'Прокачай все 5 зданий до 5 уровня, чтобы открыть новый город', build: 'Строить', repair: 'Починить', maxed: 'Макс', damaged: 'Повреждено',
  b_casino: 'Казино', b_hotel: 'Отель', b_bank: 'Банк', b_tower: 'Пентхаус', b_marina: 'Марина', b_cars: 'Автосалон',
  need_coins: 'Не хватает монет', city_up: 'Новый город открыт!', city_up_sub: '+{} кубиков и полные щиты',
  networth: 'Состояние', level: 'Город {}',
  invite_title: 'Позови друзей', invite_sub: 'Каждому по {} кубиков. Друзья становятся целями налётов, с ними можно меняться картами.',
  invite_btn: 'Пригласить друга', copy_link: 'Скопировать ссылку', copied: 'Ссылка скопирована', friends_none: 'Друзей пока нет. Позови кого-нибудь и ограбь!',
  rank_friends: 'Друзья', rank_global: 'Все', your_rank: 'Твоё место: #{}', online: 'в сети', ago: '{} назад',
  album_title: 'Роскошная жизнь', album_sub: 'Собери все 9 карт', album_reward: 'Награда: {} кубиков + {} монет', album_done: 'Альбом собран',
  sell_dups: 'Обменять дубли на кубики', sell_none: 'Дублей пока нет', sold: '+{} кубиков', gift: 'Подарить', gift_to: 'Подарить дубль', gift_sent: 'Карта отправлена',
  cards_from_chest: 'Найдены карты',
  shop_title: 'Магазин', daily: 'Ежедневный подарок', daily_take: 'Забрать', daily_in: 'Следующий через {}', dice_pack: '{} кубиков', shields_pack: '3 щита', best: 'Выгодно',
  promo: 'Промокод', promo_ph: 'Введи код', apply: 'Применить', promo_bad: 'Неверный код', promo_used: 'Уже использован', only_tg: 'Покупки работают внутри Telegram',
  paid: 'Спасибо! Кубики начислены.',
  news: 'События', news_none: 'Пока ничего', n_attack: '{} атаковал твой объект: {}', n_attack_blocked: '{} атаковал — щит выдержал', n_heist: '{} украл {} монет',
  n_friend: '{} пришёл по твоей ссылке: +{} кубиков', n_gift: '{} подарил тебе карту', n_grant: 'Подарок от команды: +{} кубиков',
  settings: 'Настройки', lang: 'Язык', sound: 'Звук', on: 'Вкл', off: 'Выкл', how: 'Как играть',
  how_text: 'Бросай кубики и двигайся по полю. Клетка «Монеты» платит, «Атака» — удар по зданию соперника, «Налёт» — вскрываешь 3 из 9 сейфов соперника, «Щит» защищает твой город, «Сундук» даёт карты. Монеты трать на стройку империи. Множитель умножает и расход кубиков, и все награды.',
  err: 'Проблема со связью, попробуй ещё раз', guest: 'Ты играешь как гость. Открой в Telegram, чтобы сохранять прогресс и играть с друзьями.',
  'Downtown': 'Даунтаун', 'Marina Bay': 'Марина-Бэй', 'Gold Coast': 'Золотой берег', 'Monte Royale': 'Монте-Рояль', 'Sky Harbor': 'Небесная гавань',
  'Diamond Hills': 'Алмазные холмы', 'Crystal Bay': 'Хрустальный залив', 'Emerald City': 'Изумрудный город', 'Sunset Strip': 'Сансет-Стрип',
  'Platinum Isle': 'Платиновый остров', 'Royal Heights': 'Королевские высоты', 'Neon Valley': 'Неоновая долина',
  c_watch: 'Золотые часы', c_chips: 'Фишки', c_champagne: 'Шампанское', c_key: 'Ключ-карта', c_ring: 'Кольцо', c_car: 'Суперкар', c_yacht: 'Яхта', c_jet: 'Джет', c_diamond: 'Бриллиант',
}
const EN_CARDS = { c_watch: 'Gold Watch', c_chips: 'Casino Chips', c_champagne: 'Champagne', c_key: 'Key Card', c_ring: 'Diamond Ring', c_car: 'Supercar', c_yacht: 'Superyacht', c_jet: 'Private Jet', c_diamond: 'Diamond' }
Object.assign(EN, EN_CARDS)

let LANG = (() => { try { return localStorage.getItem('kd_lang') } catch (e) { return null } })() || ''
export const lang = () => LANG
export function setLang(l) { LANG = l === 'ru' ? 'ru' : 'en'; try { localStorage.setItem('kd_lang', LANG) } catch (e) {} ; document.documentElement.lang = LANG }
export function initLang(tgCode, server) {
  if (!LANG) setLang(server || ((tgCode || '').slice(0, 2) === 'ru' ? 'ru' : 'en')); else setLang(LANG)
}
export function t(k, ...a) {
  let s = (LANG === 'ru' ? RU[k] : EN[k]) ?? EN[k] ?? k
  for (const x of a) s = s.replace('{}', x)
  return s
}
export function applyStatic() { document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t) }) }
