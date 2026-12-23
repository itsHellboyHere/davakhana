import { shop } from '@/lib/shop';
import styles from './LicenceDetails.module.css';

export function LicenceDetails() {
  const { number, details } = shop.licence;
  return (
    <section id="licence" className={`wrap ${styles.section}`} aria-labelledby="licence-title">
      <div>
        <h2 id="licence-title">Pharmacy licence</h2>
        <p className={styles.intro}>The original certificate is on display at the counter.</p>
      </div>
      <div className={styles.certificate}>
        <p className={styles.number}><span>Licence number</span><strong>{number}</strong></p>
        <dl>{details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </section>
  );
}
