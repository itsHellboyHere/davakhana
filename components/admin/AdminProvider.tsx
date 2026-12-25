'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { saveInventory, useInventory, type Inventory, type Schedule } from '@/lib/inventory';
import type { Medicine } from '@/lib/query';

type Toast = { id: number; text: string; undo?: Inventory | null };
type Admin = {
  data: Inventory; toast: Toast | null;
  /** Saves stock from the update screen as one entry in the history. */
  saveUpdate: (stock: Record<string, number>, kind: 'count' | 'delivery') => void;
  saveMedicine: (m: Medicine, isNew: boolean) => boolean;
  remove: (m: Medicine) => void;
  setSchedule: (every: Schedule) => void;
  reset: () => void; undo: () => void; closeToast: () => void;
};

const Ctx = createContext<Admin | null>(null);
export function useAdmin() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAdmin must be used inside AdminProvider');
  return c;
}

const plural = (n: number) => `${n} ${n === 1 ? 'medicine' : 'medicines'}`;
const uid = () => Math.random().toString(36).slice(2);

// A believable history for the demo, always counted back from today.
function startState(seed: Medicine[]): Inventory {
  const back = (days: number, h: number, min: number) => { const d = new Date(); d.setDate(d.getDate() - days); d.setHours(h, min, 0, 0); return d.toISOString(); };
  return {
    medicines: seed, every: 'week', lastUpdate: back(7, 9, 30),
    log: [
      { id: 'a', at: back(7, 9, 30), title: 'Shelf count', detail: '31 medicines changed' },
      { id: 'b', at: back(10, 16, 5), title: 'New delivery', detail: '12 medicines, 640 packs added' },
      { id: 'c', at: back(14, 9, 45), title: 'Shelf count', detail: '27 medicines changed' },
      { id: 'd', at: back(21, 9, 20), title: 'Shelf count', detail: '35 medicines changed' },
    ],
  };
}

export function AdminProvider({ seed, children }: { seed: Medicine[]; children: React.ReactNode }) {
  const saved = useInventory();
  const start = useMemo(() => startState(seed), [seed]);
  const data = saved ?? start;
  const [toast, setToast] = useState<Toast | null>(null);

  const commit = useCallback((next: Inventory, text: string) => {
    const ok = saveInventory(next);
    setToast({ id: Date.now(), text: ok ? text : 'Not saved. This browser is out of space, so use a smaller photo or none.', undo: ok ? saved : undefined });
    return ok;
  }, [saved]);
  const logged = useCallback((title: string, detail: string) => [{ id: uid(), at: new Date().toISOString(), title, detail }, ...data.log].slice(0, 30), [data.log]);

  const value = useMemo<Admin>(() => ({
    data, toast,
    saveUpdate(stock, kind) {
      const ids = Object.keys(stock);
      const packs = data.medicines.reduce((s, m) => s + (stock[m.id] === undefined ? 0 : stock[m.id] - m.stock), 0);
      const detail = kind === 'count' ? `${plural(ids.length)} changed` : `${plural(ids.length)}, ${packs} packs added`;
      commit({
        ...data, lastUpdate: kind === 'count' ? new Date().toISOString() : data.lastUpdate,
        medicines: data.medicines.map((m) => (stock[m.id] === undefined ? m : { ...m, stock: stock[m.id] })),
        log: logged(kind === 'count' ? 'Shelf count' : 'New delivery', detail),
      }, `Stock saved, ${plural(ids.length)} updated`);
    },
    saveMedicine(m, isNew) {
      const label = `${m.name} ${m.strength}`;
      return commit({
        ...data,
        medicines: isNew ? [m, ...data.medicines] : data.medicines.map((o) => (o.id === m.id ? m : o)),
        log: logged(isNew ? 'Medicine added' : 'Medicine edited', label),
      }, isNew ? `${label} added` : `${label} saved`);
    },
    remove(m) {
      const label = `${m.name} ${m.strength}`;
      commit({ ...data, medicines: data.medicines.filter((o) => o.id !== m.id), log: logged('Medicine removed', label) }, `${label} removed`);
    },
    setSchedule(every) { saveInventory({ ...data, every }); },
    reset() { saveInventory(null); setToast({ id: Date.now(), text: 'Demo data is back to the start', undo: saved }); },
    undo() { if (toast?.undo !== undefined) saveInventory(toast.undo); setToast(null); },
    closeToast() { setToast(null); },
  }), [data, toast, saved, commit, logged]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
