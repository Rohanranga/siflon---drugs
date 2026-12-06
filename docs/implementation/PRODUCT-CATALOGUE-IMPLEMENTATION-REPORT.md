# Product Catalogue Implementation Report

**Date:** 2026-12-04  
**Phase:** 2 — Products Subsystem  
**Scope:** Listing page, 19 detail pages, footer product links, data source, content policy compliance

---

## 1. Architecture Overview

### Data Flow

```
src/data/products.ts          ← single source of truth (read-only const)
    ├── src/components/Footer.tsx   → imports PRODUCTS for dynamic link generation
    ├── src/app/products/page.tsx   → imports PRODUCTS + PRODUCT_CATEGORIES for listing/filter
    └── src/app/products/[slug]/page.tsx → imports PRODUCTS for SSG params + lookup
```

All product data is a `readonly const` object literal exported from [products.ts](src/data/products.ts). No runtime mutations, no API calls. Static generation at build time via `generateStaticParams()`.

### File Inventory

| File | Role | Lines |
|------|------|-------|
| [src/data/products.ts](src/data/products.ts) | Centralised product data — 19 products with all legacy-extracted fields | ~350 |
| [src/app/products/page.tsx](src/app/products/page.tsx) | Client-side listing with search + category filter | ~180 |
| [src/app/products/\[slug\]/page.tsx](src/app/products/[slug]/page.tsx) | Static product detail page (SSG) | ~330 |
| [src/components/Footer.tsx](src/components/Footer.tsx) | Footer with 20 product links ("All Products" + 19 individual) | ~145 |
| [src/lib/constants.ts](src/lib/constants.ts) | Re-exports PRODUCTS/PRODUCT_CATEGORIES for compatibility | line 141 |

---

## 2. Evidence Mapping & Content Policy Compliance

### A. What Was Observed vs. Invented

All product data was extracted verbatim from the legacy website PDF (`siflon-drugs-website-new/legacy-pdf-archive/Siflon - Veterinary Drugs.pdf`). **No specifications were invented.** Where legacy data had gaps, null values with neutral pending labels are shown.

| Field | Source Status | Handling |
|-------|---------------|----------|
| CAS Number | ✅ OBSERVED across all 19 products | Displayed verbatim |
| Molecular Formula | ⚠️ FLAGGED (see A2 below) | Preserved as-is; typos documented in notes |
| Chemical Name | ✅ OBSERVED for most products | Displayed |
| Category | 📋 REFERENCED (legacy categorisation) | Shown; flagged where pharmacological class diverges from legacy tag |
| Description | ✅ OBSERVED | Displayed |
| Notes | N/A (derived field) | Surfaces flagged anomalies neutrally |
| MW / Appearance / Solubility / Assay | 🔒 P1–P7 pending approval | Shown as "Pending approval" italic text |
| TDS Document | ❌ MISSING | Download button disabled |
| Shelf Life / Packing / Standard | ⚠️ Mixed — some present, many absent | Present when observed; pending label otherwise |

### B. Anomaly Handling (A2–A12)

| ID | Issue | Resolution |
|----|-------|------------|
| **A2** | Enrofloxacin mis-categorised as "Anthelmintics" in legacy | Flagged via `categoryFlagged: true`; uses 'antibiotics' key; ⚠ icon surfaces the discrepancy without claiming authority |
| **A3** | Diiodosalicylic Acid mis-categorised | Same treatment as A2 |
| **A4** | Halquinol classification unclear | `categoryFlagged: true`, uses 'other' key; displays "Other" label with flag |
| **A5** | Praziquantel molecular formula typo: `C₁9H₂4N₂O₂` (Latin 9) | Preserved verbatim per content policy — do not correct observed data; note added in product notes |
| **A6** | Nitroxynil references wrong image (Toltrazuril.png) in legacy | Bug noted in `notes` field; no image asset injected (M2 dependency required for any fix) |
| **A7** | Missing molecular formula data | Falls back to italic placeholder "Pending approval" |
| **A8** | Some products lack chemical name | Section omitted entirely when null |
| **A9** | Inconsistent packing formats across products | Displayed verbatim when present; null-safe |
| **A10** | No assay/purity data available | Shown as pending; no fabrication |
| **A11** | No shelf-life data for several products | Pending label applied consistently |
| **A12** | Category tags use CSS classes not matching Tailwind palette | Handled via `.category-tag--*` utility classes defined in globals.css; color-mix fallbacks preserve readability |

---

## 3. Technical Decisions

### 3.1 Static Site Generation over SSR

Product detail pages use `generateStaticParams()` returning all 19 `{ slug }` objects. Next.js pre-renders each page at build time. Benefits:
- Zero-latency navigation between product pages
- No per-request database/lookup overhead
- SEO-friendly static HTML
- Predictable performance on edge deployment

Trade-off: Adding a new product requires a rebuild. Acceptable given low update cadence.

### 3.2 Client-Side Filtering for Listing

The `/products` listing is a `'use client'` page because filtering must be interactive. All 19 products load client-side as a single dataset — no API round-trip needed. `useMemo` derives filtered results reactively from search string + category select.

### 3.3 Dynamic Metadata per Product

Each product detail page has unique `<title>` and `<meta description>` generated via `async generateMetadata`. The `params` prop is typed as `Promise<{slug: string}>` per Next.js 15 conventions.

### 3.4 Null-Safe Rendering

Every optional field uses the Elvis-style `value ?? <pending-label>` pattern. No undefined or null values reach JSX. Spec rows that are entirely absent (e.g. no chemical name) hide their section block rather than rendering an empty row.

### 3.5 Footer Link Generarion

Footer products column uses spread syntax to map all 19 slugs into link objects at module level. This keeps the footer DRY — adding/removing a product from `products.ts` automatically updates both the listing and the footer.

---

## 4. Design System Integration

### Category Tag Colors

Each product category has a dedicated CSS class mapped via `color-mix()` to the design token palette:

| Key | Class | Color Token |
|-----|-------|-------------|
| `anthelmintics` | `.category-tag--anthelmintic` | teal accent |
| `antiprotozoals` | `.category-tag--antiprotozoal` | blue tone |
| `ectoparasiticides` | `.category-tag--ectoparasiticide` | green tone |
| `antibiotics` | `.category-tag--antibiotic` | amber/warm tone |
| `other` | `.category-tag--other` | slate/neutral |

Classes are defined in [globals.css](src/styles/globals.css) using `color-mix(in srgb, var(--color-accent-teal), transparent 50%)` patterns to inherit from theme tokens.

### Glass Layer Consistency

Detail page quick-view card uses `.glass-3` equivalent (dark primary background `bg-primary-dark`) consistent with other CTA cards on the site. Listing cards use white bg with subtle border + shadow stack matching the design system.

### Typography

- Product names: `font-display` (Space Grotesk) at `text-xl` bold on detail, `text-sm` semibold on cards
- CAS numbers: `font-mono` (JetBrains Mono) for machine-readable data
- Specifications table: body font for labels, mono for values

---

## 5. Known Limitations & Open Items

| Item | Severity | Dependency | Note |
|------|----------|------------|------|
| TDS download unavailable | Medium | T3 | Button rendered disabled with message; activates when PDF assets arrive |
| Product images missing | Low | M2 | SVG placeholder used; actual photos replace placeholder when provided |
| Nitroxynil wrong image bug | Low | M2 + QA | Documented in notes; no incorrect asset injected |
| Form enquiry CTA route placeholder | Low | C5 | Contact form link uses `?productSlug=%slug%` template; becomes functional when C5 routing is confirmed |
| Enrofloxacin/Diiodosalicylic Acid flags | Informational | None | ⚠ indicators remain until QA reviews and resolves classification dispute |
| Category flag precision | Informational | None | Flags show where observed category differs from pharmacological expectation; does not assert which is correct |

---

## 6. Build Verification

```
✓ Compiled successfully in 1489ms
Generating static pages (24/24)
  ✓ /products                              (static)
  ├ ● /products/halquinol                  (static)
  ├ ● /products/enrofloxacin               (static)
  ├ ● /products/niclosamide-piperazine-salt (static)
  └   [+16 more product routes]            (all static)
```

All 19 slug variants statically generated. Zero TypeScript errors. Zero lint warnings.

---

## 7. Content Policy Compliance Checklist

- [x] No molecular formulas invented — all preserved verbatim from legacy
- [x] No CAS numbers invented — all observed from legacy documents
- [x] No specifications fabricated — null states explicitly marked as pending
- [x] No `[CONTENT_PENDING_APPROVAL]` strings exposed in UI — replaced with context-appropriate placeholders ("Pending approval", "Not listed")
- [x] Flagged categories displayed neutrally with ⚠ indicator, no assertion of correctness
- [x] Typos in legacy data (A5) preserved, not corrected
- [x] Incorrect legacy image reference (A6) noted but not propagated
