'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '@/data/products';
import type { ProductCategoryKey } from '@/data/products';

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ProductCategoryKey | ''>('');

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.casNumber.includes(search);
      const matchesCategory = !category || p.categoryKey === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-border" aria-label="Breadcrumb">
        <ol className="max-w-screen-xl mx-auto px-4 md:px-6 py-3 flex items-center gap-2 text-sm text-text-muted">
          <li>
            <Link href="/" className="hover:text-accent-teal transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li className="text-text-primary font-medium" aria-current="page">
            Product Catalogue
          </li>
        </ol>
      </nav>

      {/* Hero heading */}
      <section className="bg-gradient-to-b from-background to-primary-mid/5 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-3">
            Product Catalogue
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl">
            Browse our comprehensive range of veterinary pharmaceutical active
            ingredients. Each product is manufactured under documented quality
            standards.
          </p>
        </div>
      </section>

      {/* Filters bar */}
      <div className="bg-white border-b border-border sticky top-16 z-30">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by name or CAS…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-accent-teal/40 focus:border-accent-teal"
              aria-label="Search products"
            />
          </div>

          {/* Category select */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-text-muted font-mono uppercase tracking-wider">
              Category:
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ProductCategoryKey | '')}
              className="px-3 py-2 rounded-lg border border-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-accent-teal/40 focus:border-accent-teal"
              aria-label="Filter by category"
            >
              <option value="">All Categories</option>
              {Object.entries(PRODUCT_CATEGORIES).map(([key, cat]) => (
                <option key={key} value={key}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <p className="text-xs text-text-muted ml-auto hidden sm:block">
            Showing {filtered.length} of {PRODUCTS.length} products
          </p>
        </div>
      </div>

      {/* Grid */}
      <main className="flex-1 bg-background">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-10">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-text-muted">
              <p className="text-lg">No products match your criteria.</p>
              <button
                onClick={() => { setSearch(''); setCategory(''); }}
                className="mt-3 text-accent-teal hover:underline text-sm"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

/* ─── Card ────────────────────────────────────────────────────── */

function ProductCard({ product }: { product: (typeof PRODUCTS)[0] }) {
  const cat = PRODUCT_CATEGORIES[product.categoryKey as ProductCategoryKey];
  const cssClass = cat?.cssClass ?? 'other';

  // Map product slugs to their image files (content unverified visually)
  const productImages: Record<string, { src: string; alt: string }> = {
    'albendazole': { src: '/images/products/albendazole.png', alt: 'Albendazole product image' },
    'enrofloxacin': { src: '/images/products/enrofloxacin.png', alt: 'Enrofloxacin product image' },
    'niclosamide-piperazine-salt': { src: '/images/products/niclosamide-piperazine-salt.png', alt: 'Niclosamide Piperazine Salt product image' },
    'oxfendazole': { src: '/images/products/oxfendazole.png', alt: 'Oxfendazole product image' },
    'toltrazuril': { src: '/images/products/toltrazuril.png', alt: 'Toltrazuril product image' },
    'butaphosphon': { src: '/images/products/butaphosphon.gif', alt: 'Butaphosphon product image' },
    'clorsulon': { src: '/images/products/clorsulon.gif', alt: 'Clorsulon product image' },
    'closantel-amino-compound': { src: '/images/products/closantel-amino-compound.gif', alt: 'Closantel Amino Compound product image' },
    'closantel-base': { src: '/images/products/closantel-base.gif', alt: 'Closantel Base product image' },
    'closantel-sodium': { src: '/images/products/closantel-sodium.gif', alt: 'Closantel Sodium product image' },
    'diiodosalicylic-acid': { src: '/images/products/diiodosalicylic-acid.gif', alt: 'Diiodosalicylic Acid product image' },
    'fenbendazole': { src: '/images/products/fenbendazole.gif', alt: 'Fenbendazole product image' },
    'niclosamide': { src: '/images/products/niclosamide.gif', alt: 'Niclosamide product image' },
    'oxyclozanide': { src: '/images/products/oxyclozanide.gif', alt: 'Oxyclozanide product image' },
    'praziquantel': { src: '/images/products/praziquantel.gif', alt: 'Praziquantel product image' },
    'rafoxanide': { src: '/images/products/rafoxanide.gif', alt: 'Rafoxanide product image' },
    'triclabendazole': { src: '/images/products/triclabendazole.gif', alt: 'Triclabendazole product image' },
    // Missing: halquinol, nitroxynil - will use neutral placeholder
  };

  const imageInfo = productImages[product.slug];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block rounded-xl overflow-hidden bg-white border border-border shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus-within:ring-2 focus-within:ring-accent-teal/50"
    >
      {/* Image area — real product image or neutral placeholder */}
      <div className="relative aspect-square bg-primary-dark/5 flex items-center justify-center overflow-hidden">
        {imageInfo ? (
          <Image
            src={imageInfo.src}
            alt={imageInfo.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain object-center p-4 group-hover:scale-105 transition-transform duration-300"
            quality={85}
          />
        ) : (
          // Neutral placeholder for missing images (halquinol, nitroxynil)
          <svg
            className="w-16 h-16 text-primary-mid/20"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
            role="img"
            aria-label="Product image not available"
          >
            <path d="M9 2a1 1 0 0 0-.894.553L7.382 4H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3.382l-.724-1.447A1 1 0 0 0 15 2H9zM11 7a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 6c-2.33 0-4.32 1.45-5.13 3.5L5.5 18h9l-.37-.5A5.989 5.989 0 0 0 11 13z" />
          </svg>
        )}
        {/* CAS badge bottom-left */}
        <span className="absolute bottom-2 left-2 font-mono text-[10px] text-white bg-primary-dark/80 px-1.5 py-0.5 rounded">
          CAS {product.casNumber.split('-').slice(0, 2).join('-')}…
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        <h2 className="font-display font-semibold text-sm text-text-primary leading-tight mb-2 line-clamp-2 group-hover:text-accent-teal transition-colors">
          {product.name}
        </h2>
        <span className={`category-tag category-tag--${cssClass} text-xs`}>
          {cat?.name ?? product.categoryKey}
        </span>
        {product.categoryFlagged && (
          <span
            className="ml-1.5 inline-flex items-center text-[10px] text-amber-700"
            title="Category classification pending QA review"
          >
            ⚠
          </span>
        )}
      </div>
    </Link>
  );
}
