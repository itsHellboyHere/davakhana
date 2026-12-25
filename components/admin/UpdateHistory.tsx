'use client';

import { dayAndTime } from '@/lib/format';
import { useAdmin } from './AdminProvider';
import styles from './UpdateHistory.module.css';

export function UpdateHistory() {
  const { log } = useAdmin().data;
  return (
    <section aria-labelledby="history">
      <h2 id="history" className={styles.title}>Past updates</h2>
      <ol className={styles.rows}>
        {log.slice(0, 6).map((l) => <li key={l.id}><strong>{l.title}</strong><span>{l.detail}</span><time dateTime={l.at}>{dayAndTime(l.at)}</time></li>)}
      </ol>
    </section>
  );
}
