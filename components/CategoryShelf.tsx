import Image from 'next/image';
import Link from 'next/link';
import { categories, countIn } from '@/lib/medicines';
import { toHref } from '@/lib/query';
import { LiveCount } from './live/LiveCount';
import styles from './CategoryShelf.module.css';

export function CategoryShelf() {
  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="categories">
      <h2 id="categories">Find it by what’s wrong</h2>
      <ul className={styles.row}>
        {categories.map((c) => (
          <li key={c.id}>
            <Link href={toHref({ category: c.id })}>
              <Image src={`/packs/${c.cover}.webp`} alt="" width={800} height={800} sizes="(max-width: 760px) 44vw, 210px" />
              <strong>{c.name}</strong>
              <span><LiveCount category={c.id} initial={countIn(c.id)} /> medicines</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
