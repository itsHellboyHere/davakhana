import raw from '@/data/medicines.json';
import { discount, sorts, type Medicine, type Query, type SortKey } from './query';

export const PER_PAGE = 24;

export const categories = [
  { id: 'fever-pain', name: 'Fever and pain', cover: 'paracetamol-650-mg' },
  { id: 'cold-allergy', name: 'Cold and allergy', cover: 'nasal-saline-drops-10-ml' },
  { id: 'stomach', name: 'Stomach', cover: 'antacid-liquid-170-ml' },
  { id: 'sugar-heart', name: 'Sugar and heart', cover: 'insulin-glargine-100-iu-ml' },
  { id: 'infection', name: 'Infection', cover: 'clotrimazole-cream-15-g' },
  { id: 'vitamins', name: 'Vitamins and first aid', cover: 'vitamin-d3-60-000-iu' },
];

// pack3d is only used by tools/pack-images, so it never reaches the browser.
export const medicines: Medicine[] = raw.map(({ pack3d: _, ...m }) => m);

export const countIn = (category: string) => medicines.filter((m) => m.category === category).length;

const compare: Record<SortKey, (a: Medicine, b: Medicine) => number> = {
  popular: () => 0,
  name: (a, b) => a.name.localeCompare(b.name),
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  discount: (a, b) => discount(b) - discount(a),
};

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

export function findMedicines(q: Query) {
  const words = q.q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = medicines
    .filter((m) => !q.category || m.category === q.category)
    .filter((m) => !q.inStock || m.stock > 0)
    .filter((m) => words.every((w) => `${m.name} ${m.strength} ${m.use} ${m.form}`.toLowerCase().includes(w)))
    .sort(compare[q.sort]);
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const page = Math.min(q.page, pages);
  return { total: found.length, pages, page, items: found.slice((page - 1) * PER_PAGE, page * PER_PAGE) };
}
