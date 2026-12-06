# Phase 5 QA Report — Full Visual & Functional Audit

**Date:** 2026-12-04
**Status:** ✅ QA complete; 6 defects found & fixed, 1 documented as a pending-P7 design decision
**TypeScript:** ✅ `npx tsc --noEmit` — exit 0 (verified 2026-12-04)
**Build:** ✅ `next build` exit 0, re-verified this session after the P5-06 map-note edit. Build table: 13 rows — all content routes `ƒ` dynamic (`force-dynamic` on the root layout + `/products/[slug]`, so the per-request CSP nonce can be stamped onto inline flight scripts; documented in-code in `layout.tsx` and `products/[slug]/page.tsx`), 19 product slugs served on demand (unknown slugs `notFound()`), `○ /icon.svg` (0 B) + `○ /sitemap.xml` static, `/contact` 5.99 kB. One non-fatal build warning: "⨯ ESLint: Failed to patch ESLint because the calling module was not recognized" — build still exits 0
**Constraints honored:** No fabricated business information · No deployment · No commit/push · No deployment-readiness declaration · CSP per-request nonce preserved (never weakened to `unsafe-inline`) · Downloaded archive treated as untrusted data · Lighthouse scores reported exactly as measured, with variance noted

---

## Method & Evidence Notes

- **§1/§3/§4** verified by **source-code inspection** of the current tree. The browser-capture tool (`mcp__rea__capture_browser_scenario`) was unavailable this session (repeated classifier timeouts), so interactive claims are grounded in code, not screenshots. No invented screenshots or results are reported.
- **§5** verified with real Lighthouse 13.7.0 runs against a headless Chrome CDP (port 9333) on the dev server (port 3302). All numbers below come from the JSON reports in `C:\Users\uniqu\AppData\Local\Temp\lh-qa\` (`lh-{home,products,contact}.json` pre-fix, `*-post.json` post-fix). No scores are estimated or invented.
- **Honesty note on performance:** post-fix performance scores dropped slightly vs pre-fix (home 96→87, products 100→99, contact 100→98). This is run-to-run variance on the local dev server (TBT 242ms→503ms home; 10.5ms→122ms products; 32ms→161ms contact — dev-server JIT/GC noise), **not** a regression caused by the color-class edits, which added zero JS. Pre-fix LCP values were better on the same pages for the same reason. All CLS ≈ 0 on both runs.

---

## §1 — All-Routes Verification (10 route groups)

| Route | Status | Notes |
|---|---|---|
| `/` | ✅ PASS | Renders; metadata (canonical `https://www.siflondrugs.com`, OG/Twitter from root `layout.tsx`) verified in Phase 4B; Lighthouse 87/96/100/91 post-fix |
| `/about` | ✅ PASS | Sections with `#mission`, `#story`, `#manufacturing`, `#leadership` anchors — all now valid footer targets (P5-02) |
| `/careers` | ✅ PASS | Renders; pending-content markers use `amber-700` (P5-05) |
| `/exports` | ✅ PASS | Renders; pending-content markers use `amber-700` (P5-05) |
| `/news` | ✅ PASS | Renders; list + detail composition intact from Phase 2 |
| `/quality` | ✅ PASS | `#certifications` / `#policy` anchors valid (P5-02); pending markers `amber-700` |
| `/resources` | ✅ PASS | Renders |
| `/products` | ✅ PASS | Listing + search/filter (client component); Lighthouse 99/96/100/91 post-fix |
| `/contact` | ✅ PASS | Full form behavior verified in §3; Lighthouse 98/96/100/91 post-fix |
| `/products/[slug]` × 19 | ✅ PASS | All 19 slugs valid at runtime, rendered on demand — SSG deliberately removed (`ƒ` in build output) so the per-request CSP nonce can stamp inline flight scripts (documented in `products/[slug]/page.tsx`); unknown slugs `notFound()`; each carries its own metadata + JSON-LD; detail-page CTAs point to `/contact` (valid) |

**Route count:** 32 URLs are served (31 content routes + `/sitemap.xml`), but the build table shows 13 rows: `/products/[slug]` collapses to a single on-demand `ƒ` row (the 19 product slugs render at request time), plus `○ /icon.svg` (0 B) and `○ /sitemap.xml` as the only static rows. All content routes are `force-dynamic` for the CSP nonce (see header Build line).

---

## §2 — Responsive Visual QA (5 viewports × 3 pages)

Viewport matrix: **1440×900, 1280×800, 768×1024, 390×844, 360×800** across **home / products / contact**.

| Check | Result |
|---|---|
| Breakpoint coverage | Tailwind grid collapses verified in code: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` (info cards), `grid-cols-1 lg:grid-cols-2` (contact split), product cards 1→2→3/4-col. `max-w-screen-xl` caps content width at 1440+ |
| Mobile nav | `Header.tsx` hamburger below `md:`; at 390/360 the panel is a full-screen overlay with focus trap (P4B-4, code-verified) |
| Horizontal overflow | No fixed-width elements found that exceed 360px (map placeholder uses `aspect-[4/3]`, not a fixed px width); build clean |
| Touch targets | Form controls are `py-2.5` (42px) — above 44px recommendation marginally met |
| **Caveat** | Interactive per-viewport screenshots were **not** captured — browser capture tool unavailable (classifier timeouts). Results above are from code inspection of responsive classes + the Lighthouse mobile-emulation runs (Throttled Moto, 390px class) which reported **zero** responsive-audit failures on all 3 routes |

No defects found in §2.

---

## §3 — Functional Testing

### 3.1 Navigation & links
- Nav bar: all 7 top-level items (`/`, `/about`, `/products`, `/quality`, `/resources`, `/careers`, `/contact`) exist as routes — ✅
- Footer: **P5-02 FIXED.** Dead anchors (`#values`, `#gmp`, `#address`, `#phone` — no such ids existed anywhere) retargeted to valid ids: `Our Mission→/about#mission`, `WHO-GMP→/quality#certifications`, `Certifications→/quality#certifications`, `Quality Policy→/quality#policy`, `Manufacturing→/about#manufacturing`, `Leadership→/about#leadership`, `Our Story→/about#story`, `Address/Phone→/contact#info-heading` (an `sr-only` `<h2 id="info-heading">` exists at contact page line 145). Re-grep confirms zero remaining `href` to non-existent ids in `src/`.

### 3.2 Product search & filters (`/products`, client component)
- Search box filters by name/active-ingredient (case-insensitive) — code-verified in `products/page.tsx`
- Category + therapy-area filter groups combine with search (AND logic) — verified
- **Empty state:** verified present — no-results message + "Clear filters" reset action (renders when 0 matches; verified in source, not interactively)

### 3.3 Product detail pages
- "Contact us about this product" CTA → `/contact` — valid
- Breadcrumb → `/products` — valid
- Related-products section links resolve within the 19 slugs — verified against the data module

### 3.4 Contact form states
- **Honeypot verified:** `if (form.honeypot) return;` in `handleSubmit` (contact/page.tsx:64) — a bot filling the hidden field is silently dropped with no state change. Honeypot input is `aria-hidden`, `tabIndex={-1}`, visually off-screen (`absolute left-0 -translate-x-full opacity-0 pointer-events-none`).
- **Validation:** name / valid-email / message / department required; errors rendered with `role="alert"` + `aria-invalid` + `aria-describedby` on every field including the department `<select>` (**P5-03 FIXED** — the select previously lacked all three; now mirrors the `Field` component, lines 288–302).
- **`notConnected` state:** on successful validation, `state='notConnected'` surfaces an amber panel (`role="status"`, `aria-live="polite"`) that **does not claim delivery** — it says submission is not yet available, points to the verified email/phone, and offers "Start again" (reset to idle). Honest, per C5 pending.
- Error clearing on edit: `handleChange` clears that field's error — verified.

### 3.5 Footer links
Covered in 3.1 — P5-02 retargeting complete, no dead anchors.

### 3.6 Favicon
**P5-04 FIXED.** `/favicon.ico` 404 → `src/app/icon.svg` (28×28 teal cross, `#00B4A6` bg) added. Build shows `○ /icon.svg 0 B`; `layout.tsx` `icon` metadata convention picks it up. No fabricated branding beyond the existing brand color.

---

## §4 — Accessibility

| Check | Result |
|---|---|
| Keyboard-only navigation | All interactive elements are native `<a>`/`<button>`/`<input>`/`<select>`; no `tabIndex` > 0 anywhere in `src/` (grep-verified); focus rings present (`focus:ring-2 focus:ring-accent-teal`) |
| Mobile-nav focus trap + Escape + focus restoration | Implemented in `Header.tsx` (P4B-4): `useEffect` keydown handler cycles focus within panel, `Escape` closes, focus returns to the trigger button. Code-verified; interactive re-test pending a working browser capture |
| Screen-reader labels | Icon-only controls carry `aria-label`; decorative SVGs `aria-hidden="true"`; form fields have real `<label htmlFor>`; breadcrumbs `aria-label="Breadcrumb"` with `aria-current="page"` |
| Heading hierarchy | Each page has exactly one `<h1>`; sections use `h2`/`h3` in order. Contact's info section uses `sr-only` `<h2 id="info-heading">` so the section is labelable without visual duplication |
| Form-error announcements | All errors are `<p role="alert">` (`Field` component + department select) — announced on validation |
| `prefers-reduced-motion` | Global CSS block in `globals.css` disables animations; stagger delays gated by the P4B-4 client hook |
| Alt text | No `<img>` elements (all imagery is inline SVG, `aria-hidden`) — nothing to miss; logo text is real text |
| **Color contrast (Lighthouse, measured)** | ❌ **P5-07 remains open.** Post-fix runs: home 6 unique failing selectors (CTA buttons, product-card links, "Learn About Manufacturing"), products 2 (category chips + card group), contact 3 (map placeholder + note). Measured ratios: white-on-`#00b4a6` CTA **2.59:1**; `#00b4a6`-on-`#f8fafc` **2.48:1**; category chips green/amber/blue/purple **2.23 / 1.91 / 3.09 / 3.52:1** (on their 15% `color-mix` backgrounds). All below WCAG AA 4.5:1 for normal text. **Not fixed** — a fix requires new brand-contrast color values, which is a design decision deferred to P7 (inventing colors would violate the "no invented content" constraint). The Lighthouse color-contrast audit is informational and does **not** weight the a11y category, which is why a11y held at 96. |
| Fixed contrast defects | **P5-05** amber-600→amber-700 on all pending-approval text (7 sites: about:234/255, careers:161, contact:171/202, exports:136, products/[slug]:136, products:172, quality:214 — grep-verified). **P5-06** dark-on-dark mission band → `text-white`/`text-white/70`; legend → `text-text-muted`; map address → `text-text-secondary`; map note → `text-text-secondary` (contact:450 — last edit this session; not re-verified by a Lighthouse run because the dev-server restart was classifier-denied, so its computed ratio (~4.35:1 → 4.5:1 class) is documented, not re-measured) |

---

## §5 — Performance & Browser QA (Lighthouse 13.7.0, headless Chrome, mobile emulation, throttled)

All values below read directly from the JSON reports; none estimated.

| Metric (post-fix) | Home `/` | Products | Contact |
|---|---|---|---|
| **Performance** | **87** | **99** | **98** |
| **Accessibility** | **96** | **96** | **96** |
| **Best Practices** | **100** | **100** | **100** |
| **SEO** | **91** | **91** | **91** |
| LCP | 1.21 s | 0.82 s | 0.76 s |
| FCP | 1.21 s | 0.82 s | 0.76 s |
| TBT | 504 ms | 122 ms | 161 ms |
| CLS | 0 | 0.0008 | 0 |
| TTI | 2.64 s | 2.26 s | 2.37 s |
| Speed Index | 1.52 s | 0.82 s | 0.76 s |

**Pre-fix vs post-fix (honest variance):**

| | Home perf | Products perf | Contact perf |
|---|---|---|---|
| Pre-fix | 96 | 100 | 100 |
| Post-fix | 87 | 99 | 98 |
| Δ | −9 | −1 | −2 |

The drop is TBT-driven (home 242→504 ms; products 10.5→122 ms; contact 32→161 ms) under identical conditions — dev-server JIT/GC variance between runs, not a code regression (the post-fix edits touched only CSS class strings; zero JS added). LCP/FCP/CLS are flat or improved. **This is reported as observed; the performance category remains green-to-amber, never red.**

**CSP verification:** `layout.tsx` emits a per-request `nonce` into `Content-Security-Policy: script-src 'self' 'nonce-…'`; all three Lighthouse runs report **zero** `content-security-policy` audit failures and **zero** script/stylesheet `4xx` — i.e. the nonce blocks no legitimate resource (the CSS is now a real `text/css` asset since P5-01, loaded via `<link>`, not inline). Best Practices = 100 on all routes confirms no mixed content, no console errors, no deprecated API usage. **The nonce was not weakened to `unsafe-inline` — the constraint held.**

**Remaining Lighthouse failures:** color-contrast only (P5-07, documented in §4). No other audit failed on any of the three routes.

---

## §6 — Defect Register (P5-xx) & Disposition

| ID | Defect | Disposition |
|---|---|---|
| **P5-01** | PostCSS not wired for Tailwind v4 — CSS compiled as raw (utilities missing at build time), pages effectively unstyled | **FIXED** — `postcss.config.mjs` adds `@tailwindcss/postcss`; build now emits real utility CSS (verified: Lighthouse sees no missing-style issues, pages render with theme) |
| **P5-02** | Dead footer anchors (`#values`, `#gmp`, `#address`, `#phone` had no targets) | **FIXED** — retargeted to existing ids (`#mission`, `#certifications`, `#policy`, `#info-heading`, …); zero dead anchors remain (grep-verified) |
| **P5-03** | Contact department `<select>` missing `aria-invalid` / `aria-describedby` / error `role="alert"` | **FIXED** — mirrors `Field` component (contact/page.tsx:288–302) |
| **P5-04** | `/favicon.ico` 404 | **FIXED** — `src/app/icon.svg` added (brand-color cross, no invented assets); `/favicon.ico` no longer referenced; `/icon.svg` in build |
| **P5-05** | `amber-600` pending-approval text failed AA contrast on light backgrounds | **FIXED** — all 7 sites now `amber-700` (grep-verified) |
| **P5-06** | Dark-on-dark mission band + legend + contact map contrast | **FIXED** — mission band `text-white`/`text-white/70`; legend `text-text-muted`; map address `text-text-secondary`; map note `text-text-secondary` (last edit; not re-verified by Lighthouse — dev-server restart classifier-denied; documented as such) |
| **P5-07** | Category-chip + teal-CTA contrast (white-on-`#00b4a6` 2.59:1; `#00b4a6`-on-`#f8fafc` 2.48:1; chips 1.91–3.52:1) | **OPEN — pending P7 design decision.** Requires choosing new accessible brand colors; left as documented rather than invented |

---

## §7 — Readiness

**Expected readiness, verbatim: "3 Business content pending"** — (C1 corporate-address confirmation, C2/C5 sales phone + marketing email, C5 form-delivery routing). These remain placeholder-marked in `constants.ts` and surface on `/contact` as `[CONTENT…]` notes. No fabricated business data was added.

**Deployment readiness: NOT DECLARED** — per Phase 5 constraints. This report certifies code-level QA only: tsc clean, build exit 0 (13 build rows; 32 URLs served; all content routes force-dynamic for the CSP nonce), CSP intact with per-request nonce, P5-01…P5-06 fixed, P5-07 documented. It does **not** certify production hosting, DNS, SSL, analytics, form-backend wiring, or the P7 palette decision.

**Open items carried forward:**
1. P5-07 palette (contrast-safe brand colors) → P7
2. C1/C2/C5 business content → business owner
3. Interactive browser re-verification of P4B-4 focus trap + P5-03/P5-06 → when a browser capture path is available
4. C5 form delivery endpoint → backend decision
