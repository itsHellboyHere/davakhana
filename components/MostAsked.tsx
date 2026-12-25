import Link from 'next/link';
import { medicines } from '@/lib/medicines';
import { LiveCount } from './live/LiveCount';
import { LiveGrid } from './live/LiveGrid';
import styles from './MostAsked.module.css';

export function MostAsked() {
  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="most-asked">
      <div className={styles.head}>
        <h2 id="most-asked">Most asked for this week</h2>
        <Link href="/medicines">See all <LiveCount initial={medicines.length} /> medicines</Link>
      </div>
      <LiveGrid items={medicines.slice(0, 10)} columns={5} />
    </section>
  );
}
