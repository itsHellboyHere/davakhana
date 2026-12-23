import type { Medicine } from '@/lib/query';
import { PackImage } from './PackImage';
import { OpenDetails } from './QuickView';
import { Price } from './Price';
import { QuantityControl } from './QuantityControl';
import { StockLabel } from './StockLabel';
import styles from './MedicineCard.module.css';

export function MedicineCard({ medicine: m, priority }: { medicine: Medicine; priority?: boolean }) {
  return (
    <article className={styles.card}>
      <PackImage medicine={m} priority={priority} sizes="(max-width: 560px) 46vw, (max-width: 1100px) 30vw, 270px" />
      <div className={styles.text}>
        <h3><OpenDetails medicine={m}>{m.name}</OpenDetails></h3>
        <p>{m.strength}, {m.pack}</p>
        <StockLabel stock={m.stock} />
      </div>
      <div className={styles.buy}>
        <Price price={m.price} mrp={m.mrp} />
        <QuantityControl medicine={m} />
      </div>
    </article>
  );
}
