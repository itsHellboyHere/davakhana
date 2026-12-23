import Link from 'next/link';
import { medicines } from '@/lib/medicines';
import { MedicineGrid } from './MedicineGrid';
import styles from './MostAsked.module.css';

export function MostAsked() {
  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="most-asked">
      <div className={styles.head}>
        <h2 id="most-asked">Most asked for this week</h2>
        <Link href="/medicines">See all {medicines.length} medicines</Link>
      </div>
      <MedicineGrid items={medicines.slice(0, 10)} columns={5} />
    </section>
  );
}
