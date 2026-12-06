import type { MetadataRoute } from 'next';
import { SITE_METADATA } from '@/lib/constants';
import { PRODUCTS } from '@/data/products';

/*
 * Native Next.js App Router sitemap (no external dependency).
 * Lists only real, public routes: 9 static pages + 19 product detail
 * routes. `/_not-found` and any pending-approval routes are excluded.
 * Base URL is the verified production domain.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_METADATA.url;

  const staticRoutes = [
    '/',
    '/about',
    '/products',
    '/quality',
    '/exports',
    '/resources',
    '/news',
    '/careers',
    '/contact',
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'weekly' as const,
    priority: path === '/' ? 1 : 0.7,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${base}/products/${p.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes];
}
