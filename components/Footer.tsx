import Link from 'next/link';
import { shop } from '@/lib/shop';
import { Logo } from './Logo';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.row}`}>
        <Logo />
        <p>{shop.name} is a demo shop. Its licence, medicines, makers, prices and stock are sample data.</p>
        <Link href="/#licence">Licence no. {shop.licence.number}</Link>
      </div>
    </footer>
  );
}
