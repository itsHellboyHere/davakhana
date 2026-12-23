import Link from 'next/link';
import { toHref, type Query } from '@/lib/query';
import styles from './Pagination.module.css';

export function Pagination({ query, page, pages }: { query: Query; page: number; pages: number }) {
  if (pages < 2) return null;
  return (
    <nav className={styles.nav} aria-label="Pages">
      {page > 1 && <Link className={styles.word} href={toHref({ ...query, page: page - 1 })} rel="prev"><span className="trim">Previous</span></Link>}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <Link key={n} href={toHref({ ...query, page: n })} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined}><span className="trim">{n}</span></Link>
      ))}
      {page < pages && <Link className={styles.word} href={toHref({ ...query, page: page + 1 })} rel="next"><span className="trim">Next page</span></Link>}
    </nav>
  );
}
