'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/lib/adminSession';
import { Logo } from '../Logo';
import { useAdmin } from './AdminProvider';
import styles from './AdminNav.module.css';

const links = [['/admin', 'Overview'], ['/admin/medicines', 'Medicines'], ['/admin/update', 'Update stock']];

export function AdminNav() {
  const path = usePathname();
  const { reset } = useAdmin();
  return (
    <aside className={styles.side}>
      <Logo />
      <nav aria-label="Admin">
        {links.map(([href, name]) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}><span className="trim">{name}</span></Link>
        ))}
      </nav>
      <div className={styles.foot}>
        <Link href="/medicines" target="_blank">View website</Link>
        <button onClick={reset}>Reset demo data</button>
        <button onClick={signOut}>Sign out</button>
      </div>
    </aside>
  );
}
