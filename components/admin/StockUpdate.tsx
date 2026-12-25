'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { categories } from '@/lib/query';
import { SearchIcon } from '../Icons';
import { useAdmin } from './AdminProvider';
import { StockRow } from './StockRow';
import { SaveBar } from './SaveBar';
import styles from './StockUpdate.module.css';
import ui from './ui.module.css';

type Mode = 'count' | 'delivery';

export function StockUpdate() {
  const { data, saveUpdate } = useAdmin();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('count');
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [text, setText] = useState('');

  // What each medicine's stock will be after saving. Unchanged ones are left out.
  const next: Record<string, number> = {};
  for (const m of data.medicines) {
    const v = typed[m.id];
    if (!v) continue;
    const stock = mode === 'count' ? Number(v) : m.stock + Number(v);
    if (stock !== m.stock) next[m.id] = stock;
  }
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = data.medicines.filter((m) => words.every((w) => `${m.name} ${m.strength}`.toLowerCase().includes(w)));
  const change = (m: Mode) => { setMode(m); setTyped({}); };

  return (
    <>
      <header className={ui.head}>
        <div>
          <h1>{mode === 'delivery' ? 'Add a new delivery' : data.every === 'week' ? 'Weekly shelf count' : 'Monthly shelf count'}</h1>
          <p>{mode === 'count' ? 'Type how many packs are on the shelf now. Skip anything that hasn’t changed.' : 'Type how many packs arrived. We add them to what you already have.'}</p>
        </div>
        <div className={ui.switch} role="group" aria-label="What are you updating?">
          <button aria-pressed={mode === 'count'} onClick={() => change('count')}><span className="trim">Shelf count</span></button>
          <button aria-pressed={mode === 'delivery'} onClick={() => change('delivery')}><span className="trim">New delivery</span></button>
        </div>
      </header>
      <label className={styles.search}><SearchIcon /><input className={ui.input} type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Jump to a medicine" aria-label="Search medicines" /></label>
      <div data-enter-next>
        {categories.map((c) => {
          const items = visible.filter((m) => m.category === c.id);
          return items.length > 0 && (
            <section key={c.id} className={styles.group} aria-labelledby={`group-${c.id}`}>
              <h2 id={`group-${c.id}`}>{c.name}</h2>
              <ul>{items.map((m) => <StockRow key={m.id} medicine={m} mode={mode} value={typed[m.id] ?? ''} next={next[m.id]} onChange={(v) => setTyped((t) => ({ ...t, [m.id]: v }))} />)}</ul>
            </section>
          );
        })}
      </div>
      {visible.length === 0 && <p className={styles.none}>No medicine with that name. Add it from the Medicines page.</p>}
      <SaveBar count={Object.keys(next).length} onClear={() => setTyped({})} onSave={() => { saveUpdate(next, mode); router.push('/admin'); }} />
    </>
  );
}
