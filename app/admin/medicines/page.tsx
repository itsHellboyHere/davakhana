import type { Metadata } from 'next';
import { MedicineManager } from '@/components/admin/MedicineManager';

export const metadata: Metadata = { title: 'Manage medicines' };

export default function Page() {
  return <MedicineManager />;
}
