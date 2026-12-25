// Safe to import in client components: no medicine data in here.
export type Medicine = {
  id: string; name: string; strength: string; form: string; pack: string; category: string; use: string;
  mrp: number; price: number; stock: number; rx: boolean; maker: string; batch: string; expiry: string;
  photo?: string; // set only for photos added in the admin
};
export type SortKey = 'popular' | 'name' | 'price-low' | 'price-high' | 'discount';
export type Query = { q: string; category: string; sort: SortKey; inStock: boolean; page: number };

export const categories = [
  { id: 'fever-pain', name: 'Fever and pain', cover: 'paracetamol-650-mg' },
  { id: 'cold-allergy', name: 'Cold and allergy', cover: 'nasal-saline-drops-10-ml' },
  { id: 'stomach', name: 'Stomach', cover: 'antacid-liquid-170-ml' },
  { id: 'sugar-heart', name: 'Sugar and heart', cover: 'insulin-glargine-100-iu-ml' },
  { id: 'infection', name: 'Infection', cover: 'clotrimazole-cream-15-g' },
  { id: 'vitamins', name: 'Vitamins and first aid', cover: 'vitamin-d3-60-000-iu' },
];

export const sorts: { id: SortKey; name: string }[] = [
  { id: 'popular', name: 'Most asked for' },
  { id: 'name', name: 'Name, A to Z' },
  { id: 'price-low', name: 'Price, low to high' },
  { id: 'price-high', name: 'Price, high to low' },
  { id: 'discount', name: 'Biggest discount' },
];

export const discount = (m: Pick<Medicine, 'mrp' | 'price'>) => Math.round((1 - m.price / m.mrp) * 100);

export function toHref(q: Partial<Query>) {
  const s = new URLSearchParams();
  if (q.q) s.set('q', q.q);
  if (q.category) s.set('category', q.category);
  if (q.inStock) s.set('stock', 'in');
  if (q.sort && q.sort !== 'popular') s.set('sort', q.sort);
  if (q.page && q.page > 1) s.set('page', String(q.page));
  return s.size ? `/medicines?${s}` : '/medicines';
}

const compare: Record<SortKey, (a: Medicine, b: Medicine) => number> = {
  popular: () => 0,
  name: (a, b) => a.name.localeCompare(b.name),
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  discount: (a, b) => discount(b) - discount(a),
};

export function searchMedicines(list: Medicine[], q: Query, perPage: number) {
  const words = q.q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = list
    .filter((m) => !q.category || m.category === q.category)
    .filter((m) => !q.inStock || m.stock > 0)
    .filter((m) => words.every((w) => `${m.name} ${m.strength} ${m.use} ${m.form}`.toLowerCase().includes(w)))
    .sort(compare[q.sort]);
  const pages = Math.max(1, Math.ceil(found.length / perPage));
  const page = Math.min(q.page, pages);
  return { total: found.length, pages, page, items: found.slice((page - 1) * perPage, page * perPage) };
}

export const photoOf = (m: Pick<Medicine, 'id' | 'photo'>) => m.photo ?? `/packs/${m.id}.webp`;
