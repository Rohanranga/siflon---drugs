# Development Progress Tracker — Siflon Drugs Website

**Last Updated:** 2026-12-05 (Phase 8 — **Source Correction & Reconciliation Audit completed**: `exisiting website\www.siflondrugs.com\www.siflondrugs.com\` identified as the **primary authoritative Siflon Drugs source** (superseding Phase 7's Siflon-Pharma crawl root, which was the wrong authority); full findings in [DRUGS-SOURCE-CORRECTION-AUDIT.md](./DRUGS-SOURCE-CORRECTION-AUDIT.md); Phase 7 report reconciled via additive §11 note; audit is record-only — **no content corrections started**; deployment readiness still **not** declared)
**Branch:** main  
**Build Status:** ✅ Clean (`npx tsc --noEmit` exit 0; `next build` exit 0 — 13 build rows: all content routes `ƒ` force-dynamic for the per-request CSP nonce, 19 product slugs served on demand, `○ /sitemap.xml` + `○ /icon.svg` static)  
**Readiness (expected):** 3 Business content pending (C1, C2/C5, C5 form routing) — deployment readiness **not** declared

---

## Phase 1: Core Website — Implementation Status

| # | Task | Status | Notes |
|---|------|--------|-------|
| 1 | Align `tailwind.config.js` colors/fonts with DESIGN-SYSTEM.md | ✅ Done | Previous session |
| 2 | Create shared Header component | ✅ Done | Sticky, mobile overlay, ARIA, keyboard nav |
| 3 | Create shared Footer component | ✅ Done | 6-col grid, legal bar, constants-driven |
| 4 | Update root layout.tsx (fonts, skip-link, shell) | ✅ Done | Space Grotesk + JetBrains Mono + Inter |
| 5 | Restore globals.css utilities | ✅ Done | Glass layers, focus-visible, scrollbar, category tags |
| 6 | Build verification | ✅ Done | All routes compile clean |
| 7 | Implement complete homepage (9 sections) | ✅ Done | Hero, Mission Band, Vertical Integration, Manufacturing Spotlight, Featured Products, Global Footprint, CTA Band, Footer |

---

## Phase 2: Page Implementation — Pending

### Section-level status

| Page | Route | Status | Blockers |
|------|-------|--------|----------|
| Home | `/` | ✅ Complete | None |
| About | `/about` | 🟡 Partial | Missing leadership data (I5), founding story details |
| Products | `/products` | ✅ Complete | Client-side search + category filter, 4/2/1 responsive grid |
| Quality | `/quality` | 🔴 Blocked | ISO cert details pending Q1, WHO-GMP details pending Q2 |
| Exports | `/exports` | 🔴 Blocked | Country list pending I3/I4 confirmation |
| Contact | `/contact` | 🟡 Partial | Honeypot/form routing pending C5 approval |
| Careers | `/careers` | 🟡 Skeleton | Security rebuild; no legacy content; T10 news items empty |
| Legal (Privacy) | `/legal/privacy` | ⚪ Not started | Draft TBD |
| Legal (Terms) | `/legal/terms` | ⚪ Not started | Draft TBD |
| Legal (Disclaimer) | `/legal/disclaimer` | ⚪ Not started | Draft TBD |

---

## Content Dependency Map

| Code | Type | Description | Impact |
|------|------|-------------|--------|
| **C1** | Address | Corporate address for footer/contact | Medium — short text item |
| **C2** | Technical PV email | Separate email routing for pharmacovigilance | Low |
| **C5** | Form routing | Destination emails for enquiry form fields | Medium — required before contact page is live |
| **H1** | Job openings | HR-provided vacancy list | High — careers page depends on this |
| **H4** | Approval process | How job applications are reviewed | Low |
| **I1** | Legal entity name | Company legal name for footer/legal bar | Medium |
| **I3** | Export country count | Confirmed number of export destinations | High — homepage stat + exports page |
| **I4** | Export countries list | Specific country names by region | High — exports page |
| **I5** | Leadership team | Names/titles of executives | Medium — about page |
| **I6** | Subsidiary count | Number of subsidiaries | Low |
| **M1** | Team photos | Staff photography for about page | Medium |
| **M2** | Facility photos | Interior/exterior facility images | High — homepage featured images |
| **P1–P7** | Product data | Specifications, doses, presentations, tags for all 19 products | High — blocks products page fully |
| **Q1** | ISO certification | Certification numbers for ISO 9001/14001/45001 | Medium — quality page |
| **Q2** | WHO-GMP detail | Certification reference/authority | Medium — quality page |
| **Q3–Q4** | CEP certificates | Certificate IDs for European authorities | Low |
| **T10** | Blog/news articles | Published article metadata (title, date, excerpt) | Medium — optional latest-news section |

---

## Key Decisions Since Last Session

1. **Latest News section omitted from homepage** — T10 is empty (no articles approved); conditionally rendered as absent rather than showing a placeholder heading.
2. **Global footprint uses simplified SVG world map** — no leaflet/Google Maps dependency to keep the bundle small and avoid API key management.
3. **Featured Products shows 4 flagship products** hardcoded in page.tsx until P1–P7 data arrives; uses constant-driven slug/name/category.
4. **Capacity stats sourced from FACILITY_INFO.capacity** in constants — current: 350 MT/yr, planned: 1000 MT/yr (verified against legacy site).
5. **ISO badge row uses dynamic CERTIFICATIONS.iso entries** from constants for color-coded status dots.
6. **Products.js moved to src/data/products.ts** — single centralised source drives both listing and all 19 detail pages; legacy data preserved verbatim including known typos (A5). *(Phase 8 audit cross-ref: 7 source-malformed formulas in `products.ts` were in fact normalized to Unicode subscript notation — logged as conflict-register item F-1 in [DRUGS-SOURCE-CORRECTION-AUDIT.md](./DRUGS-SOURCE-CORRECTION-AUDIT.md) §8; policy vs. deviation awaits owner decision.)*
7. **Constants re-export pattern** — `src/lib/constants.ts` now re-exports PRODUCTS/PRODUCT_CATEGORIES from `@/data/products` so existing imports remain valid.
8. **Product detail uses SSG via generateStaticParams** — all 19 slugs pre-generated at build time for zero-latency nav. *Revised (Phase 5):* `generateStaticParams` was removed so the per-request CSP nonce (Phase 4A) can be stamped onto inline flight scripts — the segment is now `force-dynamic` (documented in-code in `products/[slug]/page.tsx`); unknown slugs still `notFound()`, and `sitemap.ts` generates product URLs directly from `PRODUCTS`.
9. **Category flags surfaced non-intrusively** — ⚠ icon shown on cards for Enrofloxacin and Diiodosalicylic Acid where observed category differs from pharmacological class.
10. **Nitroxynil image bug noted in product notes** — preserves legacy observation without injecting incorrect asset.

---

## File Inventory (Current State)

```
src/
├── app/
│   ├── layout.tsx          # Root layout: fonts, skip-link, header/footer shell
│   ├── page.tsx            # Homepage: 8 visible sections (news omitted per T10)
│   ├── about/page.tsx      # About page (partial)
│   ├── careers/page.tsx    # Careers (security-rebuilt skeleton)
│   ├── contact/page.tsx    # Contact (partial)
│   ├── exports/page.tsx    # Exports (placeholder)
│   ├── products/page.tsx   # Products listing — client-side search + filter
│   ├── products/[slug]/    # Product detail pages — on-demand (force-dynamic, CSP nonce), 19 slugs
│   └── quality/page.tsx    # Quality (skeleton)
├── components/
│   ├── Header.tsx          # Sticky header + mobile overlay
│   └── Footer.tsx          # 6-col footer with legal bar + 19 product links
├── data/
│   └── products.ts         # Centralised product source — 19 products, all legacy-extracted fields
├── lib/
│   └── constants.ts        # All stakeholder-approved/placeholder data
└── styles/
    └── globals.css         # Design tokens + glass utilities + category tags
```

---

## Remaining Work Prioritisation

**P0 (blocking):** C5 — get form routing addresses so contact page can be functional  
**P1 (high value):** M2 — facility/team photos to fill homepage hero and integration sections  
**P2 (completeness):** P1–P7 — full product specifications unlock the products catalogue page

---

## Phase 7: Original Website Data Extraction, Content Migration & Refinement

**Started:** 2026-12-05  
**Source Inventory:** [PHASE-7-SOURCE-INVENTORY.md](./PHASE-7-SOURCE-INVENTORY.md)  
**Migration Report:** [PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md](./PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md) (PHASE 10 deliverable — all 10 mandated sections; technical verification separates completed tsc/build/grep checks from the REA browser-screenshot portion, which is now **completed and recorded in §10** against the user-restarted production server on port 3302 — routes/search/contact-C5/metadata PASS; mobile-nav open-state and contact `notConnected` NOT VERIFIED at runtime, source-verified only; console FAIL root-caused to the running server serving an older `.next` build than the fresh one on disk)  
**Crawl root (READ-ONLY):** `exisiting website/siflonpharma.com/siflonpharma.com/` (≈296 files, ≈39 MB; entity = **Siflon Drugs & Pharmaceuticals Pvt. Ltd.** formulations, distinct from the Siflon Drugs API redesign target)
> **Corrected source identification (Phase 8 audit):** the primary authoritative Siflon Drugs source is a *different* crawl: `exisiting website\www.siflondrugs.com\www.siflondrugs.com\` (Website-Downloader crawl saved 2026-12-05T09:54Z; 20 HTML files, 12 full API spec pages, 44 images). Phase 7's Siflon-Pharma crawl was the wrong authority for Drugs content and is treated as candidate/conflict material only. An earlier crawl of the *same* Drugs site (Lineage B, `docs/research/probe/raw/`, 2026-11-27, 19-product state) is the source of the 7 catalogue slugs absent from the 12-page crawl — genuine Drugs legacy state, not Pharma. See [DRUGS-SOURCE-CORRECTION-AUDIT.md](./DRUGS-SOURCE-CORRECTION-AUDIT.md) and the additive note in [PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md](./PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md) §11.

### Step A–C Status

| Step | Status | Notes |
|------|--------|-------|
| A — recursive source inventory | ✅ Complete | Categorized listing (Siflon HTML/images/PDFs vs vendor `_external`, CSS/JS — vendor excluded from migration) |
| B — prioritized small-batch inspection | ✅ Complete | 10 HTML files (prior context), 34 `img/` files + products/ via header metadata (`docs/scripts/phase7_imgmeta.py`, `python -I`), 6 PDFs text-sampled (`docs/scripts/phase7_pdfmeta.py`, `python -I`); visual content of all rasters unverified per project rule |
| C — source inventory document | ✅ Complete | `PHASE-7-SOURCE-INVENTORY.md` written with exact paths, sizes, entity flags, conflict register (Siflon-Pharma contact block → C1 candidate; ALEAP/Pragna Nagar factory address from `Poultry.pdf`; leaked Google Maps API key in `_external/` — permanently excluded) |
| D — incremental migration | ✅ Complete | Batches 1–6 all ✅ (About, Quality, Careers, Contact/C1, Resources, Product catalogue) |
| E — final verification & report | ✅ Complete | `npx tsc` exit 0 + `pnpm build` exit 0 (13 build rows, fresh `.next` on disk); no fake `.pdf` links / no leaked material / entity-separation greps verified; PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md written (PHASE 10) with REA results recorded in §10. REA browser-screenshot verification **completed** against the user-restarted production server on port 3302: 10 routes all HTTP 200 with full SSR DOM (PASS); 5 viewports 1440/1280/768/390/360 CAPTURED (unstyled — see caveat); product search PASS (DOM-verified @1280×800: "enro" → live counter "Showing 1 of 19 products"); contact C5 idle state PASS (DOM-verified @1280×800); CSP nonce PASS (wire-verified); metadata/canonical/JSON-LD PASS. **Not verified at runtime** (recorded honestly, source-verified only): mobile-nav open-state (REA tool's post-click analysis layer timed out twice at 390×844; post-click screenshots byte-identical to pre-click; hamburger confirmed in served SSR HTML + home JS chunks all 200) and contact `notConnected` state (the running server serves an **older `.next` build** than the fresh one on disk — served CSS `3b52824e31f679cd.css` → HTTP 400 `text/html`, on-disk build ships `c75efc4607509811.css`; the contact JS chunk also 400s → the form state machine is inert at runtime on this server). Console errors FAIL — root-caused to that serving/build mismatch (CSS strict-MIME refusal on every route; contact-chunk MIME refusal on `/contact`), not a Phase-7 source defect. A user TaskStop+restart against the fresh on-disk build would serve the styled site and allow a re-capture to close the two NOT-VERIFIED items; no deployment readiness declared |

### Migration Decisions (Step D checklist)

| Batch | Decision | Status |
|-------|----------|--------|
| 1. About | Migrated 1996 group history / founder / vertical integration / quality motto **with source attribution + verification flag**; Siflon-Pharma formulation capacities excluded | ✅ tsc clean |
| 2. Quality | Migrated three pillars (Customer Focus / Leadership / Process Approach) as narrative; cert numbers stay pending Q1/Q2 | ✅ tsc clean |
| 3. Careers | Migrated "Life at Siflon" culture narrative from crawled copy with ⚑ attribution footnote; H1 vacancies kept empty; empty state now cites CV + cover-letter application note and flags `career@siflonpharma.com` as ⚑ unverified Siflon-Pharma-domain address | ✅ tsc clean |
| 4. Contact / C1 | Siflon-Pharma contact block recorded as C1 **candidate only**; ⚑ flags added at every display point (contact card note, map placeholder, `Footer.tsx`, legacy `layout.tsx` footer, `FACILITY_INFO.addresses.corporate` comment); form keeps honest `notConnected` C5 state; leaked Maps key excluded | ✅ tsc clean |
| 5. Resources | PDFs not migrated (formulation documents); Resources keeps clear empty state; no fake PDF links anywhere in `src` or `public` (grep-verified); decision comment added above `RESOURCES` | ✅ tsc clean |
| 6. Product catalogue | Crawl contains **no API/CAS technical data** for the 19 slugs (only ~70 formulation brands) → documented in `src/data/products.ts` header + `PHASE-7-SOURCE-INVENTORY.md` §2.2; no values invented; legacy typos noted, never silently corrected; architecture/routes unchanged | ✅ tsc clean |

### Guardrails in force

- Original source folder READ-ONLY; no deploy/commit/push; production server **running on port 3302** (user-restarted; serves an **older `.next` build** than the fresh one on disk — served CSS `3b52824e31f679cd.css` 400s while the on-disk build ships `c75efc4607509811.css`; a restart against the fresh build would require TaskStop first, user action only). REA browser verification completed against it and recorded in [PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md](./PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md) §10; no unverified claims made — the two runtime items (mobile-nav open-state, contact `notConnected`) are recorded as NOT VERIFIED, source-verified only.
- Siflon Drugs kept separate from Siflon Pharma/Group; no fabricated business data; CSP nonce never weakened.
- Open items carried: I3/I4, Q1/Q2, P1/P3, H4, P5-07, C1/C2/C5, H1. Deployment readiness **not declared**.

---

## Phase 4: SEO, Accessibility, Performance & Security Audit

**Date Completed:** 2026-12-04  
**Full Report:** [SEO-ACCESSIBILITY-PERFORMANCE-SECURITY-REPORT.md](./SEO-ACCESSIBILITY-PERFORMANCE-SECURITY-REPORT.md)  
**Phase 4A Fix Report:** [PHASE-4A-FIX-REPORT.md](./PHASE-4A-FIX-REPORT.md)  
**Phase 4B Implementation Report:** [PHASE-4B-IMPLEMENTATION-REPORT.md](./PHASE-4B-IMPLEMENTATION-REPORT.md)  
**Build Verification:** ✅ TypeScript clean · ✅ Production build 32 routes *(corrected in Phase 5: "32" counts served URLs incl. the 19 product slugs; the build table shows 13 rows with all content routes force-dynamic for the CSP nonce — see header)*

### Phase 4a Fixes Applied (Pre-public Test)

| # | Fix | Status | Evidence |
|---|-----|--------|----------|
| 1 | Remove `[CONTENT_PENDING_APPROVAL]` visible text on homepage | ✅ Complete | ✅ OBSERVED |
| 2 | Verify homepage heading hierarchy (single H1) | ✅ Complete | ✅ OBSERVED — was already correct |
| 3 | Add canonical metadata + OG/Twitter to `/` and `/products` | ✅ Complete | ⚠️ Phase 4B: original files were dead code — relocated & now verified in rendered HTML |
| 4 | Fix dead legal links in Footer + Contact | ✅ Complete | ✅ OBSERVED |
| 5 | Add Open Graph & Twitter Card metadata | ✅ Complete | ⚠️ Phase 4B: relocated into segment files — verified on home |
| 6 | Implement CSP + Referrer-Policy + Permissions-Policy | ✅ Complete | ⚠️ FLAGGED — needs deployment test |
| 7 | Handle careers/news routes professionally | ✅ Complete | ✅ PASS — no dynamic slugs exist |

### Supporting Improvements
- Removed redundant Google Fonts preconnect tags from layout.tsx (L-01)
- Created `public/robots.txt` with basic allow rules and sitemap reference

### Phase 4B Applied (2026-12-04)

| # | Item | Status | Files |
|---|------|--------|-------|
| 1 | Verify Phase 4A metadata | ✅ Fixed + PASS | Dead `metadata.ts` files deleted; metadata relocated to `src/app/layout.tsx`, `src/app/page.tsx`, new `src/app/products/layout.tsx`, `src/app/contact/layout.tsx`; 6 page titles normalized |
| 2 | Sitemap.xml (native, no dependency) | ✅ PASS | `src/app/sitemap.ts` — 28 URLs (9 static + 19 products) |
| 3 | WebSite JSON-LD | ✅ PASS | Single-source block in root layout `<head>`; Organization/Logo deferred (C1/I1/M2) |
| 4 | Mobile nav focus trap / Escape / focus return | ✅ PASS (code) | `src/components/Header.tsx` — browser runtime test pending |
| 5 | `prefers-reduced-motion` | ✅ PASS (code) | `globals.css` global block + JS hook gate in `Header.tsx` |

Still deferred to 4c / post-launch: L-04 placeholder image (M2), `og:image` (M2), Organization schema (C1/I1), CSRF (no backend yet).

### Remaining (Phases 4b / 4c)

See [PHASE-4A-FIX-REPORT.md](./PHASE-4A-FIX-REPORT.md#out-of-scope-for-phase-4a) for deferred items. Resolved in Phase 4B: M-02 (sitemap), L-02 (JSON-LD), M-03 (focus trap), M-04 (reduced-motion). Still outstanding:
- **L-04:** Placeholder image format (blocked on M2 asset)
- **Organization schema:** blocked on C1/I1
- **`og:image`:** blocked on M2 (needs ≥1200×630px image)

### Summary

| Area | Rating | Key Findings |
|------|--------|-------------|
| **SEO** | 🟡 Needs Work | Homepage + `/products` missing metadata; no robots.txt/sitemap; zero OG/Twitter cards |
| **Accessibility** | 🟢 Good | Skip-link, ARIA landmarks, focus-visible, semantic headings, reduced-motion all present |
| **Performance** | 🟢 Good | Minimal client components, next/font optimized, no heavy third-party deps |
| **Security** | 🟡 Needs Work | Strong headers present but CSP/Referrer-Policy/Permissions-Policy missing |

### Findings Register

| ID | Severity | Category | Finding | Recommendation |
|----|----------|----------|---------|---------------|
| H-01 | 🔴 HIGH | SEO | Homepage missing `generateMetadata()` | Add title, description, canonical |
| H-02 | 🔴 HIGH | SEO | `/products` missing `generateMetadata()` | Add catalogue-specific title/description |
| H-03 | 🔴 HIGH | SEO | Zero OG/Twitter Card metadata across all 31 routes | Add shared helper or per-page additionalMeta |
| H-04 | 🔴 HIGH | Content Policy | `[CONTENT_PENDING_APPROVAL]` visible on homepage (lines 253-254, 361) | Replace with neutral pending language before launch |
| H-05 | 🔴 HIGH | Accessibility | Homepage lacks `<h1>` heading (starts at `<h2>`) | Restructure DOM so hero H1 precedes mission band H2 |
| H-06 | 🔴 HIGH | Accessibility | Dead links to non-existent `/legal/*` pages (×3) and careers/news slug routes | Create stub pages or remove dead links |
| H-07 | 🔴 HIGH | Security | No Content-Security-Policy header | Add restrictive CSP for static pharma site |
| M-01 | 🟡 MED | SEO | No `robots.txt` in `public/` | Create standard robots.txt |
| M-02 | 🟡 MED | SEO | No `sitemap.xml` generated | Add `next-sitemap` or manual sitemap |
| M-03 | 🟡 MED | Accessibility | Mobile menu lacks explicit focus trap | Implement focus containment in dialog |
| M-04 | 🟡 MED | Accessibility | Staggered nav animation not gated by `prefers-reduced-motion` | Wrap animationDelay in motion check |
| M-05 | 🟡 MED | Security | Missing Referrer-Policy header | Add `strict-origin-when-cross-origin` |
| M-06 | 🟡 MED | Security | Missing Permissions-Policy header | Deny camera/microphone/geolocation |
| L-01 | 🟢 LOW | Performance | Redundant Google Fonts preconnect alongside `next/font` | Remove manual preconnect tags |
| L-02 | 🟢 LOW | SEO | No JSON-LD structured data | Add WebSite+SearchAction schema first |
| L-03 | 🟢 LOW | Accessibility | Pending spec values shown without semantic distinction | Add aria-label for visual screen reader context |
| L-04 | 🟢 LOW | Performance | Placeholder image not in modern format | Switch to WebP when M2 asset arrives |

### Recommended Fixes Sequencing

```
Phase 4a (before any public test):
  ✓ Fix [CONTENT_PENDING_APPROVAL] visible text on homepage
  ✓ Add generateMetadata() to / and /products
  ✓ Create basic robots.txt in public/

Phase 4b (pre-launch polish):
  ✓ Add OG/Twitter Card metadata to all pages
  ✓ Add Content-Security-Policy to next.config.mjs
  ✓ Fix homepage heading hierarchy (H1 before H2)
  ✓ Create stub legal pages or remove dead footer links
  ✓ Add next-sitemap

Phase 4c (post-launch improvements):
  ✓ Implement focus trap in mobile menu
  ✓ Apply prefers-reduced-motion to stagger animations
  ✓ Add Referrer-Policy + Permissions-Policy headers
  ✓ Add JSON-LD structured data (WebSite first)
  ✓ Optimize placeholder images to WebP
```

---

## Phase 5: Full Visual & Functional QA

**Date Completed:** 2026-12-04  
**Full Report:** [PHASE-5-QA-REPORT.md](./PHASE-5-QA-REPORT.md)  
**Build Verification:** ✅ TypeScript clean · ✅ `next build` exit 0 (13 build rows: all content routes force-dynamic for the per-request CSP nonce, 19 product slugs on demand, sitemap + icon static; one non-fatal ESLint-patch warning) · Lighthouse 13.7.0 real runs (home 87/96/100/91, products 99/96/100/91, contact 98/96/100/91 — perf/a11y/BP/SEO)

### Phase 5 Defects Found & Fixed

| ID | Defect | Disposition |
|----|--------|-------------|
| P5-01 | PostCSS not wired for Tailwind v4 (utilities missing in build output) | ✅ FIXED — `postcss.config.mjs` wires `@tailwindcss/postcss` |
| P5-02 | Dead footer anchors (`#values`/`#gmp`/`#address`/`#phone` had no targets) | ✅ FIXED — retargeted to valid ids (`#mission`, `#certifications`, `#info-heading`, …) |
| P5-03 | Contact department `<select>` missing `aria-invalid`/`aria-describedby`/`role="alert"` | ✅ FIXED — mirrors `Field` component (contact/page.tsx:288–302) |
| P5-04 | `/favicon.ico` 404 | ✅ FIXED — `src/app/icon.svg` added (brand-color cross) |
| P5-05 | `amber-600` pending-approval text below AA contrast on light bg | ✅ FIXED — 7 sites now `amber-700` |
| P5-06 | Dark-on-dark mission band + legend + contact map contrast | ✅ FIXED — mission band `text-white`/`text-white/70`, legend `text-text-muted`, map address+note `text-text-secondary` |
| P5-07 | Category-chip + teal-CTA contrast (2.59:1 / 1.91–3.52:1) | ⏳ OPEN — pending P7 palette decision (inventing colors would violate the no-invented-content constraint) |

### Verified in Phase 5

- **Honeypot:** `if (form.honeypot) return;` in contact `handleSubmit` — bot submissions silently dropped; hidden field `aria-hidden` + `tabIndex={-1}` ✅
- **CSP:** per-request nonce preserved; zero CSP audit failures and zero 4xx on scripts/styles across all 3 Lighthouse routes ✅ (never weakened to `unsafe-inline`)
- **Footer/nav links:** all valid after P5-02; zero dead anchors remain (grep-verified) ✅
- **Product search/filter + empty state:** code-verified; "Clear filters" reset present ✅
- **Responsive:** grid collapse classes verified for 1440/1280/768/390/360; Lighthouse mobile-emulation runs report zero responsive-audit failures ✅

### Outstanding

1. **P5-07** accessible brand-color palette → P7
2. **C1 / C2 / C5** business content → business owner ("3 Business content pending")
3. Interactive browser re-verification of focus trap + P5-03/P5-06 (capture tool unavailable this session)
4. **Deployment readiness: NOT DECLARED** — code-level QA only

---

## Phase 6: Real Image Discovery, Collection & Website Integration

**Date Completed:** 2026-12-05  
**Full Report:** [PHASE-6-IMAGE-INTEGRATION-REPORT.md](./PHASE-6-IMAGE-INTEGRATION-REPORT.md)  
**Inventory:** [IMAGE-ASSET-INVENTORY.md](./IMAGE-ASSET-INVENTORY.md)  
**Build Verification:** ✅ `npx tsc --noEmit` exit 0 · ✅ `next build` exit 0 (Compiled successfully; 11 `ƒ` + 2 `○` routes; First Load JS ≈ 106–116 kB/route, shared 102 kB, middleware 34.1 kB)

### What Was Done

| Step | Result |
|------|--------|
| **Discovery** | 185 genuine raster assets found (50 legacy-site crawl + 135 Drugs.pdf extraction) |
| **Collection** | Siflon-entity-clean assets copied into `public/images/` (34 files across hero/about/manufacturing/quality/products/exports/logo); `placeholder-manufacturing.jpg` (invalid 11-byte stub) deleted |
| **Entity separation** | No Siflon Group/Pharma/Polymers/Engineering imagery; uncertain assets routed to Review inventory (R-/RV- entries), not integrated |
| **Integration** | Every placeholder replaced via `next/image`: home hero (`hero-1.jpg`), manufacturing band (`service-1..3`), featured products, About facility, Quality labs (`lab-1..3`), Products listing (12 GIF + 5 PNG), product detail (`detailImages` map), Exports (`globe.png`); halquinol/nitroxynil use neutral SVG placeholders (no fabricated imagery) |
| **OG / Social** | `og-social-1200x630.jpg` created (cover-crop of hero-1, 1200×630, JPEG q85); wired into `openGraph` + `twitter` (`summary_large_image`) in `layout.tsx` |
| **Dead code** | Removed unreferenced `WorldMapSVG()` sub-component from `exports/page.tsx` (grep-verified zero callers) |
| **Visual inspection** | 11 REA screenshots captured against the production server (home @ 1440/1280/768/390/360 + about/quality/products/albendazole/exports/careers @ 1440); all PNGs magic- and SHA-256-verified, dimensions confirmed by a corrected big-endian IHDR read |
| **Verification** | tsc clean + build clean; content remains "unverified (visual)" per project rule — no photo-content descriptions invented |

### Constraints Preserved

- Per-request CSP nonce strategy intact (`script-src 'self' 'nonce-…'`, never `unsafe-inline`); `public/` assets are same-origin under `img-src 'self'` (no `remotePatterns`).
- No invented/generated photographs, no unrelated stock, no fabricated product/facility imagery.
- Research folders, other Siflon projects, and the live website untouched; no deploy / commit / push.

### Now-Closed Items From Earlier Phases

- **M2 (facility/hero photos)** — resolved with genuine legacy assets.
- **L-04 (placeholder image format)** — modern raster assets in place.
- **`og:image` (≥1200×630)** — resolved with `og-social-1200x630.jpg`.
- **H-04 visible `[CONTENT_PENDING_APPROVAL]`** — confirmed replaced by neutral pending language (carried from Phase 4/5).

### Still Open (non-image content confirmation)

I3 (export country count), I4 (region→country mapping), Q1/Q2 (ISO + WHO-GMP details), P1/P3 (product data), H4 (careers approval process), P5-07 (contrast palette → P7). Deployment readiness **still not declared**.

---

## Phase 8: Source Correction & Reconciliation Audit (2026-12-05)

**Status:** ✅ Audit complete — record-only deliverables written; **no content corrections, asset replacement, or redesign started** (awaiting user review of the audit).
**Primary deliverable:** [DRUGS-SOURCE-CORRECTION-AUDIT.md](./DRUGS-SOURCE-CORRECTION-AUDIT.md)
**Reconciliation note:** additive §11 appended to [PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md](./PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md) (historical findings preserved, not erased).

### What the audit established

- **Corrected source-folder identification (Lineage A):** `exisiting website\www.siflondrugs.com\www.siflondrugs.com\` is the actual original Siflon Drugs website source (Website-Downloader crawl, saved 2026-12-05T09:54Z; 20 HTML files). Phase 7's Siflon-Pharma crawl root was the **wrong authority** for Drugs content — it remains useful only as candidate/conflict material.
- **Three lineages mapped:** A = genuine Drugs crawl (12 API spec pages, full Standard/CAS/formula/assay/solubility/packing data); B = earlier crawl of the *same* site (`docs/research/probe/raw/`, 2026-11-27, 19-product state) — source of the 7 slugs missing from A (`halquinol`, `enrofloxacin`, `niclosamide-piperazine-salt`, `oxfendazole`, `toltrazuril`, `albendazole`, `nitroxynil`) + 5 detail PNGs + 12 thumbnails; C = Siflon-Pharma crawl (Phase 7 source). Catalogue shrink 19 → 12 is a **business-confirmation item (B-7)**, not a Pharma leak.
- **I3/I4 resolvable:** genuine `exports.html` carries a 32-country / 5-region table (Asia 10, South America 5, Africa 6, Europe 7, Middle East 5). Stale `exports/page.tsx` "3 legacy regions" note (K-7) correctable; source-table defects (Mexico under South America; "Ethopia" misspelling) flagged, **not** silently corrected.
- **C1 confirmed:** genuine `contact.html:165` = "Plot No. 76 & 77, Madinaguda, Near Miyapur, Hyderabad-500050, Telangana, INDIA." → `constants.ts` Pharma-attribution comment correctable (K-6).
- **Careers email correctable:** genuine `careers.html:172` = `career@siflondrugs.com`; displayed `career@siflonpharma.com` (careers/page.tsx:201) is K-5.
- **Founder claims verified:** genuine `about-us.html:231` ("Founded in 1996 by Mr. R. Ananthaiah…") and `:191–192` ("The founder being a chemical engineer…") — supersedes the legacy register's "founder name MISSING" entry; F-5 corrected to VERIFIED. "Six continents" wording (K-4) confirmed **not** source-backed (no "continent" anywhere in the crawl; genuine table = 5 regions).
- **Pharma-specific leakage located** in current implementation (about:255, careers:122/154/201, quality:67/96, constants.ts:87-89/121, products.ts:9-15, exports:155/164-168) — all correctable; none is Drugs content.
- **Conflict register open item (F-1):** 7 source-malformed formulas in `products.ts` were normalized to Unicode subscript notation, contradicting the header policy "preserved intentionally and never auto-corrected" — documented as a judgment deviation awaiting owner decision (Key Decision #6, line 74 above, cross-referenced in the audit §8 F-1).
- **Two distinct PDFs distinguished:** authoritative-crawl `pdf/Drugs.pdf` = 3,097,336 B / 11 pages / 34 embedded images / 0 extractable text (scanned — metadata-only, not migrated as text; sampled by `docs/scripts/audit_drugs_pdfmeta.py`); legacy 9,317,139 B / 28-page / 135-image PDF is the Phase 6 extraction source. Do not conflate.
- **Leaked Google Maps API key** (`AIzaSy…ro_U`, Pharma-crawl `_external/` only) — still permanently excluded; genuine Drugs `contact.html` uses a plain Maps embed with no key.

### Remaining tasks (from audit §11 correction sequence, R → K → F → B → placeholders → assets)

- **R:** re-base `products.ts` header on the genuine 12-spec set; migrate the 12 verified spec sets (verbatim, typos preserved per policy).
- **K:** correctable business content — K-1 (Kothur, Telangana), K-4 (drop "six continents"), K-5 (career email → `career@siflondrugs.com`), K-6 (C1 address wording + constants comment), K-7 (exports regions → genuine 5-region/32-country data, defects flagged), K-8 (attribution re-point to genuine source).
- **F:** owner decision on the F-1 formula-normalization register + K-2/K-3 claims.
- **B-7:** business confirmation whether the 7 Lineage-B slugs (19→12 shrink) are still marketed.
- Genuinely missing content: legal entity name, cert numbers, TDS/COA/DMF/CEP, facility photos, job openings, news, and 4 image groups (main-slider, background, clorsulon.png, halquinol/nitroxynil PNGs) — neutral placeholders, no invention.
- Technical verification for the audit (§12): `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` + `pnpm build` — recorded below once executed.

Deployment readiness **still not declared**.

---

## Phase 8A: Verified Business Content Corrections (2026-12-05)

**Primary deliverable:** [PHASE-8A-VERIFIED-CONTENT-CORRECTIONS-REPORT.md](./PHASE-8A-VERIFIED-CONTENT-CORRECTIONS-REPORT.md)

### Scope executed (per Phase 8A mandate)

- **§1 Re-base:** 12 authoritative spec sets re-based verbatim into `src/data/products.ts` (CAS, formula, assay, solubility, packing preserved; header re-attributed to Lineage A, the genuine www.siflondrugs.com crawl). The 7 Lineage-B legacy slugs are **preserved** with B-7 "pending business confirmation" notes; no specs invented for them. Gated F-1…F-4 values untouched.
- **§2 K-1…K-8 + C1:** corrections applied in `about/page.tsx`, `careers/page.tsx`, `quality/page.tsx`, `exports/page.tsx`, `contact/page.tsx`, `src/lib/constants.ts`, `src/data/products.ts`. `career@siflonpharma.com` removed (K-5 → verified `career@siflondrugs.com`). No Pharma identity remains in the audited display locations.
- **§3 Exports:** verified 5-region / 32-country mapping from the genuine `exports.html`; source defects ("Mexico" under South America, "Ethopia" [sic] under Middle East) preserved as published and flagged — not silently corrected.
- **§4 Contact/careers:** verified Madinaguda corporate address, phones, and Siflon Drugs emails; pending items (C2/C5, P2) kept as bracketed placeholders.
- **§5 Gated items NOT implemented:** F-1…F-4 (formula policy + related source-defect decisions) and B-7 (7 legacy slugs) remain open, per mandate — stopped before them.
- **§6 Preserved:** Next.js App Router, Cloudflare/OpenNext config, CSP nonce/security headers, design system, product routes + force-dynamic rendering, SEO metadata, sitemap/robots, a11y, contact-form state machine, responsive layouts, image integration.

### §7 verification results (actual, recorded)

| # | Check | Result |
|---|-------|--------|
| 1 | `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` | **PASS — exit 0** (pre-existing cosmetic npmrc warning; no type errors) |
| 2 | `pnpm build` | **PASS — exit 0** (route table: `ƒ /products/[slug]` dynamic + 4/4 static pages prerendered) |
| 3 | All 19 product routes | **PASS — verified from the built static sitemap** `.next\server\app\sitemap.xml.body`: exactly 28 URLs = 9 static routes + 19 `/products/<slug>` entries; no slugs missing or extra |
| 4 | Product search & category filters | **PASS (static)** — filters derive from the `PRODUCTS` array; all 19 records retain category + display fields; logic untouched |
| 5 | Corrected attribution/contact | **PASS** — `career@siflonpharma.com` → 0 hits; `six continents` → 0 hits; `32+` → 0 hits; remaining `siflonpharma` mentions: 4, all deliberate flag notes |
| 6 | Exports information | **PASS** — 32/5 rendered from `EXPORT_INFO`; defects preserved and flagged |
| 7 | No Pharma identity in audited locations | **PASS within the 7 audited files** — with one recorded residual: "WHO-GMP" display text remains in 6 non-audited files (`layout.tsx`, home `page.tsx`, `products/[slug]/page.tsx`, `products/layout.tsx`, `products/page.tsx`, `Footer.tsx`; 10 occurrences). Recorded, not fixed (out of §2's identified-file list). |
| 8 | Browser verification | **NOT performed — not claimed.** Production server not running and not restarted (standing instruction). All evidence is static: tsc/build exit codes, sitemap `.body`, source greps. |

### Recorded, not fixed (no unrelated rework)

- `exports/page.tsx` dead strings `'Pending I4 confirmation'` (L144) / `'Country list pending'` (L148) + dead fallback branch (L153–161), unreachable now that `EXPORT_INFO.regions` is populated — left in place.
- "WHO-GMP" display residual in 6 non-audited files (10 occurrences) — recorded for a follow-up K-3-extension decision.
- About-page 2006 formulations timeline item retained with an in-source flag comment (source defect, not silently dropped).
- U-1 ("World's largest producer of Oxyclozanide") not amplified — unsubstantiated.
- `constants.ts` key `whoGMP` (lowercase `w`) is an internal identifier, intentionally kept.

### Still pending (no invention)

C2/C5 (tech/pv/exports emails + form routing), Q1/Q2 (ISO/WHO cert numbers), Q3/Q4 (CEP), I5/I6 (leadership/subsidiary count), H1/H4 (job openings/approval workflow), M2 (facility photos), legal entity name/VAT ID, 7 legacy slugs (**B-7 gated**), F-1…F-4 (**gated**), image groups from audit §11.

Deployment readiness **still not declared**.

---

## Phase 8B: Outstanding Business Decisions Register (2026-12-05)

**Status:** ✅ Decision-preparation complete — **register ready for owner review**. No code/content modifications made.  
**Primary deliverable:** [PHASE-8B-BUSINESS-DECISIONS-REGISTER.md](./PHASE-8B-BUSINESS-DECISIONS-REGISTER.md)  
**Prerequisite:** Phase 8A (verified content corrections) complete.

### Scope executed (per Phase 8B mandate)

- **§1 Formula Policy Decisions (F-1…F-4):** Four decision tables prepared with current stored values, Lineage A source values, evidence locations, and recommended decisions.
  - F-1: Adopt Unicode subscript as canonical format (revert praziquantel to consistent `C₁₉H₂₄N₂O₂`).
  - F-2: Revert to source spacing "2,4 Dichloro" (no hyphen) with IUPAC deviation comment.
  - F-3: Standardize all shelf-life to source verbatim "5 years" (drop "normal"/"ambient").
  - F-4: Fix praziquantel data-entry error to consistent `C₁₉H₂₄N₂O₂`.

- **§2 Business Confirmation of 7 Legacy-Only Slugs (B-7):** All 7 slugs enumerated with Lineage B evidence, image availability (6/7 have images, halquinol missing), and "business confirmation required" recommendation — no technical decision possible without commercial input.

- **§3 WHO-GMP Display Residual:** All **11** occurrences across 6 files enumerated (reconciling audit's "10" vs grep's 11 — `page.tsx` has 5 matches not 4). Recommended: **remove all 11**, replace with "WHO Certified"/"Quality Certified"/generic "Certifications" per genuine source (`about-us.html:166` = "WHO certified"). Internal `whoGMP` key retained.

- **§4 Pending Placeholder Inventory:** 15 items catalogued (C1×2, C2, C5×4, Q1, Q2, Q3/Q4, I5, I6, H1, H4, M2, T10) with current state, source status, blocking pages, and recommended actions. P0 items: C5 form routing, H1 job openings.

### Verification

- No code changes — decision-preparation only.
- All source references traceable to Lineage A HTML or Lineage B legacy investigation.
- Cross-referenced with Phase 8 audit §8, §3, §9, §11 and Phase 8A §7.7, §5.

### Gated items carried forward (awaiting owner decisions)

| Gate | Items | Status |
|------|-------|--------|
| Formula Policy | F-1, F-2, F-3, F-4 | Register prepared — owner review pending |
| Business Confirmation | B-7 (7 slugs) | Register prepared — owner review pending |
| WHO-GMP Display | 11 occurrences | Register prepared — owner review pending |
| Placeholders | C1, C2, C5, Q1, Q2, Q3, Q4, I5, I6, H1, H4, M2, T10 | Inventory complete — business input required |

**Next:** Owner reviews register → records decisions → Phase 8C implementation (if approved).  
**Deployment readiness:** **still not declared**.

---

## Phase 8C: Approved Decisions Implementation (2026-12-05)

**Status:** ✅ All owner-approved items implemented; all deferred items documented and left gated.  
**Primary deliverable:** [PHASE-8C-APPROVED-DECISIONS-REPORT.md](./PHASE-8C-APPROVED-DECISIONS-REPORT.md)  
**Mandate:** Phase 8B register — owner decisions recorded 2026-12-05.

### Scope executed (per Phase 8C mandate)

- **F-1 (Unicode-subscript canonical form)** — adopted; praziquantel now stored as `C₁₉H₂₄N₂O₂` (products.ts:260).
- **F-4 / Praziquantel formula correction** — applied against the authoritative source (`praziquantel.html`: C<sub>19</sub> H<sub>24</sub> N<sub>2</sub> O<sub>2</sub>); historical `C₁9` source value preserved in header comment (products.ts:33–34).
- **F-2 (closantel-amino-compound chemical name)** — restored to the source line `4-amino-2, 4 Dichloro-5-methyldiphenyl acetonitrile` (products.ts:417); earlier hyphenated `2,4-Dichloro` reverted; rationale noted in products.ts:435–436.
- **K-3 extension (WHO-GMP display neutralisation)** — whole-project search (not just the six register files); all hyphenated "WHO-GMP" display claims neutralised to "Quality Standards" / "Quality Assurance" across `layout.tsx`, `page.tsx`, `products/[slug]/page.tsx`, `products/layout.tsx`, `products/page.tsx`, `Footer.tsx`. The L287 stat card keeps an honest pending-approval state in its `sub` field (judgment call documented). Internal lower-case `whoGMP` key (constants.ts:115) retained. Distinct source-verified lowercase "WHO certified" (no GMP) phrasing **retained** (15 occurrences) — not the forbidden "WHO Certified"/"Quality Certified" substitution.

### Verification (actual results)

- TypeScript: `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` → **exit 0**.
- Production build: `pnpm build` → **exit 0**, 13 route rows + Middleware, 4/4 static pages.
- Sitemap (`.next\server\app\sitemap.xml.body`) → **28 URLs, 19 product slugs**.
- Formula/spec consistency → **PASS** (live `C₁₉H₂₄N₂O₂`; old `C₁9` comment-only; closantel chemical name verbatim).
- Residual unsupported WHO-GMP in `src/` + `public/` → **zero**; forbidden "WHO Certified"/"Quality Certified" → **zero**.
- 19 product slugs preserved; 12 verified spec sets preserved except the specifically approved corrections.

**Not performed / not claimed:** browser verification (production server not running; not restarted per instruction). **Deployment readiness still not declared.**

### Deferred items (documented, left gated)

F-3 (independent shelf-life verification later; register's `praziquantel.html:176` shelf-life reference is inaccurate — no change made), B-7 (7 legacy slugs unchanged), C1 (legal entity / VAT), C2/C5, Q1–Q4, I5/I6, H1 (keep safe empty state), H4/M2, T10.

**Next:** owner may lift deferred gates (F-3, B-7, C1/C2/C5/Q/I, H1/H4/M2/T10) in later phases.  
**Deployment readiness:** **still not declared**.

---

## Phase 9: Fresh-Build Browser Verification (2026-12-05)

**Status:** ⚠️ **BLOCKED** — browser/runtime verification blocked by a stale production server; offline consistency checks **PASS**.  
**Primary deliverable:** [PHASE-9-FRESH-BUILD-BROWSER-VERIFICATION-REPORT.md](./PHASE-9-FRESH-BUILD-BROWSER-VERIFICATION-REPORT.md)  
**Mandate:** Fresh-Build Browser Verification (QA only) — verify/report only; no source/content/config changes; no deploy/commit/push; server process not touched; failures recorded, not fixed.

### Scope executed (per Phase 9 mandate)

- **Offline consistency (§10)** — all **PASS**: `tsc` exit 0; production build **not re-run** (would disrupt the active :3302 server; Phase 8C build 12/5/2026 9:22 PM, BUILD_ID `tJ3IscA-NzFXEuArnLIAo`, stands); sitemap 28 URLs = 19 `products.ts` slugs; 12 verified spec sets intact; zero hyphenated "WHO-GMP"; zero forbidden "WHO Certified"/"Quality Certified"; retained lowercase "WHO certified" = 15; `whoGMP` internal key intact; no new Pharma/Group/Pipes leakage.
- **Route/header/MIME/nonce probes against the live :3302 server** — executed, but the server proved **stale**, so every result carries a stale-build caveat: 28/28 routes → 200, 0 redirects; titles/canonicals present; invalid slugs → genuine 404; CSP nonce rotates per request and the body's 21 `script nonce` attributes cross-match the same response's header nonce (**PASS**); shared-hash asset `main-app-8215d3c47e3d7df0.js` → 200 `application/javascript`; `style-src 'unsafe-inline'` recorded as pre-existing design (D-02, not modified).
- **Staleness proof (D-01, HIGH)** — server (PID 4976 `next start -p 3302`, started 1:56:54 AM, ~7.5 h before the 9:22 PM build) serves pre-Phase-8C content: served praziquantel page contains 11× "WHO-GMP" + 4× `C₁9H`, corrected `C₁₉H₂₄N₂O₂` absent; served CSS `3b52824e31f679cd.css` → HTTP 400; current-build CSS `5ea251586154b72c.css` → HTTP 404; served layout chunk `layout-7659c5b68a3e8063.js` → HTTP 400 (absent from current build).

### Verification (actual results)

- Fresh build at runtime: **NOT confirmed** → per mandate ("If freshness cannot be established, report the limitation and do not claim successful browser verification"), all browser/runtime tests recorded **BLOCKED**: §4 viewport screenshots (10 pages × 5 widths → `qa-screenshots/phase-9/`, not created — zero screenshots, none fabricated), §5A search/filter/interactive, §5B mobile nav @390/360px, §5C contact form states, runtime console-error sweep, runtime CSP-violation check, full current-build asset sweep.
- No application source, styles, components, content, configuration, dependencies, or build settings were modified. No server process was started/restarted/stopped/replaced. No deploy, commit, or push. Read-only source folders and Siflon Group/Pharma/Pipes untouched.

### Defect register (recorded, NOT fixed — per mandate)

- **D-01 (High)** — stale :3302 server (PID 4976 / parent 43316) serving pre-Phase-8C content with broken runtime asset references (400s on its own CSS/layout chunks). Remediation (not authorized here): owner restarts the server against the current `.next` build, then the BLOCKED browser tests are re-run.
- **D-02 (Low/informational)** — `style-src 'unsafe-inline'` pre-existing CSP design choice; recorded only.
- **P5-07 (Low, carried)** — contrast issue open since Phase 5; re-verify once runtime is unblocked.

**Not performed / not claimed:** no successful browser verification is claimed — runtime evidence was only obtainable against a stale build. **Deployment readiness: still not declared.**

**Next:** owner restarts the :3302 server (current build, BUILD_ID `tJ3IscA-NzFXEuArnLIAo`) → Phase 9 re-verification of the BLOCKED items + a separately authorized remediation pass for any failures found.  
**Deployment readiness:** **still not declared**.

---

## Logo Integration: Owner-Specified Logo (2026-12-06)

**Owner instruction (2026-12-06):** use `siflon-drugs-website-backup-20261205-audit/logo.png` as the website logo.

**Asset:** `public/images/logo/logo.png` (182×85 PNG, RGBA, 19,735 B, transparent background) is byte-identical (SHA256 `5fe86948…`) to the owner-provided file → **no copy made**; the audit backup remains untouched. GDI+ pixel census (trusted decoder) shows the graphic is predominantly medium-blue with a multi-glyph layout — treated as a horizontal symbol+wordmark lockup (the Phase 6 inventory documented it as the primary header/footer logo); a separate text label was therefore omitted.

**Changes (2 files):**
- `src/components/Header.tsx` — replaced the inline SVG cross + text label with `next/image` of `/images/logo/logo.png` (`h-9 w-auto`, alt "Siflon Drugs"). Blue lockup on the light header reads at full contrast.
- `src/components/Footer.tsx` — replaced the inline SVG cross + text label in `FooterBrand` with `next/image` of the same asset, rendered white via `filter: brightness(0) invert(1)` because the blue lockup would be near-invisible on `bg-primary-dark` (#0B1D2A). This filter is a **CSS treatment, not a verified visual** — the white rendering must be confirmed in a browser on the next fresh build.

**Verified:** `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` → exit 0. **Not performed / not claimed:** no `pnpm build` (would disrupt the active :3302 server; Phase 8C build stands); no browser verification (stale-server blocker D-01 still applies); no deploy/commit/push.

**Open items:** (1) visual check of the footer's white-filtered logo on the next fresh build; if the owner provides a dedicated light/white variant of the logo, replace the filter with it; (2) `logo-small.png` remains unused in source (documented favicon fallback) — `src/app/icon.svg` continues to own the favicon, untouched; (3) if the PNG proves to be symbol-only rather than a wordmark lockup, add the text label back beside it in both placements.

**Deployment readiness: still not declared.**
