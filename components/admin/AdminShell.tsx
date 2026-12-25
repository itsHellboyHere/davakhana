'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useSession } from '@/lib/adminSession';
import { AdminNav } from './AdminNav';
import { Toast } from './Toast';
import styles from './AdminShell.module.css';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const session = useSession();
  const router = useRouter();
  const onLogin = usePathname() === '/admin/login';

  useEffect(() => {
    if (session === 'out' && !onLogin) router.replace('/admin/login');
    if (session === 'in' && onLogin) router.replace('/admin');
  }, [session, onLogin, router]);

  if (onLogin) return session === 'in' ? null : children;
  if (session !== 'in') return null;
  return (
    <div className={styles.shell}>
      <AdminNav />
      <div className={styles.page}>{children}</div>
      <Toast />
    </div>
  );
}
