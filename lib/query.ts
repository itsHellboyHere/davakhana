// Safe to import in client components: no medicine data in here.
export type Medicine = {
  id: string; name: string; strength: string; form: string; pack: string; category: string; use: string;
  mrp: number; price: number; stock: number; rx: boolean; maker: string; batch: string; expiry: string;
};
export type SortKey = 'popular' | 'name' | 'price-low' | 'price-high' | 'discount';
export type Query = { q: string; category: string; sort: SortKey; inStock: boolean; page: number };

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
