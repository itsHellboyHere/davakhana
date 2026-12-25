'use client';

import { useEffect, useRef, useState } from 'react';
import { categories, type Medicine } from '@/lib/query';
import { newId } from '@/lib/stock';
import { drawPack } from '@/lib/packPhoto';
import { CloseIcon } from '../Icons';
import { useAdmin } from './AdminProvider';
import { PhotoField } from './PhotoField';
import { ExpiryField } from './ExpiryField';
import { NumberField } from './NumberField';
import styles from './MedicineEditor.module.css';
import ui from './ui.module.css';

const forms = ['tablet', 'capsule', 'syrup', 'liquid', 'injection', 'drops', 'gel', 'cream', 'ointment', 'sachet'];
type Props = { open: boolean; medicine?: Medicine; onClose: () => void };

export function MedicineEditor({ open, medicine, onClose }: Props) {
  const { data, saveMedicine, remove } = useAdmin();
  const ref = useRef<HTMLDialogElement>(null);
  const [m, setM] = useState<Medicine>(() => medicine ?? {
    id: '', name: '', strength: '', form: 'tablet', pack: '10 tablets', category: categories[0].id, use: '', mrp: 0, price: 0, stock: 0,
    rx: false, maker: '', batch: '', expiry: `${new Date().getFullYear() + 2}-01`,
  });
  const [mrp, setMrp] = useState(medicine ? String(medicine.mrp) : '');
  const [price, setPrice] = useState(medicine ? String(medicine.price) : '');
  const [stock, setStock] = useState(medicine ? String(medicine.stock) : '');
  const [error, setError] = useState('');
  useEffect(() => { if (open && !ref.current?.open) ref.current?.showModal(); }, [open]);
  if (!open) return null;

  const set = <K extends keyof Medicine>(k: K, v: Medicine[K]) => setM((o) => ({ ...o, [k]: v }));
  const text = (k: 'name' | 'strength' | 'pack' | 'use' | 'maker' | 'batch', label: string, hint: string) => (
    <label className={ui.field}><span>{label}</span><input value={m[k]} onChange={(e) => set(k, e.target.value)} placeholder={hint} maxLength={60} required /></label>
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(mrp) <= 0 || Number(price) <= 0) return setError('Enter the MRP and your price.');
    if (Number(price) > Number(mrp)) return setError('Your price can’t be more than the MRP.');
    const next: Medicine = { ...m, name: m.name.trim(), strength: m.strength.trim(), mrp: Number(mrp), price: Number(price), stock: Number(stock) || 0 };
    if (!medicine) { next.id = newId(next.name, next.strength, data.medicines.map((x) => x.id)); next.photo ??= drawPack(next); }
    if (saveMedicine(next, !medicine)) onClose();
    else setError('This browser is out of space. Use a smaller photo or none.');
  };

  return (
    <dialog ref={ref} className={styles.panel} aria-labelledby="editor-title" onClose={onClose}>
      <form className={styles.form} onSubmit={submit}>
        <header className={styles.head}>
          <h2 id="editor-title">{medicine ? `${medicine.name} ${medicine.strength}` : 'Add medicine'}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close"><CloseIcon /></button>
        </header>
        <div className={styles.body}>
          <PhotoField medicine={m} isNew={!medicine} onChange={(photo) => set('photo', photo)} />
          <div className={styles.stock}>
            <span id="packs">Packs on the shelf</span>
            <NumberField label="Packs on the shelf" value={stock} base={0} onChange={setStock} />
          </div>
          {text('name', 'Medicine name', 'Paracetamol')}
          <div className={styles.two}>{text('strength', 'Strength or size', '650 mg')}{text('pack', 'Pack', '15 tablets')}</div>
          <div className={styles.two}>
            <label className={ui.field}><span>MRP in ₹</span><input inputMode="decimal" value={mrp} onChange={(e) => { setMrp(e.target.value.replace(/[^0-9.]/g, '')); setError(''); }} placeholder="33.80" required /></label>
            <label className={ui.field}><span>Your price in ₹</span><input inputMode="decimal" value={price} onChange={(e) => { setPrice(e.target.value.replace(/[^0-9.]/g, '')); setError(''); }} placeholder="29.75" required /></label>
          </div>
          <div className={styles.two}>{text('batch', 'Batch number', 'DLA5231')}<ExpiryField value={m.expiry} onChange={(v) => set('expiry', v)} /></div>
          <div className={styles.two}>
            <label className={ui.field}><span>Category</span><select value={m.category} onChange={(e) => set('category', e.target.value)}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <label className={ui.field}><span>Type</span><select value={m.form} onChange={(e) => set('form', e.target.value)}>{forms.map((f) => <option key={f} value={f}>{f[0].toUpperCase() + f.slice(1)}</option>)}</select></label>
          </div>
          <div className={styles.two}>{text('use', 'Used for', 'Fever and body ache')}{text('maker', 'Made by', 'Norvane Labs')}</div>
          <label className={styles.rx}><input type="checkbox" checked={m.rx} onChange={(e) => set('rx', e.target.checked)} />Needs a doctor’s prescription</label>
          {medicine && <button type="button" className={styles.remove} onClick={() => { remove(medicine); onClose(); }}>Remove this medicine</button>}
        </div>
        <footer className={styles.foot}>
          {error && <p role="alert" className={ui.error}>{error}</p>}
          <button className="btn" type="submit"><span>{medicine ? 'Save changes' : 'Add medicine'}</span></button>
        </footer>
      </form>
    </dialog>
  );
}
