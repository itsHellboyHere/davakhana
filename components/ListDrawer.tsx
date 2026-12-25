'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { rupees } from '@/lib/format';
import { useInventory } from '@/lib/inventory';
import { photoOf } from '@/lib/query';
import { shop } from '@/lib/shop';
import { useList } from './ListProvider';
import { QuantityControl } from './QuantityControl';
import { CloseIcon } from './Icons';
import styles from './ListDrawer.module.css';

export function ListDrawer() {
  const { items, total, open, setOpen } = useList();
  const inventory = useInventory();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
    if (!open && ref.current?.open) ref.current.close();
  }, [open]);

  const saved = items.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0);
  const message = [`Hello ${shop.name}, please keep these ready:`, ...items.map((i) => `${i.qty} x ${i.name} ${i.strength} (${i.pack})`), `Total: ${rupees(total)}`].join('\n');

  return (
    <dialog ref={ref} className={styles.drawer} aria-labelledby="list-title" onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <h2 id="list-title">My list</h2>
          <button onClick={() => setOpen(false)} aria-label="Close"><CloseIcon /></button>
        </header>
        {items.length === 0 ? (
          <div className={styles.empty}>
            <p>Add medicines here, then send the list to the shop so it’s packed when you arrive.</p>
            <Link href="/medicines" className="btn" onClick={() => setOpen(false)}><span>See all medicines</span></Link>
          </div>
        ) : (
          <>
            <ul className={styles.items}>
              {items.map((i) => (
                <li key={i.id}>
                  <Image src={photoOf(inventory?.medicines.find((m) => m.id === i.id) ?? i)} alt="" width={72} height={72} />
                  <div><strong>{i.name}</strong><p>{i.strength}, {i.pack}</p><p>{rupees(i.price * i.qty)}</p></div>
                  <QuantityControl medicine={i} />
                </li>
              ))}
            </ul>
            <footer className={styles.foot}>
              {items.some((i) => i.rx) && <p className={styles.rx}>Some items need a prescription. Bring it with you.</p>}
              <p className={styles.total}><span>Total</span><strong>{rupees(total)}</strong></p>
              {saved > 0.5 && <p className={styles.saved}>You save {rupees(saved)} on MRP</p>}
              <a className="btn" href={`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><span>Send list on WhatsApp</span></a>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
