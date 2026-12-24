import D from './cards.json';
export const CARDS = Object.fromEntries(D.cards.map(c => [c.id, c]));
export const LIST = [...D.cards].sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));
export const DECKS = D.decks;
