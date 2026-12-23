import type { Medicine } from '@/lib/query';
import { MedicineCard } from './MedicineCard';
import styles from './MedicineGrid.module.css';

export function MedicineGrid({ items, columns = 4, priority = 0 }: { items: Medicine[]; columns?: 4 | 5; priority?: number }) {
  return (
    <ul className={styles.grid} data-columns={columns}>
      {items.map((m, i) => <li key={m.id}><MedicineCard medicine={m} priority={i < priority} /></li>)}
    </ul>
  );
}
