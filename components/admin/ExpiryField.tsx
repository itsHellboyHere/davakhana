import ui from './ui.module.css';
import styles from './ExpiryField.module.css';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function ExpiryField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [y, m] = value.split('-'), now = new Date().getFullYear();
  const years = [...new Set([Number(y), ...Array.from({ length: 7 }, (_, i) => now + i)])].sort();
  return (
    <div className={ui.field} role="group" aria-label="Expiry">
      <span>Expiry</span>
      <div className={styles.pair}>
        <select aria-label="Expiry month" value={m} onChange={(e) => onChange(`${y}-${e.target.value}`)}>{months.map((n, i) => <option key={n} value={String(i + 1).padStart(2, '0')}>{n}</option>)}</select>
        <select aria-label="Expiry year" value={y} onChange={(e) => onChange(`${e.target.value}-${m}`)}>{years.map((n) => <option key={n}>{n}</option>)}</select>
      </div>
    </div>
  );
}
