'use client';

import { usePathname } from 'next/navigation';

// Hides the shop header, footer and list on admin screens.
export function SiteOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith('/admin') ? null : children;
}
