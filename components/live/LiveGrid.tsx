'use client';

import { useInventory } from '@/lib/inventory';
import type { Medicine } from '@/lib/query';
import { MedicineGrid } from '../MedicineGrid';

export function LiveGrid({ items, columns }: { items: Medicine[]; columns?: 4 | 5 }) {
  const saved = useInventory();
  const live = saved ? items.flatMap((i) => saved.medicines.find((m) => m.id === i.id) ?? []) : items;
  return <MedicineGrid items={live} columns={columns} />;
}
