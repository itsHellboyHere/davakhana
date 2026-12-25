import type { Medicine } from '@/lib/query';
import { MedicineLabel } from './MedicineLabel';
import { NumberField } from './NumberField';
import styles from './StockRow.module.css';

type Props = { medicine: Medicine; mode: 'count' | 'delivery'; value: string; next?: number; onChange: (v: string) => void };

export function StockRow({ medicine: m, mode, value, next, onChange }: Props) {
  const diff = next === undefined ? 0 : next - m.stock;
  return (
    <li className={styles.row}>
      <MedicineLabel medicine={m} />
      <p className={styles.note} data-down={diff < 0}>
        {diff === 0 ? `${m.stock} now` : <><s>{m.stock}</s> <b>{next}</b> <span>({diff > 0 ? '+' : '−'}{Math.abs(diff)})</span></>}
      </p>
      <NumberField label={`${m.name} ${m.strength}, ${mode === 'count' ? 'packs on the shelf' : 'packs received'}`} value={value} base={mode === 'count' ? m.stock : 0} placeholder={mode === 'count' ? String(m.stock) : '0'} changed={diff !== 0} onChange={onChange} />
    </li>
  );
}
