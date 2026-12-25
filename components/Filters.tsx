import Link from 'next/link';
import { categories, countIn, medicines } from '@/lib/medicines';
import { toHref, type Query } from '@/lib/query';
import { LiveCount } from './live/LiveCount';
import styles from './Filters.module.css';

export function Filters({ query }: { query: Query }) {
  const to = (change: Partial<Query>) => toHref({ ...query, page: 1, ...change });
  const all = [{ id: '', name: 'All medicines' }, ...categories];
  return (
    <aside className={styles.filters} aria-label="Filters">
      <ul>
        {all.map((c) => (
          <li key={c.id}>
            <Link href={to({ category: c.id })} aria-current={c.id === query.category ? 'true' : undefined} scroll={false}>
              {c.name}<span><LiveCount category={c.id} initial={c.id ? countIn(c.id) : medicines.length} /></span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className={styles.toggle} href={to({ inStock: !query.inStock })} role="switch" aria-checked={query.inStock} scroll={false}>
        <i aria-hidden="true" />In stock only
      </Link>
    </aside>
  );
}
