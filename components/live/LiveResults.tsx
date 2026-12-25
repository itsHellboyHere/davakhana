'use client';

import { useInventory } from '@/lib/inventory';
import { searchMedicines, type Medicine, type Query } from '@/lib/query';
import { MedicineGrid } from '../MedicineGrid';
import { NoResults } from '../NoResults';
import { Pagination } from '../Pagination';
import { SortSelect } from '../SortSelect';
import styles from './LiveResults.module.css';

type Result = { items: Medicine[]; total: number; page: number; pages: number };

// Shows the server's list, or the admin's saved stock when there is any.
export function LiveResults({ query, initial, perPage }: { query: Query; initial: Result; perPage: number }) {
  const saved = useInventory();
  const { items, total, page, pages } = saved ? searchMedicines(saved.medicines, query, perPage) : initial;
  return (
    <>
      <div className={styles.bar}>
        <p aria-live="polite">
          {total} {total === 1 ? 'medicine' : 'medicines'}{query.q && ` for “${query.q}”`}
          {pages > 1 && <span>, page {page} of {pages}</span>}
        </p>
        <SortSelect query={query} />
      </div>
      {items.length ? <MedicineGrid items={items} priority={4} /> : <NoResults q={query.q} />}
      <Pagination query={query} page={page} pages={pages} />
    </>
  );
}
