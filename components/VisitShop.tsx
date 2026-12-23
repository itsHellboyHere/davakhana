import { shop } from '@/lib/shop';
import styles from './VisitShop.module.css';

export function VisitShop() {
  return (
    <section id="visit" className={`wrap ${styles.section}`} aria-labelledby="visit-title">
      <h2 id="visit-title">Visit the shop</h2>
      <address>{shop.address.map((l) => <span key={l}>{l}</span>)}</address>
      <dl>{shop.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
    </section>
  );
}
