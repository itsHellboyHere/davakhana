'use client';

import type { Medicine } from '@/lib/query';
import { useList, type ListItem } from './ListProvider';
import { MinusIcon, PlusIcon } from './Icons';
import styles from './QuantityControl.module.css';

export function QuantityControl({ medicine: m }: { medicine: Medicine | ListItem }) {
  const { items, setQty } = useList();
  const qty = items.find((i) => i.id === m.id)?.qty ?? 0;
  const label = `${m.name} ${m.strength}`;

  if (qty === 0) {
    return (
      <button className={styles.add} disabled={m.stock === 0} onClick={() => setQty(m, 1)} aria-label={`Add ${label} to my list`}>
        <span className="trim">Add</span>
      </button>
    );
  }
  return (
    <div className={styles.stepper} role="group" aria-label={`Quantity of ${label}`}>
      <button onClick={() => setQty(m, qty - 1)} aria-label="One less"><MinusIcon /></button>
      <span className="trim" aria-live="polite">{qty}</span>
      <button onClick={() => setQty(m, qty + 1)} disabled={qty >= m.stock} aria-label="One more"><PlusIcon /></button>
    </div>
  );
}
