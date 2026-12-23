import Image from 'next/image';
import Link from 'next/link';
import { SearchBox } from './SearchBox';
import styles from './Hero.module.css';

const common = ['Paracetamol', 'Cetirizine', 'ORS powder', 'Vitamin D3'];

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.top}`}>
        <h1>Check the shelf before you leave home</h1>
        <div className={styles.search}>
          <p>See what’s in stock and what it costs. Send us your list and we’ll keep it packed.</p>
          <SearchBox />
          <p className={styles.common}>
            Often searched:{' '}
            {common.map((c, i) => <span key={c}>{i > 0 && ', '}<Link href={`/medicines?q=${encodeURIComponent(c)}`}>{c}</Link></span>)}
          </p>
        </div>
      </div>
      <Image className={styles.shelf} src="/shelf.webp" alt="Pharmacy shelf with medicine boxes and syrup bottles" width={3200} height={380} sizes="(max-width: 760px) 1100px, 100vw" quality={75} loading="eager" fetchPriority="high" />
    </section>
  );
}
