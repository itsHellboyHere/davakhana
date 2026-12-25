'use client';

import { useInventory } from '@/lib/inventory';

export function LiveCount({ category = '', initial }: { category?: string; initial: number }) {
  const saved = useInventory();
  return saved ? saved.medicines.filter((m) => !category || m.category === category).length : initial;
}
