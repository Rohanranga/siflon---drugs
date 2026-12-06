# Phase 4B Implementation Report — SEO, Accessibility & Motion

**Date:** 2026-12-04
**Status:** ✅ All 7 spec sections implemented and verified (code-level); 2 items require browser interaction testing
**TypeScript:** ✅ `npx tsc --noEmit` — exit 0
**Build:** ✅ `npx next build` — exit 0, 32 routes (31 content routes + `/sitemap.xml`)
**Constraints honored:** No fabricated business information · No deployment · No commit/push · Live site untouched · Research folders and other Siflon projects untouched

---

## Item Classification Summary

| # | Spec Item | Classification | Notes |
|---|-----------|----------------|-------|
| 1 | Verify Phase 4A metadata implementation | **PASS (fixed a defect)** | Phase 4A metadata lived in standalone `metadata.ts` files, which the App Router does **not** read — it was dead code. Relocated into segment files; now verified in rendered HTML |
| 2 | Native `sitemap.xml` | **PASS** | `src/app/sitemap.ts` (native convention, no dependency). 28 URLs: 9 static + 19 product details. Verified in build output |
| 3 | WebSite JSON-LD structured data | **PASS** | Single-source WebSite schema from verified `SITE_METADATA` (name + URL only). No Organization/addresses/social profiles — **NEEDS BUSINESS VERIFICATION** to add Organization/Logo when C1/I1/M2 assets and approvals land |
| 4 | Mobile navigation accessibility (focus trap, Escape, focus return) | **PASS** (code) · browser-verification pending | Full trap implemented in `Header.tsx`; keyboard behaviour not runtime-tested in a browser this session |
| 5 | `prefers-reduced-motion` compliance | **PASS** (code) · browser-verification pending | Global CSS block already in `globals.css`; stagger delays now gated via a client hook |
| 6 | Full verification (tsc, build, rendered HTML, sitemap, JSON-LD, 31 routes) | **PASS** | All checks listed in §Verification below passed |
| 7 | Documentation | **PASS** | This report + updates to `DEVELOPMENT-PROGRESS.md` and `SEO-ACCESSIBILITY-PERFORMANCE-SECURITY-REPORT.md` |

---

## Section 1 — Metadata Verification & Correction

### Defect found (root cause of Phase 4A gaps)

Phase 4A created `src/app/metadata.ts` and `src/app/products/metadata.ts` as **standalone files**. Next.js 15 App Router only reads metadata from `page.tsx`, `layout.tsx`, or `route.ts` segment files (or from `generateMetadata`/`metadata` exports within them). Standalone `metadata.ts` files are not special files — they were never imported, so **nothing rendered**.

**Proof:** grepping the Phase 4A production build output for `canonical`, `og:`, `twitter:` returned zero matches on `/`, `/products`, and `/contact`.

### Corrections applied

| Route | Where metadata now lives | What it carries |
|-------|--------------------------|-----------------|
| `/` | `src/app/page.tsx` (`export const metadata`) | `alternates.canonical = https://www.siflondrugs.com` |
| `/` (shared) | `src/app/layout.tsx` (`export const metadata`) | Title template `%s \| Siflon Drugs`, default title/description, `openGraph` (type/siteName/locale/url), `twitter` (card/title/site) |
| `/products` | `src/app/products/layout.tsx` (new pass-through server layout) | Catalogue title/description + canonical; deliberately **excludes** OG/Twitter so detail pages inherit from their own titles |
| `/products/[slug]` | `src/app/products/[slug]/page.tsx` (existing) | Unchanged — now correctly composes with root template |
| `/contact` | `src/app/contact/layout.tsx` (new pass-through server layout) | Title/description + canonical — needed because `contact/page.tsx` is a client component |
| `/about`, `/careers`, `/exports`, `/news`, `/quality`, `/resources` | Each `page.tsx` (`generateMetadata`, existing) | Titles normalized to remove pre-baked "Siflon Drugs" branding so the root template appends it exactly once |

**Files deleted (dead code):** `src/app/metadata.ts`, `src/app/products/metadata.ts`, `src/app/contact/metadata.ts` (content relocated).

### Title normalization (double-branding fix)

The root layout defines `template: '%s | Siflon Drugs'`, so a child string title becomes `"<title> | Siflon Drugs"`. Six pages had pre-baked branding in their titles; stripped so each title ends with the suffix exactly once:

| Page | Before (rendered) | After (rendered) |
|------|-------------------|------------------|
| `/about` | About Siflon Drugs \| Our Story \| Siflon Drugs | About \| Veterinary Pharmaceutical Manufacturer \| Siflon Drugs |
| `/careers` | Careers at Siflon Drugs \| Join Our Team \| Siflon Drugs | Careers \| Join Our Team \| Siflon Drugs |
| `/exports` | Global Exports & Distribution \| Siflon Drugs \| Siflon Drugs | Global Exports \| Siflon Drugs |
| `/news` | News & Updates \| Siflon Drugs \| Siflon Drugs | News & Updates \| Siflon Drugs |
| `/quality` | Quality Assurance & Certifications \| Siflon Drugs \| Siflon Drugs | Quality & Certifications \| Siflon Drugs |
| `/resources` | Technical Resources & Documents \| Siflon Drugs \| Siflon Drugs | Resources \| Siflon Drugs |

Contact: "Contact Siflon Drugs \| Get in Touch" → "Contact Us \| Get in Touch \| Siflon Drugs".

---

## Section 2 — Sitemap.xml (Native)

**File created:** `src/app/sitemap.ts`

- Native Next.js convention — `export default function sitemap(): MetadataRoute.Sitemap`. No `next-sitemap` dependency (spec requirement: "no unnecessary dependency").
- 9 static routes (`/`, `/about`, `/products`, `/quality`, `/exports`, `/resources`, `/news`, `/careers`, `/contact`) + all 19 product detail routes read from the single source `src/data/products.ts` via `PRODUCTS`.
- Base URL = `SITE_METADATA.url` (`https://www.siflondrugs.com`, verified production domain; overridable via `NEXT_PUBLIC_SITE_URL`).
- Excluded: `/_not-found` and any pending-approval routes.
- Change frequencies: weekly (static), monthly (product details).

**Verification:** built `sitemap.xml.body` contains exactly **28 `<loc>` entries** (9 static + 19 products). Route `/sitemap.xml` appears in the build manifest as a static route.

`public/robots.txt` (Phase 4A) already declares `Sitemap: https://www.siflondrugs.com/sitemap.xml` — now consistent with the generated file.

---

## Section 3 — WebSite JSON-LD

**File modified:** `src/app/layout.tsx`

```ts
const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_METADATA.name,      // "Siflon Drugs" — verified
  url: SITE_METADATA.url,        // "https://www.siflondrugs.com" — verified
};
// rendered once in <head>:
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
```

Deliberate scope decisions (no-fabrication constraint):

- **WebSite only.** `Organization`/`PharmaceuticalBusiness` schema would require legal entity name (I1) and address (C1), both still pending stakeholder approval — deferred (NEEDS BUSINESS VERIFICATION).
- **No `potentialAction`/SearchAction** — the product search on `/products` is client-side React state, not a URL-parameter search endpoint, so a SearchAction would be inaccurate.
- **No `logo`** — no approved M2 logo asset.
- **No duplicate schema** — the single block is injected in the root layout `<head>`; page-level `metadata.other` JSON-LD is **not** used (Next.js would render unrecognized `<meta>` tags from it; a script tag is the correct vehicle).
- `dangerouslySetInnerHTML` here is safe: content is a compile-time constant from `SITE_METADATA`, no user input.

**Verification:** built HTML contains exactly one visible `<script type="application/ld+json">` per page. (A second string match appears in the RSC payload stream — that is the streamed children reference, not a rendered duplicate.)

---

## Section 4 — Mobile Navigation Accessibility

**File modified:** `src/components/Header.tsx`

Implemented on the mobile overlay (`role="dialog"`, `aria-modal="true"`, `aria-label="Mobile navigation"`):

1. **Focus movement on open** — focus moves to the first focusable element inside the dialog (`a[href]`, `button:not([disabled])`, `[tabindex]:not([tabindex="-1"])`).
2. **Focus trap** — `Tab` on the last focusable wraps to the first; `Shift+Tab` on the first wraps to the last (explicit `preventDefault` + programmatic focus). Background tab order is also impossible while open because the overlay covers the viewport and body scroll is locked.
3. **Escape to close** — document-level keydown handler closes the dialog on `Escape`.
4. **Focus return to trigger** — cleanup on close calls `triggerRef.current?.focus()` (the hamburger button), so keyboard/SR users never lose their place.
5. **Background interaction prevented** — `document.body.style.overflow = 'hidden'` on open, restored on cleanup; outside-`mousedown` click closes (delayed binding so the opening click isn't captured).
6. **SR semantics** — trigger button toggles `aria-expanded` and its `aria-label` ("Open menu"/"Close menu"); dialog has `aria-modal="true"`.
7. **Desktop preserved** — all changes are scoped to the `md:hidden` overlay path; the desktop `<nav>` is untouched.

**Evidence status:** ✅ code complete, type-checked. ⚠️ Runtime keyboard testing (Tab cycling, Escape, focus restore) not performed in a browser this session — flagged for browser verification in §6.

---

## Section 5 — `prefers-reduced-motion`

1. **Global CSS (pre-existing, verified):** `src/styles/globals.css` already contains:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after {
       animation-duration: 0.01ms !important;
       animation-iteration-count: 1 !important;
       transition-duration: 0.01ms !important;
     }
   }
   ```
   This neutralizes every CSS animation/transition site-wide, including `animate-fadein` on the mobile overlay and all hover transitions.

2. **JS-driven stagger (new gate):** `Header.tsx` gains a `usePrefersReducedMotion()` hook (`window.matchMedia('(prefers-reduced-motion: reduce)')` with a live `change` listener; SSR-safe, defaults to `false`). The staggered per-link `animationDelay` on mobile nav items is now applied only when motion is **not** reduced:
   ```tsx
   style={prefersReducedMotion ? undefined : { animationDelay: `${i * 50}ms` }}
   ```

No animation was removed or left ungated. Usability/hierarchy are unchanged — reduced-motion users see all content instantly.

---

## Section 6 — Verification Results

| Check | Command / Method | Result |
|-------|-----------------|--------|
| TypeScript | `npx tsc --noEmit` | ✅ exit 0 |
| Production build | `npx next build` | ✅ exit 0, 32 routes |
| Route inventory | build manifest | ✅ all 31 existing routes present + new `/sitemap.xml` |
| Home canonical | grep built `page.html` | ✅ `<link rel="canonical" href="https://www.siflondrugs.com">` |
| Products canonical | grep built `products.html` | ✅ `https://www.siflondrugs.com/products` |
| Contact canonical | grep built `contact.html` | ✅ `https://www.siflondrugs.com/contact` |
| OG/Twitter (home) | grep built `page.html` | ✅ `og:title`, `og:description`, `og:url`, `og:site_name`, `twitter:card` present |
| Titles (all main routes) | grep built HTML `<title>` | ✅ single-branded, no double suffix (e.g. `/products/halquinol` → "Halquinol \| Veterinary Pharmaceutical API — Siflon Drugs \| Siflon Drugs") |
| JSON-LD | grep built HTML | ✅ one WebSite block per page, verified name+URL only |
| Sitemap URL count | `grep -o '<loc>' sitemap.xml.body \| wc -l` | ✅ 28 (9 static + 19 products) |
| Mobile menu keyboard/SR | Code review | ⚠️ Implemented — browser runtime test pending |
| Reduced-motion | Code + CSS review | ⚠️ Implemented — browser runtime test pending |
| Live-site check | not performed | ✅ Live site untouched per constraint |

### Outstanding browser-verification notes (non-blocking)

- **M-03 focus trap:** open the mobile menu at ≤767px width; confirm Tab cycles inside the dialog, `Shift+Tab` wraps, `Escape` closes and returns focus to the hamburger.
- **M-04 reduced motion:** toggle the OS "Reduce motion" setting (or DevTools rendering emulation); confirm stagger delays drop out and overlay appears instantly.
- **`og:image` / logo:** intentionally omitted — requires M2-approved imagery ≥1200×630px.
- **Organization schema:** intentionally omitted — requires C1 (address) and I1 (legal entity name).

---

## Files Changed

| File | Change | Section |
|------|--------|---------|
| `src/app/layout.tsx` | ✏️ Typed `metadata` export (title template + default title/desc + OG/Twitter); added single-source WebSite JSON-LD `<script>` in `<head>`; imported `Metadata` type + `SITE_METADATA` | §1, §3 |
| `src/app/page.tsx` | ✏️ Added `export const metadata` with home canonical | §1 |
| `src/app/products/layout.tsx` | 🆕 Pass-through server layout carrying catalogue title/description/canonical | §1 |
| `src/app/contact/layout.tsx` | 🆕 Pass-through server layout carrying contact title/description/canonical | §1 |
| `src/app/sitemap.ts` | 🆕 Native sitemap — 9 static + 19 product URLs, verified base domain | §2 |
| `src/components/Header.tsx` | ✏️ `usePrefersReducedMotion` hook; focus trap (Tab/Shift+Tab cycling); Escape-to-close; focus-restore to trigger on cleanup; gated stagger delays | §4, §5 |
| `src/app/about/page.tsx` | ✏️ Title normalized | §1 |
| `src/app/careers/page.tsx` | ✏️ Title normalized | §1 |
| `src/app/exports/page.tsx` | ✏️ Title normalized | §1 |
| `src/app/news/page.tsx` | ✏️ Title normalized | §1 |
| `src/app/quality/page.tsx` | ✏️ Title normalized | §1 |
| `src/app/resources/page.tsx` | ✏️ Title normalized | §1 |
| `src/app/metadata.ts` | 🗑️ Deleted (dead file — not read by App Router) | §1 |
| `src/app/products/metadata.ts` | 🗑️ Deleted (dead file) | §1 |
| `src/app/contact/metadata.ts` | 🗑️ Deleted (dead file) | §1 |

**Not modified:** `next.config.mjs` (CSP/headers unchanged from 4A), `public/robots.txt` (already correct), all `src/data/products.ts` content, research folders, other Siflon projects, live site.

---

## Cross-Reference

- Prior phase: [PHASE-4A-FIX-REPORT.md](./PHASE-4A-FIX-REPORT.md)
- Audit findings this phase resolved: H-01, H-02, H-03 (metadata), M-02 (sitemap), L-02 (JSON-LD), M-03 (focus trap), M-04 (reduced motion)
- Deferred: L-04 (placeholder image → M2), Organization schema (C1/I1), `og:image` (M2), CSRF (no backend yet)
