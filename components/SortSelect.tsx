'use client';

import { useRouter } from 'next/navigation';
import { sorts, toHref, type Query, type SortKey } from '@/lib/query';
import styles from './SortSelect.module.css';

export function SortSelect({ query }: { query: Query }) {
  const router = useRouter();
  return (
    <label className={styles.sort}>
      <span>Sort by</span>
      <select value={query.sort} onChange={(e) => router.push(toHref({ ...query, page: 1, sort: e.target.value as SortKey }), { scroll: false })}>
        {sorts.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </label>
  );
}
