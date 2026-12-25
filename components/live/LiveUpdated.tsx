'use client';

import { dayAndTime } from '@/lib/format';
import { useInventory } from '@/lib/inventory';

export function LiveUpdated({ initial }: { initial: string }) {
  const at = useInventory()?.log[0]?.at;
  return at ? dayAndTime(at) : initial;
}
