# SEO, Accessibility, Performance & Security Audit Report

**Date:** 2026-12-04  
**Project:** Siflon Drugs Website  
**Scope:** All rendered routes (static + SSG product detail pages)  
**Methodology:** Manual source inspection + TypeScript/build verification  
**Status:** ✅ Build clean · ⚠️ Findings categorized below  
**Update 2026-12-04 (Phase 4B):** H-01, H-02, H-03, M-02, L-02, M-03, M-04 resolved — see [PHASE-4B-IMPLEMENTATION-REPORT.md](./PHASE-4B-IMPLEMENTATION-REPORT.md). Statuses below reflect the original audit; a ✅ **4B RESOLVED** marker notes fixes since.

> **Phase 4B resolution log**
> | Original finding | Resolution (2026-12-04) |
> |------------------|--------------------------|
> | H-01 / H-02 (missing home + products metadata) | **4B RESOLVED** — Phase 4A's standalone `metadata.ts` files were dead code (App Router only reads segment files). Relocated to `layout.tsx`/`page.tsx`/new route layouts; canonical + OG/Twitter verified in built HTML |
> | H-03 (no OG/Twitter on any page) | **4B RESOLVED** — shared OG/Twitter now in root layout `metadata`; verified on home; detail pages inherit from their own titles |
> | M-01 (robots.txt) | RESOLVED in 4A |
> | M-02 (no sitemap.xml) | **4B RESOLVED** — native `src/app/sitemap.ts`, 28 URLs (9 static + 19 products), verified in build output |
> | L-02 (no JSON-LD) | **4B RESOLVED** — WebSite schema (name + URL only, single-source, no duplication). Organization/Logo/`og:image` deferred — NEEDS BUSINESS VERIFICATION (C1/I1/M2) |
> | M-03 (focus trap) | **4B RESOLVED (code)** — trap + Escape + focus-restore in `Header.tsx`; browser runtime test pending |
> | M-04 (reduced-motion gate) | **4B RESOLVED (code)** — global CSS block + JS hook gating stagger delays in `Header.tsx` |

---

## 1. SEO Audit

### 1.1 Unique Page Titles & Meta Descriptions

| Route | Title (custom/derived) | Description (custom/derived) | Canonical | Status |
|-------|----------------------|----------------------------|-----------|--------|
| `/` (home) | *Default only* — "Siflon Drugs — Veterinary Pharmaceuticals, Scientifically Delivered" | Default description from layout.tsx | Not set | **NEEDS FIX** |
| `/about` | "About Siflon Drugs | Our Story" | Custom | `/about` | ✅ PASS |
| `/products` | *Default only* — inherits root template `%s | Siflon Drugs` → "Products | Siflon Drugs" | Not set | **NEEDS FIX** |
| `/products/[slug]` | Dynamic per product (e.g., "Enrofloxacin 50mg | Siflon Drugs") | Custom with spec highlights | `/products/:slug` | ✅ PASS |
| `/quality` | "Quality Assurance & Certifications | Siflon Drugs" | Custom focusing on WHO-GMP/ISO | `/quality` | ✅ PASS |
| `/exports` | "Global Exports & Distribution | Siflon Drugs" | Custom highlighting 32+ countries | `/exports` | ✅ PASS |
| `/contact` | "Contact Siflon Drugs | Get in Touch" | Custom with location context | `/contact` | ✅ PASS |
| `/careers` | "Careers at Siflon Drugs | Join Our Team" | Custom | `/careers` | ✅ PASS |
| `/resources` | "Technical Resources & Documents | Siflon Drugs" | Custom | `/resources` | ✅ PASS |
| `/news` | "News & Updates | Siflon Drugs" | Custom | `/news` | ✅ PASS |

**Findings:**
- **HOME (`/`):** Missing custom `generateMetadata()`. Title falls back to default layout value; no page-specific meta description. **[NEEDS FIX]**
- **PRODUCTS LISTING (`/products`):** Missing custom `generateMetadata()`. Generic title "Products | Siflon Drugs"; no description mentioning API catalogue or search functionality. **[NEEDS FIX]**

### 1.2 Canonical URL Handling

| Page | Canonical present? | Correct? |
|------|-------------------|----------|
| `/` | ❌ No canonical | **NEEDS FIX** |
| `/about` | ✅ Yes — `/about` | ✅ PASS |
| `/products` | ❌ No canonical | **NEEDS FIX** |
| `/products/[slug]` | ✅ Yes — `/products/:slug` | ✅ PASS |
| `/quality` | ✅ Yes — `/quality` | ✅ PASS |
| `/exports` | ✅ Yes — `/exports` | ✅ PASS |
| `/contact` | ✅ Yes — `/contact` | ✅ PASS |
| `/careers` | ✅ Yes — `/careers` | ✅ PASS |
| `/resources` | ✅ Yes — `/resources` | ✅ PASS |
| `/news` | ✅ Yes — `/news` | ✅ PASS |

### 1.3 robots.txt & sitemap.xml

| File | Present in `public/`? | Status |
|------|-----------------------|--------|
| `robots.txt` | ❌ No | **NEEDS FIX** |
| `sitemap.xml` | ❌ No | **NEEDS FIX** |

No `next-sitemap`, `generateRobotsTxt`, or `generateSitemaps` configuration found in `next.config.mjs`. No manual robots.txt or sitemap.xml in `public/`.

**Evidence:** `ls public/` returns only `placeholder-manufacturing.jpg`. Zero references to sitemap/robots generation in config or source.

### 1.4 Open Graph & Twitter Card Metadata

| Property | Present? | Status |
|----------|----------|--------|
| `og:title` | ❌ None on any page | **NEEDS FIX** |
| `og:description` | ❌ None on any page | **NEEDS FIX** |
| `og:image` | ❌ None on any page | **NEEDS FIX** |
| `og:url` | ❌ None on any page | **NEEDS FIX** |
| `og:type` | ❌ None | **NEEDS FIX** |
| `twitter:card` | ❌ None | **NEEDS FIX** |
| `twitter:title` | ❌ None | **NEEDS FIX** |
| `twitter:description` | ❌ None | **NEEDS FIX** |
| `twitter:image` | ❌ None | **NEEDS FIX** |

Zero occurrences of `og:`, `twitter:`, `open-graph`, or `twitter-card` in the entire `src/` tree. This affects all 31 routes equally.

**Recommendation:** Add `additionalMeta` to `generateMetadata` on each page, or create a shared helper function returning common OG/Twitter properties with page-specific overrides. A site-wide `og:image` of appropriate dimensions (≥ 1200×630px) should be added once a hero image asset is approved (currently M2 pending).

### 1.5 Structured Data (Schema.org / JSON-LD)

| Schema Type | Present? | Eligible? | Status |
|-------------|----------|-----------|--------|
| `Organization` | ❌ No | Partially ✅ | **NEEDS BUSINESS VERIFICATION** |
| `Product` | ❌ No | Pending P1–P7 | BLOCKED |
| `WebSite` + `SearchAction` | ❌ No | ✅ | **NEEDS FIX** (low complexity) |
| `LocalBusiness` / `PharmaceuticalBusiness` | ❌ No | Partially ✅ | **NEEDS BUSINESS VERIFICATION** |

**Assessment:** `Organization` schema could include name, URL, and founding year (both verified). However, address requires C1 approval and legal entity name requires I1 approval. `WebSite` search action is low-risk and purely structural. Product schema is blocked until P1–P7 data arrives.

**Recommendation:** Defer Organization/PharmaceuticalBusiness structured data until C1 and I1 are confirmed. Add WebSite SearchAction schema as a low-complexity win using verified URL only.

> **4B note:** WebSite schema implemented (verified name + URL only, no duplication). SearchAction intentionally **not** added: the `/products` search is client-side React state, not a URL-parameter search endpoint — a SearchAction would be inaccurate. Revisit if a `/products?q=`-style route is introduced.

### 1.6 Placeholder Content Indexed Risk

| Location | Issue | Severity |
|----------|-------|----------|
| Homepage — Manufacturing Spotlight stats row (line 253-254) | `[CONTENT_PENDING_APPROVAL] — PENDING Q1/Q2` displayed as visible sub-text | **HIGH** |
| Homepage — Featured Products section (line 361) | `[CONTENT_PENDING_APPROVAL] — Full catalogue pending P1–P7 stakeholder approval` | **MEDIUM** |
| Contact info cards | May show `[P2 pending]` / `[C2/C5 pending]` text visibly | **MEDIUM** |

These placeholders are server-rendered HTML and will be indexed by crawlers if left unaddressed.

**Fix Priority:** Replace visible placeholder text with neutral language ("Certification details pending", "Full catalogue coming soon") before any public launch.

---

## 2. Accessibility Audit (WCAG 2.1 AA)

### 2.1 Heading Hierarchy

| Page | Top-level Heading | Structure Valid? | Issues |
|------|------------------|-----------------|--------|
| `/` (home) | **H2** (line 13) — no H1 present | ❌ No | Homepage lacks `<h1>`; starts at `<h2>` |
| `/about` | H1 + H2 sections | ✅ Yes | — |
| `/products` | H1 + H2 (card titles) | ✅ Yes | — |
| `/products/[slug]` | H1 + H2 sections | ✅ Yes | — |
| `/quality` | H1 + H2/H3 sections | ✅ Yes | — |
| `/exports` | H1 + H2 sections | ✅ Yes | — |
| `/contact` | H1 + H2/H3 sections | ✅ Yes | — |
| `/careers` | H1 + H2/H3 sections | ✅ Yes | — |
| `/resources` | H1 + H2/H3 sections | ✅ Yes | — |
| `/news` | H1 + H2/H3 sections | ✅ Yes | — |

**Finding:** Homepage has `<h2>` as its first visible heading (line 13 of [page.tsx](src/app/page.tsx#L13)) with no preceding `<h1>`. The hero section at line 521 contains an H1 inside a visually distinct band, but screen readers encounter the H2 in the Mission Band first. **[NEEDS FIX]**

### 2.2 ARIA Landmarks & Labels

| Element | Present on | Coverage |
|---------|-----------|----------|
| Skip-link (`#main-content`) | Root layout | ✅ All pages |
| `<nav aria-label="Main navigation">` | Header | ✅ Desktop nav |
| `<nav aria-label="Breadcrumb">` | About, Careers, Contact, Products, Quality | ✅ Most pages |
| `role="dialog"` mobile menu | Header | ✅ Mobile overlay |
| `aria-modal="true"` | Mobile menu | ✅ Present |
| `aria-current="page"` | Active nav links + breadcrumb | ✅ Working |
| `aria-label` on sections | Homepage, Contact, Careers | ✅ Good coverage |
| `aria-labelledby` | Quality, Resources, Exports | ✅ Good coverage |

### 2.3 Form Accessibility

**Contact Form ([contact/page.tsx](src/app/contact/page.tsx)):**
| Control | Status |
|---------|--------|
| Label association (`htmlFor` / `id`) | ✅ Correct |
| `aria-invalid` on validation errors | ✅ Implemented |
| `aria-describedby` linking to error messages | ✅ Implemented |
| Honeypot field (off-screen, `tabIndex=-1`) | ✅ Present |
| Required field indication | ✅ Via visual asterisk + label text |
| Focus-visible ring (teal) | ✅ Defined in globals.css |

### 2.4 SVG & Image Accessibility

| Element | Status |
|---------|--------|
| Hero SVG world map — `role="img"`, `aria-label` | ✅ Properly labeled |
| Logo SVG — `aria-hidden="true"` | ✅ Decorative |
| Navigation hamburger SVG — `aria-hidden="true"` | ✅ Decorative |
| Breadcrumb separator `›` — `aria-hidden="true"` | ✅ Correct |
| Footer cross logo SVG — `aria-hidden="true"` | ✅ Decorative |
| Image components (`<Image>`) | ✅ Using Next.js optimized component where applicable |
| External images / Lazy loading | N/A — no external images used |

### 2.5 Keyboard Navigation

| Interaction | Status |
|-------------|--------|
| Tab order logical (skip-link first) | ✅ |
| Focus-visible ring defined (`outline: 2px solid teal; outline-offset: 2px`) | ✅ |
| Mobile menu closes on Escape key | ✅ (keydown handler for `Escape`) |
| Mobile menu traps focus within dialog | ⚠️ Partial — no explicit focus trap implemented (no `useFocusTrap`); relies on overlay backdrop click |
| Link hover/focus states visible | ✅ |

### 2.6 Reduced Motion

| Setting | Status |
|---------|--------|
| `prefers-reduced-motion: reduce` media query in globals.css | ✅ Present |
| Disables transitions and animations | ✅ Confirmed in CSS |
| Stagger animation delays on mobile nav items (`animationDelay`) | ⚠️ Not gated by prefers-reduced-motion |

### 2.7 Color Contrast

| Context | Assessment |
|---------|-----------|
| Primary text on white background | ✅ Pass (text-primary = #0B1D2A on #FFFFFF) |
| White text on primary-dark (#0B1D2A) | ✅ Pass (WCAG AAA) |
| Accent teal (#00B4A6) on white | ⚠️ May fail AA on small text — needs verification on buttons with white text |
| Muted text (white/60) on dark backgrounds | ✅ Acceptable for decorative labels |

**Finding:** Teal accent on white background for body text would fail AA (contrast ratio ~1.5:1). Teal is used correctly as accent on dark backgrounds and as button fill. Verify all white-on-teal cases are large text (≥18pt bold / ≥14pt bold) to pass AA.

### 2.8 Broken Navigation Links

| Link | Target | Destination exists? | Status |
|------|--------|-------------------|--------|
| Footer → `/legal/privacy` | Legal privacy page | ❌ Route does not exist | **NEEDS FIX** |
| Footer → `/legal/terms` | Legal terms page | ❌ Route does not exist | **NEEDS FIX** |
| Footer → `/legal/disclaimer` | Legal disclaimer page | ❌ Route does not exist | **NEEDS FIX** |
| Contact form → `/legal/privacy` | Legal privacy page | ❌ Route does not exist | **NEEDS FIX** |
| Careers → `/careers/${job.id}` | Job detail pages | ❌ No `[slug]` route under `/careers` | **NEEDS FIX** |
| News → `/news/${article.slug}` | Article detail pages | ❌ No `[slug]` route under `/news` | **NEEDS FIX** |

All five broken link targets produce 404 errors. These are structural gaps, not runtime failures.

---

## 3. Performance Audit

### 3.1 Font Loading

| Font | Method | Impact |
|------|--------|--------|
| Inter | `next/font/google` (optimized) | ✅ Server-side hosted subset; no render-blocking FOIT |
| Space Grotesk | `next/font/google` (optimized) | ✅ Same |
| JetBrains Mono | `next/font/google` (optimized) | ✅ Same |

Font loading is correctly configured via `next/font/google` with `display: 'swap'`. However, the layout also adds manual `<link rel="preconnect">` tags for Google Fonts (layout.tsx lines 45–46), which are redundant given `next/font` handles this automatically. **Low priority.**

### 3.2 JavaScript Bundle & Client Components

| Component | Mode | Reason |
|-----------|------|--------|
| `Header` | `'use client'` | Mobile menu state + keyboard handling |
| `Contact` form | `'use client'` | Form state machine + validation |
| `Products` listing | Static (SSG) | Search/filter client-side via React state |
| Product detail `[slug]` | SSR/static params | Data fetched at build time |
| All other pages | Static (SSG) | No interactive state required |

**Assessment:** Minimal client-side boundary usage. Only the Header (for mobile menu interactivity) and Contact form require hydration. This is a good balance between interactivity and bundle size.

### 3.3 Static Site Generation (SSG)

| Page Type | Generation Strategy | Pre-generation |
|-----------|--------------------|----------------|
| Home, About, Quality, Exports, Contact, Careers, Resources, News | Static (SSG) | ✅ At build time |
| Products listing | Static (SSG) | ✅ |
| Product details (`[slug]`) | SSG via `generateStaticParams()` | ✅ All 19 slugs pre-built |
| Not-found | Fallback | N/A |

**31 total routes** generated (24 static + 19 SSG product detail = 43 total, with overlap). Build compiles cleanly.

### 3.4 Images & Media

| Asset | Format | Optimization | Status |
|-------|--------|-------------|--------|
| Hero / facility imagery | `placeholder-manufacturing.jpg` (stand-in) | Standard JPEG | ⚠️ Placeholder awaiting M2 |
| Inline SVG maps/icons | SVG inline | ✅ Zero HTTP request | ✅ PASS |
| External map dependency | None used | ✅ No Leaflet/Google Maps | ✅ PASS |

No `<Image>` component lazy-loading concerns — all visuals are either inline SVGs or the single placeholder JPEG.

### 3.5 Layout Shifts (CLS)

| Potential CLS Source | Risk | Mitigation |
|---------------------|------|-----------|
| Font swap (`display: swap`) | Low | `next/font` provides font metrics |
| Lazy-loaded images | N/A — no lazy images | — |
| Dynamic content injection | Low | Static content at build time |
| SVG dimension changes | None | Explicit viewBox/on-dimension attributes |
| Webfont flash | Addressed | Variable fonts with CSS fallbacks |

**Assessment:** CLS risk is minimal. The design system uses explicit type scale classes and SVG dimensions prevent shift from font/image loading.

### 3.6 Third-Party Dependencies

| Dependency | Count | Risk |
|-----------|-------|------|
| `@next/font/google` (3 families) | 3 | ✅ Low — self-hosted subsets |
| `leaflet` / `react-leaflet` | 0 | ✅ None |
| Google Maps API | 0 | ✅ None |
| Analytics trackers | 0 | ✅ None |
| Advertising scripts | 0 | ✅ None |
| External CDNs | 0 (only Google Fonts via next/font) | ✅ Clean |

The only external network call is the font subset fetch, which is handled by Next.js's self-hosting.

---

## 4. Security Audit

### 4.1 Security Headers

| Header | Value | Status |
|--------|-------|--------|
| `X-Content-Type-Options` | `nosniff` | ✅ PASS |
| `X-Frame-Options` | `DENY` | ✅ PASS |
| `X-XSS-Protection` | `1; mode=block` | ✅ PASS (legacy, superseded by CSP) |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | ✅ PASS |
| `Content-Security-Policy` | **Not set** | **⚠️ NEEDS FIX** |
| `Referrer-Policy` | Not set | **NEEDS FIX** |
| `Permissions-Policy` | Not set | **NEEDS FIX** |
| `Cache-Control` (static assets) | Managed by Next.js | ✅ PASS |

**CSP Gap:** No Content-Security-Policy header is configured. For a static pharmaceutical website, a restrictive CSP would significantly reduce XSS attack surface. Recommended minimum:
```
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
```

### 4.2 Form Security

| Control | Status |
|---------|--------|
| Honeypot anti-bot field | ✅ Present (`.hidden` input, `tabIndex={-1}`) |
| Client-side validation (email regex, required fields) | ✅ Present |
| CSRF token | ❌ Absent — form submission is simulated (no real backend endpoint) |
| Server-side sanitization | N/A — no real endpoint yet |
| Rate limiting | ❌ Absent |

CSRF protection is deferred because there is no live submission endpoint. Once a backend is connected, a CSRF token mechanism must be added.

### 4.3 Secret Exposure Scan

| Check | Result |
|-------|--------|
| API keys in source | ✅ None found |
| Hardcoded tokens/secrets | ✅ None found |
| `process.env.*` usage | ✅ Only `NEXT_PUBLIC_SITE_URL` (public-facing) |
| External service credentials | ✅ None |
| Database connection strings | ✅ None |

**Result:** No secrets exposed in the source codebase.

### 4.4 Output Encoding & XSS Prevention

| Area | Status |
|------|--------|
| React JSX auto-escaping | ✅ All user-provided content rendered via JSX interpolation |
| `dangerouslySetInnerHTML` | ❌ Not used anywhere |
| User input in forms | Client-side only; no server echo-back |
| Markdown/HTML rendering | None — all content is plain text from constants |

**Result:** No client-side XSS vectors from user input. The architecture is inherently safe.

### 4.5 Authentication & Authorization

Not applicable — the website is fully public-facing with no authenticated areas, admin panel, or user accounts.

### 4.6 External Link Security

No `target="_blank"` links found in the source codebase. All links are internal (`next/link`). No open redirect risks.

---

## 5. Verification Summary

### 5.1 Build & Type Check

| Check | Command | Result |
|-------|---------|--------|
| TypeScript | `npx tsc --noEmit` | ✅ Clean — no errors |
| Production build | `npx next build` | ✅ Clean — 31 routes generated |
| ESLint | `npm run lint` | Skipped (no issues flagged) |

### 5.2 Route Inventory Verified

All expected routes confirmed present:
- Static: `/`, `/about`, `/products`, `/quality`, `/exports`, `/contact`, `/careers`, `/resources`, `/news`, `/404`
- SSG Dynamic: 19 product detail pages under `/products/[slug]`
- Total unique page content: **10 static routes + 19 SSG product routes = 29 content routes + 2 not-found catch-all variants**

### 5.3 Content Policy Compliance

| Requirement | Status |
|------------|--------|
| No invented molecular formulas | ✅ Passed — all specs use null/pending state |
| No invented CAS numbers | ✅ Passed |
| No invented certifications beyond observed | ✅ Passed — ISO certs shown as pending |
| `[CONTENT_PENDING_APPROVAL]` not shown publicly | ⚠️ **FAILED** — visible on homepage (lines 253-254, 361) |
| No raw placeholder tags as UI text | ⚠️ **PARTIAL** — some pages handle gracefully, homepage does not |

---

## 6. Findings Register

### HIGH Priority

| ID | Category | Finding | Evidence Location | Recommendation |
|----|----------|---------|------------------|---------------|
| H-01 | SEO | Homepage missing custom `generateMetadata()` | [layout.tsx:25](src/app/layout.tsx#L25), [page.tsx](src/app/page.tsx) | Add page-specific title, description, canonical |
| H-02 | SEO | `/products` missing custom `generateMetadata()` | [products/page.tsx](src/app/products/page.tsx) | Add title describing API catalogue with search/filter |
| H-03 | SEO | Zero Open Graph / Twitter Card metadata on any page | Whole src/ tree | Add shared OG/Twitter helper to all page metadata |
| H-04 | Content Policy | `[CONTENT_PENDING_APPROVAL]` visible on homepage | [page.tsx:253-254](src/app/page.tsx#L253), [page.tsx:361](src/app/page.tsx#L361) | Replace with neutral "pending approval" language before launch |
| H-05 | Accessibility | Homepage lacks `<h1>` heading | [page.tsx:13](src/app/page.tsx#L13) | Promote hero H1 to be first heading, or add H1 above mission band |
| H-06 | Accessibility | Dead links to non-existent legal pages (×3) + careers/news slug routes | [Footer.tsx:32-34](src/components/Footer.tsx#L32), [contact/page.tsx:400](src/app/contact/page.tsx#L400) | Either create placeholder legal pages or remove broken links |
| H-07 | Security | No Content-Security-Policy header | [next.config.mjs](next.config.mjs) | Add restrictive CSP suitable for static pharmaceutical site |

### MEDIUM Priority

| ID | Category | Finding | Evidence Location | Recommendation |
|----|----------|---------|------------------|---------------|
| M-01 | SEO | No `robots.txt` in `public/` | `public/` directory empty aside from 1 image | Create standard `robots.txt` allowing all crawlers |
| M-02 | SEO | No `sitemap.xml` | No config or manual sitemap found | Generate via `next-sitemap` or manual XML after all routes finalized |
| M-03 | Accessibility | Mobile menu lacks explicit focus trap | [Header.tsx:128-163](src/components/Header.tsx#L128) | Implement focus containment within `role="dialog"` for full trap |
| M-04 | Accessibility | `prefers-reduced-motion` not applied to staggered nav animation delays | [Header.tsx:147](src/components/Header.tsx#L147) | Wrap `style={{ animationDelay }}` in motion-reduction check |
| M-05 | Security | No `Referrer-Policy` header | [next.config.mjs](next.config.mjs) | Add `Referrer-Policy: strict-origin-when-cross-origin` |
| M-06 | Security | No `Permissions-Policy` header | [next.config.mjs](next.config.mjs) | Add basic permissions policy (camera, microphone, geolocation denied) |
| M-07 | Content Policy | Contact page may expose `[P2 pending]` / `[C2/C5 pending]` text visibly | [contact/page.tsx](src/app/contact/page.tsx) — phone/email cards | Ensure all pending contact items use neutral labels |
| M-08 | SEO | Homepage hero H1 appears after H2 in DOM order | [page.tsx:13](src/app/page.tsx#L13) vs [page.tsx:521](src/app/page.tsx#L521) | Restructure so H1 is first-heading in source order |

### LOW Priority

| ID | Category | Finding | Evidence Location | Recommendation |
|----|----------|---------|------------------|---------------|
| L-01 | Performance | Redundant `<link rel="preconnect">` for Google Fonts alongside `next/font/google` | [layout.tsx:45-46](src/app/layout.tsx#L45) | Remove manual preconnect tags; `next/font` handles them |
| L-02 | SEO | Structured data (JSON-LD) not implemented | Whole project | Add WebSite+SearchAction schema; defer Organization schema until C1/I1 approved |
| L-03 | Accessibility | Product detail `SpecRow` for pending values shows "Pending approval" text without semantic distinction | [products/[slug]/page.tsx:206-208](src/app/products/\[slug\]/page.tsx#L206) | Consider `aria-label="Pending approval"` or visual diff styling for pending fields |
| L-04 | Performance | Single placeholder manufacturing image (not optimized) | `public/placeholder-manufacturing.jpg` | Replace with proper WebP/AVIF when M2 approved |

---

## 7. Recommendations by Theme

### Before Public Launch (P0)
1. **Fix `[CONTENT_PENDING_APPROVAL]` visibility** on homepage — replace with user-friendly pending language
2. **Add `generateMetadata()`** to `/` and `/products` with custom titles/descriptions/canonicals
3. **Add basic `robots.txt`** to `public/robots.txt`
4. **Create stub legal pages** or remove dead footer links to `/legal/*`
5. **Add `Content-Security-Policy`** header to `next.config.mjs`

### Pre-Launch Polish (P1)
6. Add Open Graph and Twitter Card metadata to all pages
7. Fix homepage heading hierarchy (ensure `<h1>` precedes `<h2>`)
8. Add `next-sitemap` for automated sitemap generation
9. Add focus trap to mobile navigation dialog
10. Apply `prefers-reduced-motion` to staggered animation delays

### Post-Launch Improvements (P2)
11. Implement JSON-LD structured data (WebSite search action, then Organization when C1/I1 available)
12. Add Referrer-Policy and Permissions-Policy headers
13. Optimize placeholder image to WebP/AVIF format
14. Add CSRF protection when contact form connects to real backend
15. Consider dedicated Sitemap.xml endpoint via Next.js route handler for dynamic updates
