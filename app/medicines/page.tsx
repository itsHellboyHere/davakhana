import type { Metadata } from 'next';
import { categories, findMedicines, readQuery } from '@/lib/medicines';
import { toHref } from '@/lib/query';
import { shop } from '@/lib/shop';
import { Filters } from '@/components/Filters';
import { SearchBox } from '@/components/SearchBox';
import { SortSelect } from '@/components/SortSelect';
import { MedicineGrid } from '@/components/MedicineGrid';
import { Pagination } from '@/components/Pagination';
import { NoResults } from '@/components/NoResults';
import styles from './page.module.css';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const q = readQuery(await searchParams);
  const name = categories.find((c) => c.id === q.category)?.name;
  const page = q.page > 1 ? `, page ${q.page}` : '';
  return {
    title: `${name ?? 'Medicines in stock'}${page}`,
    description: 'Search medicines by name or use, with price, MRP, pack size and live availability.',
    alternates: { canonical: toHref({ category: q.category, page: q.page }) },
    robots: q.q ? { index: false } : undefined,
  };
}

export default async function MedicinesPage({ searchParams }: Props) {
  const query = readQuery(await searchParams);
  const { items, total, page, pages } = findMedicines(query);
  const title = categories.find((c) => c.id === query.category)?.name ?? 'All medicines';

  return (
    <div className={`wrap ${styles.page}`}>
      <header className={styles.head}>
        <div>
          <h1>{title}</h1>
          <p>Stock updated {shop.stockUpdated}</p>
        </div>
        <SearchBox key={query.q} initial={query.q} />
      </header>
      <div className={styles.body}>
        <Filters query={query} />
        <section aria-label="Medicines">
          <div className={styles.bar}>
            <p aria-live="polite">
              {total} {total === 1 ? 'medicine' : 'medicines'}{query.q && ` for “${query.q}”`}
              {pages > 1 && <span>, page {page} of {pages}</span>}
            </p>
            <SortSelect query={query} />
          </div>
          {items.length ? <MedicineGrid items={items} priority={4} /> : <NoResults q={query.q} />}
          <Pagination query={query} page={page} pages={pages} />
        </section>
      </div>
    </div>
  );
}
