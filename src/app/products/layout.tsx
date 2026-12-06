import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { SITE_METADATA } from '@/lib/constants';

const PRODUCTS_TITLE = 'Product Catalogue — Veterinary Pharmaceutical APIs';
const PRODUCTS_DESC =
  'Browse our catalogue of veterinary pharmaceutical active pharmaceutical ingredients (APIs). Search by name or category. Each product manufactured under documented quality standards.';

/*
 * Server-component layout that exports route metadata for /products
 * (its page.tsx is a client component and cannot export metadata).
 *
 * Only title/description/canonical are set here; og:title/og:description
 * and twitter:title/description auto-default from the merged
 * title/description so child routes (/products/[slug]) inherit the correct
 * page-specific values rather than the catalogue title.
 */
export const metadata: Metadata = {
  title: PRODUCTS_TITLE,
  description: PRODUCTS_DESC,
  alternates: {
    canonical: `${SITE_METADATA.url}/products`,
  },
};

/*
 * This layout also opts in to per-request rendering so the per-request CSP
 * nonce (src/middleware.ts) is stamped onto the inline scripts Next.js
 * renders for /products/[slug]. Without it, static baking would leave those
 * detail pages with no nonce, and the browser's `script-src 'self'
 * 'nonce-…'` policy would block their flight scripts — breaking hydration of
 * the site-wide Header (mobile-nav focus trap) on every product page.
 * `generateStaticParams` was removed from [slug]/page.tsx for this reason
 * (see that file's header comment); the 19 slugs remain valid via the
 * PRODUCTS lookup, and sitemap.ts reads PRODUCTS directly.
 */
export const dynamic = 'force-dynamic';

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return children;
}
