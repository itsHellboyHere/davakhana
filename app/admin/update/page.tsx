import type { Metadata } from 'next';
import { StockUpdate } from '@/components/admin/StockUpdate';

export const metadata: Metadata = { title: 'Update stock' };

export default function Page() {
  return <StockUpdate />;
}
