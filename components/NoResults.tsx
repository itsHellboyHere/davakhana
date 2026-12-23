import Link from 'next/link';
import styles from './NoResults.module.css';

export function NoResults({ q }: { q: string }) {
  return (
    <div className={styles.box}>
      <h2>{q ? `Nothing on the shelf for “${q}”` : 'Nothing matches these filters'}</h2>
      <p>Check the spelling, or try the salt name printed on the strip.</p>
      <Link className="btn" href="/medicines"><span>See all medicines</span></Link>
    </div>
  );
}
