import type { Schedule } from './inventory';
import type { Medicine } from './query';

export const LOW = 10; // same limit as “Only 9 left” on the website
export const EXPIRY_MONTHS = 6;

export type Status = 'ok' | 'low' | 'out';
export const statusOf = (m: Pick<Medicine, 'stock'>): Status => (m.stock === 0 ? 'out' : m.stock <= LOW ? 'low' : 'ok');

export function monthsLeft(expiry: string) {
  const [y, m] = expiry.split('-').map(Number), now = new Date();
  return (y - now.getFullYear()) * 12 + (m - 1 - now.getMonth());
}
export const expiresSoon = (m: Medicine) => monthsLeft(m.expiry) <= EXPIRY_MONTHS;

export function nextDue(last: string, every: Schedule) {
  const d = new Date(last);
  if (every === 'week') d.setDate(d.getDate() + 7); else d.setMonth(d.getMonth() + 1);
  return d;
}

export function newId(name: string, strength: string, taken: string[]) {
  const base = `${name} ${strength}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'medicine';
  let id = base;
  for (let n = 2; taken.includes(id); n++) id = `${base}-${n}`;
  return id;
}
