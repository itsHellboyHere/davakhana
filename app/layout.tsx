import type { Metadata, Viewport } from 'next';
import { shop } from '@/lib/shop';
import { ListProvider } from '@/components/ListProvider';
import { QuickViewProvider } from '@/components/QuickView';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ListDrawer } from '@/components/ListDrawer';
import { SiteOnly } from '@/components/SiteOnly';
import { anek, anekExt } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(shop.url),
  title: { default: `${shop.name} | Check medicine stock before you visit`, template: `%s | ${shop.name}` },
  description: 'See which medicines are in stock, compare prices with MRP, and send your list to the counter on WhatsApp.',
  openGraph: { siteName: shop.name, type: 'website', images: ['/shelf.webp'] },
};
export const viewport: Viewport = { themeColor: '#dfe9fc' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${anekExt.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <ListProvider>
          <QuickViewProvider>
            <SiteOnly><Header /></SiteOnly>
            <main id="main">{children}</main>
            <SiteOnly>
              <Footer />
              <ListDrawer />
            </SiteOnly>
          </QuickViewProvider>
        </ListProvider>
      </body>
    </html>
  );
}
