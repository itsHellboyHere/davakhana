'use client';

import Link from 'next/link';
import { monthYear } from '@/lib/format';
import { EXPIRY_MONTHS, expiresSoon } from '@/lib/stock';
import { useAdmin } from './AdminProvider';
import { MedicineLabel } from './MedicineLabel';
import styles from './List.module.css';

export function ExpiryList() {
  const all = useAdmin().data.medicines.filter((m) => expiresSoon(m) && m.stock > 0).sort((a, b) => a.expiry.localeCompare(b.expiry));
  const items = all.slice(0, 5);
  return (
    <section className={styles.list} aria-labelledby="expiry">
      <h2 id="expiry">Expiring within {EXPIRY_MONTHS} months</h2>
      {items.length === 0 && <p>Nothing on the shelf expires in this time.</p>}
      <ul>
        {items.map((m) => (
          <li key={m.id}><Link href={`/admin/medicines?edit=${m.id}`}><MedicineLabel medicine={m} /><span className={styles.side}><b>{monthYear(m.expiry)}</b><small>{m.stock} packs</small></span></Link></li>
        ))}
      </ul>
      {all.length > items.length && <Link className={styles.more} href="/admin/medicines?show=expiring">See all {all.length}</Link>}
    </section>
  );
}
