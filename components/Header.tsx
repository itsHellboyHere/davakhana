import Link from 'next/link';
import { Logo } from './Logo';
import { ListButton } from './ListButton';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.row}`}>
        <Logo />
        <nav className={styles.nav} aria-label="Main">
          <Link href="/medicines">Medicines</Link>
          <Link href="/#prescriptions" className={styles.extra}>Prescriptions</Link>
          <Link href="/#licence" className={styles.extra}>Licence</Link>
          <Link href="/#visit" className={styles.extra}>Visit the shop</Link>
        </nav>
        <ListButton />
      </div>
    </header>
  );
}
