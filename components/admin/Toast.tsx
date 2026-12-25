'use client';

import { useEffect } from 'react';
import { useAdmin } from './AdminProvider';
import styles from './Toast.module.css';

export function Toast() {
  const { toast, undo, closeToast } = useAdmin();
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(closeToast, 6000);
    return () => clearTimeout(t);
  }, [toast?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div role="status" className={styles.slot}>
      {toast && (
        <div key={toast.id} className={styles.toast}>
          <span>{toast.text}</span>
          {toast.undo !== undefined && <button onClick={undo}>Undo</button>}
        </div>
      )}
    </div>
  );
}
