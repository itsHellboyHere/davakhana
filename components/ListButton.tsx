'use client';

import { useList } from './ListProvider';
import { ListIcon } from './Icons';
import styles from './ListButton.module.css';

export function ListButton() {
  const { count, setOpen } = useList();
  return (
    <button className={styles.button} onClick={() => setOpen(true)} aria-label={`My list, ${count} items`}>
      <ListIcon />
      <span className="trim">My list</span>
      {count > 0 && <span key={count} className={styles.count}><span className="trim">{count}</span></span>}
    </button>
  );
}
