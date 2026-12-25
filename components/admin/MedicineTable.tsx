import { monthYear, rupees } from '@/lib/format';
import { categories, type Medicine } from '@/lib/query';
import { expiresSoon } from '@/lib/stock';
import { StockLabel } from '../StockLabel';
import { MedicineLabel } from './MedicineLabel';
import styles from './MedicineTable.module.css';

const categoryName = (id: string) => categories.find((c) => c.id === id)?.name;

export function MedicineTable({ items, onEdit }: { items: Medicine[]; onEdit: (id: string) => void }) {
  if (!items.length) return <p className={styles.empty}>No medicines match. Clear the search or pick “All”.</p>;
  return (
    <table className={styles.table}>
      <thead><tr><th>Medicine</th><th>Category</th><th>Batch and expiry</th><th className={styles.num}>Price</th><th className={styles.num}>Packs</th><th>Status</th><th><span className="sr">Edit</span></th></tr></thead>
      <tbody>
        {items.map((m) => (
          <tr key={m.id}>
            <td><MedicineLabel medicine={m} /></td>
            <td className={styles.wide}>{categoryName(m.category)}</td>
            <td className={styles.wide}>{m.batch}<small data-soon={expiresSoon(m)}>{monthYear(m.expiry)}</small></td>
            <td className={`${styles.num} ${styles.wide}`}>{rupees(m.price)}<small>MRP {rupees(m.mrp)}</small></td>
            <td className={`${styles.num} ${styles.packs}`}>{m.stock}</td>
            <td className={styles.status}><StockLabel stock={m.stock} /></td>
            <td><button onClick={() => onEdit(m.id)} aria-label={`Edit ${m.name} ${m.strength}`}>Edit</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
