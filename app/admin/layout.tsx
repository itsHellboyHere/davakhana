import type { Metadata } from 'next';
import { medicines } from '@/lib/medicines';
import { AdminProvider } from '@/components/admin/AdminProvider';
import { AdminShell } from '@/components/admin/AdminShell';

export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminProvider seed={medicines}><AdminShell>{children}</AdminShell></AdminProvider>;
}
