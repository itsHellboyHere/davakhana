'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useId, useState } from 'react';
import { rupees } from '@/lib/format';
import { useInventory } from '@/lib/inventory';
import { photoOf } from '@/lib/query';
import { SearchIcon } from './Icons';
import styles from './SearchField.module.css';

type Entry = { id: string; name: string; strength: string; use: string; price: number; photo?: string };

export function SearchField({ index: base, initial }: { index: Entry[]; initial: string }) {
  const index: Entry[] = useInventory()?.medicines ?? base;
  const router = useRouter();
  const listId = useId();
  const [text, setText] = useState(initial);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? index.filter((m) => words.every((w) => `${m.name} ${m.strength} ${m.use}`.toLowerCase().includes(w))).slice(0, 5) : [];
  const show = open && hits.length > 0;

  const go = (q: string) => { setText(q); setOpen(false); router.push(q ? `/medicines?q=${encodeURIComponent(q)}` : '/medicines'); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false);
    if (!show || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    setActive((a) => (a + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length);
  };

  return (
    <form className={styles.form} role="search" action="/medicines"
      onSubmit={(e) => { e.preventDefault(); go(show && active >= 0 ? hits[active].name : text.trim()); }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <SearchIcon />
      <input name="q" value={text} placeholder="Medicine name or problem" autoComplete="off" maxLength={60}
        role="combobox" aria-label="Search medicines" aria-expanded={show} aria-controls={listId} aria-autocomplete="list"
        aria-activedescendant={show && active >= 0 ? `${listId}-${active}` : undefined}
        onChange={(e) => { setText(e.target.value); setOpen(true); setActive(-1); }} onFocus={() => setOpen(true)} onKeyDown={onKey} />
      <button className="btn" type="submit"><span>Search</span></button>
      <ul id={listId} role="listbox" aria-label="Suggestions" className={styles.hits} hidden={!show}>
        {hits.map((m, i) => (
          <li key={m.id} id={`${listId}-${i}`} role="option" aria-selected={i === active} onMouseDown={(e) => { e.preventDefault(); go(m.name); }}>
            <Image src={photoOf(m)} alt="" width={48} height={48} />
            <span><strong>{m.name} {m.strength}</strong><small>{m.use}</small></span>
            <b>{rupees(m.price)}</b>
          </li>
        ))}
      </ul>
    </form>
  );
}
