import styles from './SaveBar.module.css';
import ui from './ui.module.css';

export function SaveBar({ count, onClear, onSave }: { count: number; onClear: () => void; onSave: () => void }) {
  return (
    <div className={styles.bar}>
      <p aria-live="polite">{count === 0 ? 'No changes yet' : `${count} ${count === 1 ? 'medicine' : 'medicines'} changed`}</p>
      {count > 0 && <button className={ui.plain} onClick={onClear}><span className="trim">Clear</span></button>}
      <button className="btn" disabled={count === 0} onClick={onSave}><span>Save update</span></button>
    </div>
  );
}
