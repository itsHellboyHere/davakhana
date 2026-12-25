'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { expiresSoon, statusOf } from '@/lib/stock';
import type { Medicine } from '@/lib/query';
import { SearchIcon } from '../Icons';
import { useAdmin } from './AdminProvider';
import { MedicineTable } from './MedicineTable';
import { MedicineEditor } from './MedicineEditor';
import styles from './MedicineManager.module.css';
import ui from './ui.module.css';

const views: { id: string; name: string; test: (m: Medicine) => boolean }[] = [
  { id: 'all', name: 'All', test: () => true },
  { id: 'low', name: 'Running low', test: (m) => statusOf(m) === 'low' },
  { id: 'out', name: 'Out of stock', test: (m) => statusOf(m) === 'out' },
  { id: 'expiring', name: 'Expiring soon', test: expiresSoon },
];

function Manager() {
  const { medicines } = useAdmin().data;
  const params = useSearchParams(), router = useRouter(), path = usePathname();
  const [text, setText] = useState('');
  const show = views.find((v) => v.id === params.get('show')) ?? views[0];
  const edit = params.get('edit');
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const items = medicines.filter(show.test).filter((m) => words.every((w) => `${m.name} ${m.strength} ${m.batch} ${m.maker}`.toLowerCase().includes(w)));

  const go = (next: Record<string, string | null>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    router.replace(p.size ? `${path}?${p}` : path, { scroll: false });
  };

  return (
    <>
      <header className={ui.head}>
        <div><h1>Medicines</h1><p>Changes show on the website as soon as you save</p></div>
        <button className="btn" onClick={() => go({ edit: 'new' })}><span>Add medicine</span></button>
      </header>
      <div className={styles.tools}>
        <label className={styles.search}><SearchIcon /><input className={ui.input} type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Name, batch or maker" aria-label="Search medicines" /></label>
        <div className={styles.views} role="group" aria-label="Show">
          {views.map((v) => (
            <button key={v.id} aria-pressed={v.id === show.id} onClick={() => go({ show: v.id === 'all' ? null : v.id })}>{v.name} <span>{medicines.filter(v.test).length}</span></button>
          ))}
        </div>
      </div>
      <MedicineTable items={items} onEdit={(id) => go({ edit: id })} />
      <MedicineEditor key={edit ?? 'none'} open={edit !== null} medicine={medicines.find((m) => m.id === edit)} onClose={() => go({ edit: null })} />
    </>
  );
}

export const MedicineManager = () => <Suspense><Manager /></Suspense>;
