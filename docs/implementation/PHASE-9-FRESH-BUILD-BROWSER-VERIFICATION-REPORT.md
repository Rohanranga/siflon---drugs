# Phase 9 — Fresh-Build Browser Verification Report

**Project:** Siflon Drugs website (`siflon-drugs-website-new`)
**Date:** 2026-12-05
**Mandate:** Phase 9 — Fresh-Build Browser Verification (QA only). Verification/reporting only: no source, content, configuration, or build changes; no deploy/commit/push; server process not touched; failures recorded, not fixed.
**Overall verdict:** **BLOCKED** — fresh build **not confirmed** at runtime (production server on :3302 is running a pre-Phase-8C build); all browser/runtime tests **BLOCKED**; offline consistency checks **PASS**. **Deployment readiness is NOT declared.**

---

## 1. Date / Environment

| Item | Value |
|------|-------|
| Date | 2026-12-05 |
| Target | Siflon Drugs only. Live `https://www.siflondrugs.com/` reference only — not tested, not modified |
| Working tree | `website/siflon-drugs-website-new` |
| On-disk build | Next.js 15.5.29 / React 19.3.1, `output: 'standalone'`, BUILD_ID **`tJ3IscA-NzFXEuArnLIAo`** (Phase 8C build, 12/5/2026 9:22 PM) |
| On-disk CSS | `.next/static/css/` holds exactly one file: **`5ea251586154b72c.css`** (12/5/2026 9:22 PM) |
| Browser tooling available | REA MCP (`capture_browser_scenario`, `inspect_web_page`, Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`) — **not used**: blocked by stale server (see §2, §4–§7) |
| QA screenshots | `qa-screenshots/phase-9/` — **not created** (no screenshots could be taken; see §5) |

---

## 2. Server Status & Freshness Evidence — **FAIL (stale)**

**Verdict vocabulary note:** a running-but-stale server is a *failure of the freshness requirement*, not merely a limitation: it actively invalidates any browser-verification claim against the current build.

### Process inventory (observed, not touched)

| PID | Process | Started |
|-----|---------|---------|
| 43316 | `pnpm start -p 3302` (parent) | 12/5/2026 1:56:54 AM |
| 4976 | `next start -p 3302` (node, listener on `:::3302`) | 12/5/2026 1:56:54 AM |

Server start (1:56:54 AM) **predates the Phase 8C build (9:22 PM)** by ~7.5 hours. Per the mandate, the server was not started, restarted, stopped, or replaced by this phase.

### Freshness probes (run against the live :3302 server, actual responses)

| Probe | Result | Interpretation |
|-------|--------|----------------|
| GET `/_next/static/css/3b52824e31f679cd.css` (asset referenced by **served** homepage HTML) | **HTTP 400** | Stale historical identifier — and the server cannot even serve it; it is absent from the on-disk build |
| GET `/_next/static/css/5ea251586154b72c.css` (the **current** on-disk build's CSS) | **HTTP 404** | Current-build asset unknown to the running server |
| GET `/_next/static/chunks/app/layout-7659c5b68a3e8063.js` (referenced by served HTML) | **HTTP 400** | Absent from current build (build has `layout-702a73443e05080b.js`) |
| GET `/_next/static/chunks/main-app-8215d3c47e3d7df0.js` | **HTTP 200**, `application/javascript; charset=UTF-8` | Asset name shared by both builds → resolvable |
| Served `/products/praziquantel` body | `WHO-GMP` → **11**, `C₁9H` → **4**, `C₁₉H₂₄N₂O₂` → **0**, `Quality Standards` → **0**, `Quality Assurance` → **0**, `GMP Certified` → **0** | Served content is **pre-Phase-8C** — the Phase 8C corrections are absent at runtime |
| Served homepage JS chunk set | `17-1dfcb96ed7fe7411.js`, `1b55d6f2-bccda432b627afa8.js`, `297-48a62e9cf6501901.js`, `310-9dda914c7db3a740.js`, `app/layout-7659c5b68a3e8063.js`, `app/page-2c65680ba021628c.js`, `main-app-8215d3c47e3d7df0.js`, `polyfills-42372ed130431b0a.js`, `webpack-dc089a593f170bdb.js` | Layout chunk hash differs from the current build's `layout-702a73443e05080b.js` |

**Conclusion — freshness NOT established.** Four independent proofs of staleness: (1) served CSS 400s, (2) current CSS 404s on the server, (3) served layout chunk absent from current build, (4) served praziquantel page still contains 11× "WHO-GMP" and 4× `C₁9H`. The historical identifiers `3b52824e31f679cd.css` (old) vs `c75efc4607509811.css` (fresh, historical) were treated as historical identifiers exactly as mandated — the *actual* current identifier `5ea251586154b72c.css` was inspected and found **not servable** by the running server.

**Additional finding (D-01 sub-point):** the running server returns **HTTP 400 for asset references in its own served HTML** (stale CSS + layout chunk). Its in-memory asset manifest is pre-8C while on-disk assets are post-8C — so beyond being stale, the live server's pages have **broken CSS/JS references at runtime**.

**Mandate consequence (applied):** "If freshness cannot be established, report the limitation and do not claim successful browser verification." → All runtime/browser tests are recorded **BLOCKED** in §4–§7 and §14.

---

## 3. Route Verification (28 expected URLs) — **PASS, with stale-build caveat**

Executed against the live :3302 server (HTTP-level; stale build — results validate route wiring/headers, **not** the current build's rendering).

**Result: 28/28 → HTTP 200, 0 redirects.** Titles all present and correct; canonicals present on all routes.

| # | Route | Status | Redirects | Title | Canonical |
|---|-------|--------|-----------|-------|-----------|
| 1 | `/` | 200 | 0 | ✓ "Siflon Drugs" pattern | `https://www.siflondrugs.com` (absolute) |
| 2 | `/about` | 200 | 0 | ✓ | relative |
| 3 | `/products` | 200 | 0 | ✓ "Product Catalogue" pattern | absolute |
| 4 | `/quality` | 200 | 0 | ✓ | relative |
| 5 | `/exports` | 200 | 0 | ✓ | relative |
| 6 | `/resources` | 200 | 0 | ✓ | relative |
| 7 | `/news` | 200 | 0 | ✓ | relative |
| 8 | `/careers` | 200 | 0 | ✓ | relative |
| 9 | `/contact` | 200 | 0 | ✓ | absolute |
| 10–28 | `/products/{slug}` ×19 (albendazole, enrofloxacin, niclosamide-piperazine-salt, oxfendazole, toltrazuril, butaphosphon, clorsulon, closantel-amino-compound, closantel-base, closantel-sodium, diiodosalicylic-acid, fenbendazole, niclosamide, oxyclozanide, praziquantel, rafoxanide, triclabendazole, halquinol, nitroxynil) | 200 ×19 | 0 | ✓ "Name \| Veterinary Pharmaceutical API — Siflon Drugs" pattern | relative `/products/{slug}` ×19 |

- **Invalid slugs (genuine 404 check):** `/products/nonexistent-xyz-123` → **404** (genuine, body contains "404"); `/products/definitely-not-a-slug` → **404**. Not 200-with-empty-content — PASS.
- **Sitemap vs route data:** on-disk current-build sitemap (`.next\server\app\sitemap.xml.body`) = **28 URLs** (9 static + 19 product) — **exactly matches** the 19 slugs in `src/data/products.ts`; the served (stale) sitemap also reports 28 URLs. PASS.
- **Caveat:** because the server is stale (§2), these results do **not** validate the current build's output. Re-run required after server restart (see §14, §15).

---

## 4. Responsive / Viewport Verification — **BLOCKED**

Mandate §4 requires screenshots at 1440/1280/768/390/360px on 10 pages, saved to `qa-screenshots/phase-9/`. **Not performed.** Reason: the only available server is stale (§2); capturing viewports against it would produce evidence about the **wrong build**, and the mandate forbids claiming browser-verification success when freshness cannot be established. Browser tooling was deliberately **not** run for rendering tests. No screenshots exist for this phase (nothing was fabricated).

---

## 5. Screenshot Inventory

`qa-screenshots/phase-9/` — **does not exist** (directory not created; zero screenshots). Consistent with §4 BLOCKED.

---

## 6. Search / Filter / Interactive Results (§5A–5C) — **BLOCKED**

| Test | Status | Note |
|------|--------|------|
| A) Catalogue: search `enro` → Enrofloxacin, count readout, category filter, clear-filters, card→detail navigation, unknown-slug→404 | **BLOCKED** | Client-side catalogue (`src/app/products/page.tsx`) cannot be exercised at runtime against a stale build; unknown-slug 404 was instead verified server-side in §3 (PASS, stale caveat) |
| B) Mobile nav @ 390/360px (hamburger open/usable/navigate/close/keyboard) | **BLOCKED** | Mandate: do not claim pass from server-rendered HTML alone |
| C) Contact form states (no real submission, no backend) | **BLOCKED** | No browser session established |

---

## 7. CSS/JS MIME Types & Asset Results — **BLOCKED (runtime) / PASS (observed, stale caveat)**

- MIME probes on served assets: `main-app-8215d3c47e3d7df0.js` → 200 `application/javascript; charset=UTF-8` ✓. Stale-only assets `3b52824e31f679cd.css` and `layout-7659c5b68a3e8063.js` → **HTTP 400** (broken runtime references, see §2 / D-01).
- Full asset inventory, broken-image check, 404/500 asset sweep on the **current build**: **BLOCKED** — requires a fresh server.

## 8. Console Errors / CSP Violations (runtime) — **BLOCKED**

No browser session was run, so **no runtime console-error or CSP-violation evidence exists for this phase** (not claimed, not fabricated). Header-level CSP analysis (static, from server responses — recorded, not verified in a browser):

| Check | Result |
|-------|--------|
| CSP `script-src` nonce present | **PASS** — `script-src 'self' 'nonce-…'`, nonce rotates per request (two consecutive `/products/enrofloxacin` requests: `fch2f…F4=` vs `diYyw…rgY=` — expected per-request behaviour) |
| Header nonce vs HTML-embedded nonce (same request) | **PASS** — on `/products/fenbendazole`, all 21 `script nonce="…"` attributes in the response body carry one distinct value that **matches that same response's CSP header nonce** |
| `unsafe-inline` in `script-src` | **PASS (absent)** |
| `unsafe-inline` in `style-src` | **PRESENT** — pre-existing design choice (see D-02). Recorded only; not modified per mandate; not a weakening by this phase |
| Runtime CSP violations | **BLOCKED** (no browser run) |

Full served CSP (observed): `default-src 'self'; script-src 'self' 'nonce-…'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://www.siflondrugs.com; connect-src 'self' https://www.siflondrugs.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests`.

---

## 9. SEO / Metadata / Sitemap Results — **PASS (static, stale-build caveat) / BLOCKED (runtime)**

| Check | Result | Evidence |
|-------|--------|----------|
| `og:title`, `og:description`, `og:image`, `twitter:card` (served homepage) | **PASS** | All four present in served HTML |
| Structured data (`application/ld+json`) | **PASS** | 2 blocks in served homepage (WebSite + breadcrumb/site patterns) |
| Canonicals on all 28 routes | **PASS** | Pattern documented in §3 table |
| `robots.txt` | **PASS** | 200; `User-agent: * / Allow: / / Sitemap: https://www.siflondrugs.com/sitemap.xml` |
| `sitemap.xml` (served) | **PASS** | 200, 28 URLs |
| Referrer-Policy | **PASS (present)** | `strict-origin-when-cross-origin` |
| Permissions-Policy | **PASS (present)** | `camera=(), microphone=(), geolocation=(), interest-cohort=()` |
| X-Frame-Options | **PASS (present)** | `DENY` (complements `frame-ancestors 'none'`) |
| Runtime verification of metadata rendering | **BLOCKED** | No browser session |

**Caveat:** static metadata checks above were read from the **stale** server; values match current source expectations, but re-confirmation on a fresh build is required.

---

## 10. Offline Consistency (TypeScript / Build / Data Integrity) — **PASS**

| Check | Result | Evidence |
|-------|--------|----------|
| TypeScript | **PASS** | `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` → exit 0 |
| Production build re-run | **NOT RUN (deliberate)** | Mandate §8 permits a production build *only if it can run without disrupting the active server or overwriting files it needs*. The active :3302 server depends on the on-disk `.next` tree; rebuilding would disrupt it. The Phase 8C build (12/5/2026 9:22 PM, BUILD_ID `tJ3IscA-NzFXEuArnLIAo`, exit 0, 13 route rows + Middleware) stands as the current build |
| Sitemap vs route data | **PASS** | 28 URLs (9 static + 19 product) = 19 slugs in `src/data/products.ts` exactly |
| 19 product slugs | **PASS** | Intact (19 `slug:` data entries; 20th grep hit is the type definition, not data) |
| 12 verified Lineage-A spec sets | **PASS** | assay/shelfLife/standard/packing fields intact; `C₁₉H₂₄N₂O₂` live at products.ts:260; closantel name verbatim at products.ts:417; `C₁₉`… old `C₁9` only in the historical header comment L33–34 |
| Hyphenated "WHO-GMP" in `src/` + `public/` | **PASS — zero** | No hyphenated WHO-GMP reappeared |
| Forbidden "WHO Certified" / "Quality Certified" (capital C) | **PASS — zero** | No forbidden substitution |
| Retained lowercase "WHO certified" (source-verified, distinct) | **Intact — 15** | Unchanged, as Phase 8C recorded |
| Pharma/Group/Pipes content leakage | **PASS — no new leakage** | Only previously documented annotation comments (e.g. Footer.tsx L98) and the documented About-page group narrative |

**No failures were fixed** in this phase (mandate: record, don't fix — see §11 defect register).

---

## 11. Defect Register

| ID | Severity | Area | Finding | Evidence | Repro / Disposition |
|----|----------|------|---------|----------|---------------------|
| **D-01** | **High** | Runtime server | Production server on :3302 is running a **pre-Phase-8C build** (started 1:56:54 AM; build was 9:22 PM). Serves stale content (11× "WHO-GMP", 4× `C₁9H` on praziquantel) **and** returns HTTP 400 for its own stale asset references (`3b52824e31f679cd.css`, `layout-7659c5b68a3e8063.js`) while current-build assets 404 | §2 table | Owner restarts the :3302 server against the current `.next` build, then Phase 9 browser portion is re-run. **Not touched by this phase per mandate.** |
| **D-02** | Low (informational) | CSP design | `style-src` includes `'unsafe-inline'` alongside a per-request nonce for scripts — pre-existing design choice from earlier phases; not a regression, not fixed here | §8 CSP row | Requires a separate, explicitly authorized decision (removing `unsafe-inline` from style-src would be a security-config change outside QA scope) |
| **P5-07** | Low (carried) | Accessibility | Contrast issue open since Phase 5, still unresolved (re-verified at runtime once browser testing is unblocked) | Phase 5 report | Carried; no change made |

---

## 12. Blocked & Not-Performed Tests

| Test | Status | Reason |
|------|--------|--------|
| §4 viewport screenshots (10 pages × 5 widths → `qa-screenshots/phase-9/`) | **BLOCKED** | Stale server — screenshots would evidence the wrong build; no server restart permitted |
| §5A catalogue search/filter/interactive | **BLOCKED** | No runtime browser session |
| §5B mobile navigation @390/360px | **BLOCKED** | No runtime browser session; not claimed from HTML |
| §5C contact form states | **BLOCKED** | No runtime browser session |
| Runtime console-error sweep | **BLOCKED** | No browser session |
| Runtime CSP-violation check | **BLOCKED** | No browser session |
| Full asset-inventory / broken-image sweep on current build | **BLOCKED** | Requires fresh server |
| Production build re-run | **NOT PERFORMED (deliberate)** | Would disrupt the active server's on-disk `.next`; Phase 8C build stands (§10) |
| Deployment readiness | **NOT DECLARED** | Mandate: never label deployment-ready on tsc/build pass alone, and browser verification is incomplete |

---

## 13. Overall Verdict

| Area | Verdict |
|------|---------|
| Offline consistency (§10) | **PASS** |
| Route wiring / headers / static metadata, *stale-build caveats apply* (§3, §7, §9) | **PASS** |
| Fresh build confirmed at runtime (§2) | **FAIL — server is stale** |
| Browser verification (§4, §5, §6, §8) | **BLOCKED** |
| **Overall** | **BLOCKED** |

Per the mandate: *"If freshness cannot be established, report the limitation and do not claim successful browser verification."* — freshness **cannot** be established against the running :3302 server; **no successful browser verification is claimed for this phase**. The site is **not deployment-ready** (and was not declared so). **A remediation/re-verification pass is required:** owner restarts the server against the current build, then the BLOCKED browser/runtime tests are re-executed and this report's §2–§9 stale-caveat rows are re-run.

---

*End of Phase 9 report.*
