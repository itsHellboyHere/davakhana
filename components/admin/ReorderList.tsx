'use client';

import Link from 'next/link';
import { statusOf } from '@/lib/stock';
import { StockLabel } from '../StockLabel';
import { useAdmin } from './AdminProvider';
import { MedicineLabel } from './MedicineLabel';
import styles from './List.module.css';

export function ReorderList({ count }: { count: number }) {
  const items = useAdmin().data.medicines.filter((m) => statusOf(m) !== 'ok').sort((a, b) => a.stock - b.stock).slice(0, 5);
  return (
    <section className={styles.list} aria-labelledby="reorder">
      <h2 id="reorder">Order these soon</h2>
      {items.length === 0 && <p>Everything has more than 10 packs left.</p>}
      <ul>
        {items.map((m) => (
          <li key={m.id}><Link href={`/admin/medicines?edit=${m.id}`}><MedicineLabel medicine={m} /><StockLabel stock={m.stock} /></Link></li>
        ))}
      </ul>
      {count > items.length && <Link className={styles.more} href="/admin/medicines?show=low">See everything running low</Link>}
    </section>
  );
}
