import raw from '@/data/medicines.json';
import { categories, searchMedicines, sorts, type Medicine, type Query } from './query';

export const PER_PAGE = 24;

export { categories } from './query';

// pack3d is only used by tools/pack-images, so it never reaches the browser.
export const medicines: Medicine[] = raw.map(({ pack3d: _, ...m }) => m);

export const countIn = (category: string) => medicines.filter((m) => m.category === category).length;

type Params = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

export function readQuery(p: Params): Query {
  return {
    q: one(p.q).trim().slice(0, 60),
    category: categories.find((c) => c.id === one(p.category))?.id ?? '',
    sort: sorts.find((s) => s.id === one(p.sort))?.id ?? 'popular',
    inStock: one(p.stock) === 'in',
    page: Math.max(1, Number.parseInt(one(p.page), 10) || 1),
  };
}

export const findMedicines = (q: Query) => searchMedicines(medicines, q, PER_PAGE);
