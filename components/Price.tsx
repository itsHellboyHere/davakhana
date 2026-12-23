import { discount } from '@/lib/query';
import { rupees } from '@/lib/format';
import styles from './Price.module.css';

export function Price({ price, mrp }: { price: number; mrp: number }) {
  const off = discount({ price, mrp });
  return (
    <p className={styles.price}>
      <strong>{rupees(price)}</strong>
      {off > 0 && <span><span className="sr">MRP </span><s>{rupees(mrp)}</s> {off}% off</span>}
    </p>
  );
}
