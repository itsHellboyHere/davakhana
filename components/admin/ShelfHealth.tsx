'use client';

import Link from 'next/link';
import { statusOf, type Status } from '@/lib/stock';
import { useAdmin } from './AdminProvider';
import styles from './ShelfHealth.module.css';

const parts: { id: Status; name: string }[] = [{ id: 'ok', name: 'In stock' }, { id: 'low', name: 'Running low' }, { id: 'out', name: 'Out of stock' }];

// One mark per medicine, so the owner sees the whole shelf at a glance.
export function ShelfHealth() {
  const { medicines } = useAdmin().data;
  const groups = parts.map((p) => ({ ...p, count: medicines.filter((m) => statusOf(m) === p.id).length }));
  return (
    <section aria-label="Shelf status">
      <div className={styles.shelf} aria-hidden="true">
        {groups.flatMap((g) => Array.from({ length: g.count }, (_, i) => <i key={g.id + i} data-status={g.id} />))}
      </div>
      <ul className={styles.key}>
        {groups.map((g) => (
          <li key={g.id} data-status={g.id}>
            <Link href={g.id === 'ok' ? '/admin/medicines' : `/admin/medicines?show=${g.id}`}><strong>{g.count}</strong><span>{g.name}</span></Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
