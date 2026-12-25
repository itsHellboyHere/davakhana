'use client';

import Link from 'next/link';
import { rupees } from '@/lib/format';
import { statusOf } from '@/lib/stock';
import { useAdmin } from './AdminProvider';
import { ShelfHealth } from './ShelfHealth';
import { UpdateSchedule } from './UpdateSchedule';
import { ReorderList } from './ReorderList';
import { ExpiryList } from './ExpiryList';
import { UpdateHistory } from './UpdateHistory';
import styles from './Overview.module.css';
import ui from './ui.module.css';

export function Overview() {
  const { medicines } = useAdmin().data;
  const value = medicines.reduce((s, m) => s + m.stock * m.price, 0);
  const attention = medicines.filter((m) => statusOf(m) !== 'ok').length;
  return (
    <>
      <header className={ui.head}>
        <div>
          <h1>Stock today</h1>
          <p>{medicines.length} medicines, worth {rupees(Math.round(value)).replace('.00', '')} at your selling price</p>
        </div>
        <Link className="btn" href="/admin/update"><span>Update stock</span></Link>
      </header>
      <ShelfHealth />
      <UpdateSchedule />
      <div className={styles.lists}>
        <ReorderList count={attention} />
        <ExpiryList />
      </div>
      <UpdateHistory />
    </>
  );
}
