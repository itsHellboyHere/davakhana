'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { Medicine } from '@/lib/query';
import { monthYear } from '@/lib/format';
import { CloseIcon } from './Icons';
import { PackImage } from './PackImage';
import { Price } from './Price';
import { QuantityControl } from './QuantityControl';
import { StockLabel } from './StockLabel';
import styles from './QuickView.module.css';

const Ctx = createContext<(m: Medicine) => void>(() => {});

export function OpenDetails({ medicine, children }: { medicine: Medicine; children: React.ReactNode }) {
  const open = useContext(Ctx);
  return <button className={styles.trigger} onClick={() => open(medicine)}>{children}</button>;
}

export function QuickViewProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [m, setM] = useState<Medicine | null>(null);
  useEffect(() => { if (m && !ref.current?.open) ref.current?.showModal(); }, [m]);
  const close = () => ref.current?.close();

  return (
    <Ctx.Provider value={setM}>
      {children}
      <dialog ref={ref} className={styles.dialog} aria-labelledby="quick-title" onClose={() => setM(null)} onClick={(e) => e.target === e.currentTarget && close()}>
        {m && (
          <div className={styles.inner}>
            <PackImage medicine={m} sizes="(max-width: 760px) 92vw, 440px" priority />
            <div className={styles.info}>
              <h2 id="quick-title">{m.name}</h2>
              <p className={styles.sub}>{m.strength}, {m.pack}</p>
              <dl>
                <div><dt>Used for</dt><dd>{m.use}</dd></div>
                <div><dt>Made by</dt><dd>{m.maker}</dd></div>
                <div><dt>Batch</dt><dd>{m.batch}</dd></div>
                <div><dt>Expires</dt><dd>{monthYear(m.expiry)}</dd></div>
                <div><dt>Availability</dt><dd><StockLabel stock={m.stock} /></dd></div>
              </dl>
              {m.rx && <p className={styles.rx}>Bring a doctor’s prescription. We check it before handing this over.</p>}
              <div className={styles.buy}><Price price={m.price} mrp={m.mrp} /><QuantityControl medicine={m} /></div>
            </div>
            <button className={styles.close} onClick={close} aria-label="Close"><CloseIcon /></button>
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  );
}
