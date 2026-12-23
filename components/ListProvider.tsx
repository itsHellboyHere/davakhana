'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Medicine } from '@/lib/query';

export type ListItem = Pick<Medicine, 'id' | 'name' | 'strength' | 'pack' | 'price' | 'mrp' | 'stock' | 'rx'> & { qty: number };
type ListState = { items: ListItem[]; count: number; total: number; open: boolean; setOpen: (v: boolean) => void; setQty: (m: Medicine | ListItem, qty: number) => void };

const KEY = 'davalane-list';
const Ctx = createContext<ListState | null>(null);

export function useList() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useList must be used inside ListProvider');
  return c;
}

export function ListProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ListItem[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) ?? '[]')); } catch { /* storage blocked: start empty */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage blocked */ }
  }, [items, ready]);

  const setQty = useCallback((m: Medicine | ListItem, want: number) => {
    const qty = Math.min(Math.max(0, want), m.stock);
    setItems((prev) => {
      if (qty === 0) return prev.filter((i) => i.id !== m.id);
      if (prev.some((i) => i.id === m.id)) return prev.map((i) => (i.id === m.id ? { ...i, qty } : i));
      const { id, name, strength, pack, price, mrp, stock, rx } = m;
      return [...prev, { id, name, strength, pack, price, mrp, stock, rx, qty }];
    });
  }, []);

  const value = useMemo(() => ({
    items, open, setOpen, setQty,
    count: items.reduce((s, i) => s + i.qty, 0),
    total: items.reduce((s, i) => s + i.qty * i.price, 0),
  }), [items, open, setQty]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
