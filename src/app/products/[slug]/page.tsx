import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PRODUCTS, PRODUCT_CATEGORIES } from '@/data/products';
import type { ProductCategoryKey } from '@/data/products';
import type { Metadata } from 'next';

/*
 * These detail pages render on demand rather than being baked to static HTML
 * at build time.
 *
 * The site serves a per-request CSP nonce (src/middleware.ts) that Next.js
 * stamps onto its inline flight scripts via the request's
 * `content-security-policy` header. A nonce only exists at request time, so
 * the HTML must be rendered then — a build-time (SSG) bake has no nonce to
 * stamp, and the browser's `script-src 'self' 'nonce-…'` policy would block
 * the inline scripts on those pages, breaking hydration of the site-wide
 * Header (mobile-nav focus trap).
 *
 * `generateStaticParams` was therefore removed: a segment that exports it
 * prerenders those slugs to static HTML even when an ancestor layout is
 * `force-dynamic`. The 19 slugs remain valid — they are looked up in
 * `PRODUCTS` below (unknown ones call `notFound()`), and `sitemap.ts`
 * generates its URLs from `PRODUCTS` directly, not from `generateStaticParams`.
 *
 * Trade-off: no build-time HTML for these routes; the Cloudflare/standalone
 * server renders them per request. Acceptable for 19 low-traffic API pages.
 */
export const dynamic = 'force-dynamic';

/* ─── SEO metadata per product ────────────────────────────────────── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return { title: 'Product Not Found | Siflon Drugs' };
  }
  const catName = PRODUCT_CATEGORIES[product.categoryKey as ProductCategoryKey]?.name ?? '';
  return {
    title: `${product.name} | Veterinary Pharmaceutical API — Siflon Drugs`,
    description:
      product.description ??
      `${product.name} (CAS ${product.casNumber}), ${catName}. Manufactured at Siflon Drugs, Hyderabad, under documented quality standards.`,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const cat = PRODUCT_CATEGORIES[product.categoryKey as ProductCategoryKey];
  const cssClass = cat?.cssClass ?? 'other';

  /* Index for next/prev navigation */
  const idx = PRODUCTS.findIndex((p) => p.slug === slug);
  const prevProduct = idx > 0 ? PRODUCTS[idx - 1] : null;
  const nextProduct = idx < PRODUCTS.length - 1 ? PRODUCTS[idx + 1] : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Breadcrumb */}
      <nav
        className="bg-white border-b border-border"
        aria-label="Breadcrumb"
      >
        <ol className="max-w-screen-xl mx-auto px-4 md:px-6 py-3 flex items-center gap-2 text-sm text-text-muted">
          <li>
            <Link href="/" className="hover:text-accent-teal transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link
              href="/products"
              className="hover:text-accent-teal transition-colors"
            >
              Products
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li
            className="text-text-primary font-medium truncate"
            aria-current="page"
          >
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main content */}
      <div className="flex-1">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
            {/* Left column — image + overview */}
            <div className="space-y-6">
              {/* Hero image — real product image or neutral placeholder */}
              <div className="rounded-xl overflow-hidden bg-white border border-border shadow-sm aspect-video relative">
                {(() => {
                  const detailImages: Record<string, { src: string; alt: string }> = {
                    'albendazole': { src: '/images/products/albendazole.png', alt: 'Albendazole product image' },
                    'enrofloxacin': { src: '/images/products/enrofloxacin.png', alt: 'Enrofloxacin product image' },
                    'niclosamide-piperazine-salt': { src: '/images/products/niclosamide-piperazine-salt.png', alt: 'Niclosamide Piperazine Salt product image' },
                    'oxfendazole': { src: '/images/products/oxfendazole.png', alt: 'Oxfendazole product image' },
                    'toltrazuril': { src: '/images/products/toltrazuril.png', alt: 'Toltrazuril product image' },
                    // Missing: halquinol, nitroxynil - neutral placeholder
                  };
                  const img = detailImages[product.slug];
                  return img ? (
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain object-center p-4"
                      quality={85}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg
                        className="w-20 h-20 text-primary-mid/20"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        role="img"
                        aria-label="Product image not available"
                      >
                        <path d="M9 2a1 1 0 0 0-.894.553L7.382 4H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3.382l-.724-1.447A1 1 0 0 0 15 2H9zM11 7a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 6c-2.33 0-4.32 1.45-5.13 3.5L5.5 18h9l-.37-.5A5.989 5.989 0 0 0 11 13z" />
                      </svg>
                    </div>
                  );
                })()}
              </div>

              {/* Title + category */}
              <div>
                <h1 className="text-2xl md:text-3xl font-display font-bold text-text-primary mb-2">
                  {product.name}
                </h1>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`category-tag category-tag--${cssClass}`}
                  >
                    {cat?.name ?? product.categoryKey}
                  </span>
                  {product.categoryFlagged && (
                    <span
                      className="text-xs text-amber-700 italic"
                      title="This category classification is flagged for QA review"
                    >
                      ⚠ Category pending review
                    </span>
                  )}
                  <span className="font-mono text-sm text-text-muted">
                    CAS{' '}
                    <span className="text-text-primary font-semibold">
                      {product.casNumber}
                    </span>
                  </span>
                </div>
              </div>

              {/* Description */}
              {product.description && (
                <p className="text-text-secondary leading-relaxed">
                  {product.description}
                </p>
              )}

              {/* Notes (internal flags surfaced as neutral callout) */}
              {product.notes && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-800">
                  <strong>Note:</strong> {product.notes}
                </div>
              )}

              {/* Chemical name */}
              {product.chemicalName && (
                <div className="bg-white rounded-xl border border-border p-5 shadow-sm">
                  <h2 className="text-sm font-mono uppercase tracking-wider text-text-muted mb-2">
                    Chemical Name
                  </h2>
                  <p className="text-text-primary leading-relaxed break-words">
                    {product.chemicalName}
                  </p>
                </div>
              )}

              {/* Molecular formula */}
              <div className="bg-white rounded-xl border border-border p-5 shadow-sm">
                <h2 className="text-sm font-mono uppercase tracking-wider text-text-muted mb-2">
                  Molecular Formula
                </h2>
                <p className="font-mono text-lg text-text-primary break-words">
                  {product.molecularFormula}
                </p>
              </div>

              {/* Spec table when individual rows exist */}
              {product.specRows.length > 0 && (
                <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <tbody>
                      {product.specRows.map((row) => (
                        <tr
                          key={row.key}
                          className="border-t border-border last:border-0"
                        >
                          <td className="px-5 py-3 font-mono text-text-muted align-top w-40">
                            {row.key}
                          </td>
                          <td className="px-5 py-3 text-text-primary">
                            {row.value ?? (
                              <span className="text-text-muted italic">
                                Pending approval
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Right column — Quick View card (sticky) */}
            <aside className="lg:sticky lg:top-24 self-start space-y-4">
              <div className="rounded-xl bg-primary-dark text-white p-5 shadow-lg space-y-4">
                <h2 className="font-display font-semibold text-base border-b border-white/10 pb-3">
                  Quick Specifications
                </h2>

                <SpecRow label="CAS Number" value={product.casNumber} />
                <SpecRow label="Molecular Formula" value={product.molecularFormula} />
                <SpecRow label="Shelf Life" value={product.shelfLife} pendingLabel="Pending approval" />
                <SpecRow label="Packing" value={product.packing} pendingLabel="Pending approval" />
                <SpecRow label="Standard" value={product.standard} pendingLabel="Not listed" />
                <SpecRow
                  label="Molecular Weight"
                  value={product.molecularWeight}
                  pendingLabel="— P1 pending"
                />
                <SpecRow
                  label="Appearance"
                  value={product.appearance}
                  pendingLabel="— P1 pending"
                />
                <SpecRow
                  label="Solubility"
                  value={product.solubility}
                  pendingLabel="— P1 pending"
                />
                <SpecRow
                  label="Assay / Purity"
                  value={product.assay}
                  pendingLabel="— P1 pending"
                />

                <div className="pt-3 border-t border-white/10 space-y-2">
                  {/* TDS download CTA — disabled until P3 docs arrive */}
                  <button
                    disabled
                    className="w-full py-2.5 rounded-lg bg-accent-teal/20 text-accent-teal font-semibold text-sm cursor-not-allowed border border-accent-teal/30"
                  >
                    Download TDS
                  </button>
                  <Link
                    href={`/contact?productSlug=${encodeURIComponent(slug)}`}
                    className="block w-full text-center py-2.5 rounded-lg bg-white text-primary-dark font-semibold text-sm hover:bg-white/90 transition-colors"
                  >
                    Enquiry
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Prev / Next nav */}
          {(prevProduct || nextProduct) && (
            <nav
              className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-border pt-8"
              aria-label="Product navigation"
            >
              {prevProduct ? (
                <Link
                  href={`/products/${prevProduct.slug}`}
                  className="flex min-w-0 items-center gap-2 text-sm text-text-muted hover:text-accent-teal transition-colors group"
                >
                  <svg
                    className="w-4 h-4 shrink-0 rotate-180 group-hover:-translate-x-0.5 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                  <span className="shrink-0 text-xs text-text-muted">Previous</span>
                  <span className="min-w-0 break-words font-medium">{prevProduct.name}</span>
                </Link>
              ) : (
                <span /> /* spacer */
              )}
              {nextProduct ? (
                <Link
                  href={`/products/${nextProduct.slug}`}
                  className="flex min-w-0 items-center gap-2 text-sm text-text-muted hover:text-accent-teal transition-colors group sm:ml-auto"
                >
                  <span className="shrink-0 text-xs text-text-muted">Next</span>
                  <span className="min-w-0 break-words font-medium">{nextProduct.name}</span>
                  <svg
                    className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              ) : (
                <span /> /* spacer */
              )}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}

/* Helper: single row inside the dark quick-view card */
function SpecRow({
  label,
  value,
  pendingLabel,
}: {
  label: string;
  value: string | null;
  pendingLabel?: string;
}) {
  return (
    <div className="flex justify-between items-start gap-4 text-sm">
      <span className="text-white/50 shrink-0 font-mono text-xs uppercase tracking-wide">
        {label}
      </span>
      <span className="min-w-0 break-words text-white text-right">
        {value ?? (
          <span className="text-white/40 italic text-xs">
            {pendingLabel ?? '—'}
          </span>
        )}
      </span>
    </div>
  );
}
