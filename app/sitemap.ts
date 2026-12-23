import type { MetadataRoute } from 'next';
import { categories } from '@/lib/medicines';
import { shop } from '@/lib/shop';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/medicines', ...categories.map((c) => `/medicines?category=${c.id}`)].map((p) => ({ url: new URL(p, shop.url).href }));
}
