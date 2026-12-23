import Link from 'next/link';
import { shop } from '@/lib/shop';
import styles from './Logo.module.css';

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label={`${shop.name}, home`}>
      <svg width="38" height="18" viewBox="0 0 38 18" aria-hidden="true">
        <rect width="38" height="18" rx="9" fill="#1f3fd1" />
        <path d="M19 0h10a9 9 0 0 1 0 18H19z" fill="#ffc81f" />
      </svg>
      <span className="trim">{shop.name}</span>
    </Link>
  );
}
