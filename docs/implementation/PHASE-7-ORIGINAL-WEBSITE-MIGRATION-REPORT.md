# PHASE 7 — ORIGINAL WEBSITE MIGRATION REPORT

**Date:** 2026-12-05
**Scope:** Extraction from the original-website crawl, content migration into the
redesigned Siflon Drugs website, and professional refinement — per the Phase 7
mandate (10 sub-phases).
**Companion document:** [PHASE-7-SOURCE-INVENTORY.md](./PHASE-7-SOURCE-INVENTORY.md)
(Step C — full source inventory with exact paths, sizes, and verification status).

---

## 0. Source, entity rule, and guardrails

- **Source (READ-ONLY):** `exisiting website/siflonpharma.com/siflonpharma.com/`
  — a Website Downloader Chrome Extension crawl of siflonpharma.com (≈296 files,
  ≈39 MB, saved 2026-12-05T07:21Z per `README.txt`).
- **Entity rule:** the crawl belongs to **Siflon Drugs & Pharmaceuticals Pvt.
  Ltd.** (finished veterinary formulations). The redesign target is **Siflon
  Drugs** (API maker, siflondrugs.com). Formulation-side data was treated as
  conflict/candidate material, never as Siflon Drugs fact. Shared group history
  was reused only with attribution ("Siflon group materials
  (siflonpharma.com)") and ⚑ verification-pending flags.
- **Guardrails:** no deploy/commit/push; no fabricated business information;
  CSP nonce never weakened; leaked Google Maps API key excluded permanently;
  no gambling content migrated (the crawl snapshot was clean, but the rule
  still applied); Next.js App Router architecture, 19 slugs, routes, and design
  system preserved.

---

## 1. Folder contents

See PHASE-7-SOURCE-INVENTORY.md §1 (Step A categorized listing). Summary:

| Category | Count / size | Disposition |
|---|---|---|
| Siflon-owned top-level HTML pages | 10 (≈0.12 MB) | All inspected |
| Siflon-owned images (`img/`, `products/`, `products/l/`) | ≈140 (≈2.6 MB) | Header-metadated; visual content unverified |
| Siflon-owned PDFs | 6 (≈30.4 MB) | Text-sampled with `python -I` |
| Vendor CSS/JS (`css/`, `js/`, `plugin/`, `rs-plugin/`, `font-awesome/`) | 80 (≈2.6 MB) | **Not migrated** |
| Downloaded external assets (`_external/` — fonts, GA, Maps JS) | 34 (≈1.6 MB) | **Not migrated** (contains leaked Maps key) |
| Crawl metadata (`README.txt`) | 1 | Inspected |

---

## 2. Documents inspected

See PHASE-7-SOURCE-INVENTORY.md §2 (Step B, prioritized small batches). All 10
top-level HTML files were read in full:

| Page | Size | Key findings |
|---|---|---|
| `about-us.html` | 11.3 KB | 1996 group history (Mr. R. Ananthaiah, PTFE origin, six areas); formulation capacities at ALEAP (3,000 KL oral liquids / 300 T granulation / 200 T dry powders p.a.) = **Siflon-Pharma conflict data, not API fact** |
| `our-products.html` | 49.6 KB | ≈70 finished formulation brands, 5 tabs; **no CAS numbers, no API purity/yield, no API technical data for the 19 slugs**; legacy spelling defects recorded verbatim |
| `quality.html` | 9.2 KB | Three pillars (Customer Focus / Leadership / Process Approach); **zero certification numbers in the entire crawl** |
| `careers.html` | 8.3 KB | Genuine "join us" + culture copy; **no gambling content in this snapshot**; CV + cover letter to `career@siflonpharma.com` (⚑ unverified) |
| `contact.html` | 8.4 KB | Legacy Siflon-Pharma contact block (C1 candidate); form posts to `.` (no backend); **leaked Google Maps API key in loaded JS — excluded permanently** |
| `our-outlets.html` | 13.9 KB | Siflon Vet Pharma franchisee network; intro is a careers-text copy-paste (legacy defect, not reproduced) |
| `site-presentation.html` | 8.1 KB | Unverified YouTube embed; region hints already tracked as I3/I4 |
| `download-brochure.html` | 9.2 KB | Links the six PDFs (one 15.9 MB scanned file with zero extractable text) |
| `index.html` | — | Crawl root |
| `README.txt` | 0.2 KB | Crawl metadata (date, tool) |

PDFs (6): all text-sampled via `docs/scripts/phase7_pdfmeta.py`
(stdlib-only, `python -I`). All are Siflon-Pharma formulation documents; `Poultry.pdf`
is the source of the I6/legal-name candidate and the ALEAP/Pragna Nagar
factory address. **None migrated** (see §7).

---

## 3. Images / assets

See PHASE-7-SOURCE-INVENTORY.md §3 (Step B — dimensions from file headers via
`docs/scripts/phase7_imgmeta.py`, `python -I`). Raster content is recorded as
**"unverified (visual)"** per project rule; no visual descriptions were
invented.

- **Already integrated in Phase 6 (byte-matched, not re-copied):**
  `quality1/2.jpg` → `public/images/quality/lab-1/2.jpg`;
  `img-service-1.jpg` → `public/images/manufacturing/service-1.jpg`.
- **Candidate assets identified but NOT migrated this phase** (Siflon-Pharma
  branded imagery or unverified visuals): `img-service-2/3.jpg`,
  `square02/03/04.jpg`, `explore-1.png`, `pet.jpg`, `location-map.png`,
  `products/*.jpg` (70 thumbs) and `products/l/*.jpg` (69 full images) — the
  latter are finished-formulation product imagery, **not** API imagery.
- **Not migrated (vendor/untrusted):** everything under `css/`, `js/`,
  `plugin/`, `rs-plugin/`, `font-awesome/`, `_external/` (including the
  leaked Maps key file).
- **Logos:** `img/logo.png` (1200×539) and `logo2.png` (174×80) are the
  Siflon-Pharma wordmark — **not** the Siflon Drugs logo; excluded as brand
  assets.

---

## 4. Content migrated

All migration edits were confined to the active redesigned website; each was
tsc-verified before checkpointing (Batches 1–6, see
DEVELOPMENT-PROGRESS.md "Migration Decisions").

| Batch | What migrated | How |
|---|---|---|
| 1 — About | 1996 group history, founder (Mr. R. Ananthaiah), PTFE origin, backward/forward vertical integration, six group areas, quality motto | Migrated with "Source: Siflon group materials (siflonpharma.com)" attribution + ⚑ verification-pending footnote; Siflon-Pharma formulation capacities excluded |
| 2 — Quality | Three-pillar quality philosophy (Customer Focus / Leadership / Process Approach) | Migrated as narrative with ⚑ footnote; certification numbers intentionally **not** stated (Q1/Q2 stay pending — the crawl contains none) |
| 3 — Careers | "Life at Siflon" culture narrative (people as most valuable asset; inspiring, approachable, visionary leadership) | Migrated with ⚑ attribution footnote; vacancy list kept **empty** (H1); `career@siflonpharma.com` shown flagged ⚑ unverified, explicitly "not confirmed as a Siflon Drugs address"; empty state cites CV + cover-letter application note |
| 4 — Contact / C1 | Legacy Siflon-Pharma contact block → **C1 candidate only** | ⚑ flags at every display point: contact card note, map placeholder, `Footer.tsx`, legacy `layout.tsx` footer, `FACILITY_INFO.addresses.corporate` comment; the enquiry form keeps its honest `notConnected` C5 state (no fake "message sent" claims); leaked Maps key excluded |
| 5 — Resources | No PDF migration | Resources page keeps a clear empty state ("No Documents Available Yet" + Request Documentation CTA to `/contact`); decision comment added above `RESOURCES` |
| 6 — Product catalogue | No data values migrated | Crawl contains no API technical data for the 19 slugs (only ~70 formulation brands); `src/data/products.ts` header records this; legacy spelling defects noted verbatim, never silently corrected; architecture/routes/19 slugs unchanged |

No fabricated business information was introduced anywhere. Siflon Drugs
remains separate from Siflon Pharma/Group in all migrated text.

---

## 5. Product information updated

- **No product data values were changed or invented.** The crawl's
  `our-products.html` lists finished formulation brands only — no CAS numbers,
  no API purity/yield/appearance/solubility/assay fields for the 19 Siflon
  Drugs API slugs.
- `src/data/products.ts` header now documents this outcome (Phase 7, Batch 6
  note) and reaffirms the verbatim-legacy-typo policy.
- Per-entry `notes`/`categoryFlagged` fields from prior phases remain intact
  (e.g., Enrofloxacin and Diiodosalicylic Acid category flags, Nitroxynil
  legacy-image bug note, Triclabendazole missing Chemical Name).
- P1–P7 product-data items remain open — the crawl cannot close them.

---

## 6. Pages refined

| Page | Refinement |
|---|---|
| `/about` | Group-footprint section ("five businesses") with attributed source comment + standard ⚑ footnote block |
| `/quality` | Quality-philosophy section with three pillars and ⚑ footnote; cert-status rows still driven by `CERTIFICATIONS` pending placeholders |
| `/careers` | Culture narrative block, ⚑ attribution, honest empty-state vacancy card, application-note block flagging the unverified career email |
| `/contact` | Contact card address now carries the C1 "as reported in Siflon group materials; pending C1 review" note; map placeholder has a ⚑ paragraph; form untouched (C5 `notConnected`) |
| `/resources` | Empty state verified honest; decision comment above `RESOURCES`; no fake download links exist anywhere (`ResourceCard` is unreachable while `RESOURCES` is empty) |
| `Footer.tsx` + legacy `layout.tsx` footer | ⚑ "C1: address pending business verification" line beneath the corporate address at both display points |
| `src/lib/constants.ts` | `FACILITY_INFO.addresses.corporate` annotated as C1 candidate from the crawl; grep-proved zero in-src consumers of that field, so no public claim changes |

No new routes; no architecture changes; design-system classes only.

---

## 7. Assets integrated

- **No new files were copied into `public/` in Phase 7.** The Siflon-clean
  assets (34 images) were integrated in Phase 6; Phase 7 confirmed
  byte-matches rather than re-copying.
- **Documents:** all six crawl PDFs were **not** migrated — they are
  Siflon-Pharma formulation documents, and the 15.9 MB root brochure is a scan
  with zero extractable text. Resources keeps its empty state; if the business
  later confirms which are Siflon-Drugs-published documents, they can be copied
  to `public/downloads/` in a follow-up.
- **Excluded:** vendor CSS/JS, `_external/` (fonts, GA, the file containing
  the leaked Google Maps key — never propagated), Siflon-Pharma wordmark
  logos, and all branded formulation product imagery.

---

## 8. Conflicting / unverified claims (register)

| Item | Nature | Status |
|---|---|---|
| **200 T dry powders / 3,000 KL oral liquids / 300 T granulation p.a.** (ALEAP) | Siflon-Pharma formulations capacity — conflicts with redesign `FACILITY_INFO.capacity` (350 MT/yr API) | Kept as separate-entity datum; not migrated; conflict recorded in source inventory §2.1 |
| **Corporate address** (Plot 76 & 77, Manu Residency Phase-1, Mytri Nagar, Madinaguda, Miyapur, Hyderabad-500050) | C1 candidate from legacy Siflon-Pharma contact block | Flagged ⚑ at all 5 display points; not asserted as Siflon Drugs fact |
| **`career@siflonpharma.com`** | Siflon-Pharma domain; unverified | Shown flagged ⚑, explicitly "not confirmed as a Siflon Drugs address" |
| **Group history claims** (1996 founding, founder, vertical integration, motto, six areas) | Reusable but second-hand crawl data | Migrated with attribution + ⚑ "await confirmation by Siflon management" |
| **Quality pillars** | Same as above | Migrated narrative only; no cert numbers (none exist in the crawl → Q1/Q2 stay open) |
| **Export region hints** (Mexico/Ethiopia/Turkey/Russia from `site-presentation.html`) | Already tracked | Remains I3/I4 pending; not promoted to facts |
| **Legal name** ("Siflon Drugs & Pharmaceuticals Pvt. Ltd." from `Poultry.pdf`) | I6 candidate | Recorded as candidate only |
| **Leaked Google Maps API key** (`AIzaSy…ro_U` in `_external/…maps.googleapis.com/…`) | Compromised credential | Excluded permanently; never propagated |
| **Legacy spelling defects** ("METRONIDAOLE", "Cynacobalamine", "Broucher") | Source defects | Recorded verbatim; never silently corrected, never migrated |

---

## 9. Missing information (open items)

Carried forward, unchanged by this phase: **I3/I4** (export country count +
region mapping), **Q1/Q2** (ISO / WHO-GMP details), **P1/P3** (product
specifications), **H4** (careers approval process), **P5-07** (contrast
palette → P7 decision), **C1/C2/C5** (contact block, technical/PV emails, form
routing destinations), **H1** (vacancy list). Additionally from this crawl:
career-email confirmation, ALEAP factory address (I6/legal-name related), and
the Triclabendazole finished-tablet cross-reference (Trisif-900 — only if the
business confirms).

**Deployment readiness is NOT declared** — pending business content and the
P5-07 palette decision.

---

## 10. Technical verification

**Completed in this phase (Step E):**

- `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` → **exit 0**
  (run after each migration batch and at the end of Step E).
- `pnpm build` (`next build --no-lint`) → **exit 0**. Fresh `.next`
  production build present on disk: 13 build rows — `ƒ /`, `/about`,
  `/careers`, `/contact`, `/exports`, `/news`, `/products`, `/products/[slug]`,
  `/quality`, `/resources`, `/_not-found` (all content routes force-dynamic for
  the per-request CSP nonce; 19 product slugs served on demand), plus
  `○ /sitemap.xml` (28 URLs) and `○ /icon.svg` static; middleware 34.1 kB;
  shared First Load JS ≈102 kB.
- **No fake links:** grep-verified zero `.pdf` references in `src/` and zero
  `*.pdf` files in `public/`; `ResourceCard` render path unreachable.
- **No leaked material:** the Maps key string is absent from `src/`,
  `public/`, and every migrated page (excluded at the crawl boundary).
- **Entity separation:** grep of `src/` for `siflonpharma` /
  "Siflon group materials" / `⚑` confirms every migrated claim carries
  attribution and a verification flag.

**REA browser-screenshot verification (completed 2026-12-05 against the running
production server on port 3302):**

- **Important environmental caveat (serving/build mismatch, not a Phase-7
  source defect):** the running `next start -p 3302` process serves an **older
  `.next` build than the fresh one on disk**. The home page references the CSS
  bundle `/_next/static/css/3b52824e31f679cd.css`, which the running server
  answers with **HTTP 400 `text/html`** (verified directly: 400 +
  `text/html; charset=utf-8`). The on-disk fresh build's CSS bundle is a
  *different* file (`c75efc4607509811.css`). All home JS chunks referenced by
  the served HTML return **200** `application/javascript`. Consequence: every
  route renders the full server-rendered DOM **unstyled**, and each route logs
  one console error (strict-MIME stylesheet refusal: `css/3b52824e31f679cd.css
  … its MIME type ('text/html') is not a supported stylesheet MIME type`).
  `/contact` additionally loads a JS chunk
  (`/_next/static/chunks/app/contact/page-663795842eefe741.js`) that the stale
  server also 400s, so the contact form's client-side state machine is dead at
  runtime on this server. **A server restart (TaskStop first, per project rule)
  would serve the on-disk build and this defect chain disappears.**

- **Routes / status codes — PASS:** all 10 verified routes returned HTTP 200
  with complete server-rendered DOM on the running server: `/`, `/about`,
  `/quality`, `/products`, `/products/enrofloxacin` (representative product
  detail), `/exports`, `/careers`, `/contact`, `/resources`, `/news`.
- **Viewports 1440 / 1280 / 768 / 390 / 360 — CAPTURED (rendering unstyled,
  see caveat):** home at 1440×900 (`p7-home-1440x900.png`), about / quality /
  products / product-detail / exports / careers at 1440×900 (`p7-about-…`,
  `p7-quality-…`, `p7-products-…`, `p7-product-detail-1440x900.png`,
  `p7-exports-1440x900.png`, `p7-careers-1440x900.png`), home + products +
  contact at 1280×800, home at 768×1024, 390×844 and 360×800. All PNGs
  validated by magic bytes + SHA-256. Files in
  `docs/implementation/qa-screenshots/`.
- **Product search — PASS (DOM-verified @1280×800):** typing "enro" in the
  search box reduced the grid; a `wait_for` on the live-DOM counter
  "Showing 1 of 19 products" **completed**, and the result card
  "Enrofloxacin" was present (locator resolution confirmed its live-DOM
  existence). Screenshots: `p7-search-fill-enro-products-1280x800.png`,
  `p7-search-counter-verified-products-1280x800.png`,
  `p7-search-result-visible-products-1280x800.png`.
- **Contact form — C5 idle state PASS (DOM-verified @1280×800):** all four
  scenario steps completed (completeness `complete`): page load, the C5
  disclaimer block ("Online submission will be enabled once form routing is
  confirmed (C5)…") present in live DOM, "Send Message" button visible,
  `select#department` present. Screenshots: `p7-contact-load-contact-…`,
  `p7-c5-disclaimer-dom-contact-…`, `p7-send-button-visible-contact-…`.
- **Contact form — `notConnected` state NOT VERIFIED at runtime:** this state
  is client-side React, and the contact JS chunk 400s on the stale server, so
  the state transition could not be exercised. **Source-verified only**
  (`src/app/contact/page.tsx`: `FormState = 'idle' | 'notConnected'`, amber
  "Online submission is not yet available" box, no fake success path).
- **Mobile navigation NOT VERIFIED at runtime (honest negative):** two
  bounded REA attempts at 390×844 (10s and then 30s click budgets, with a
  2.5s post-load settle) both failed at the *tool's* post-click analysis layer
  ("Analysis operation timed out"), with post-click screenshots byte-identical
  to pre-click (same SHA-256) — so the open-state overlay was never observed.
  The hamburger button itself is confirmed in the served SSR HTML
  (`aria-label="Open menu"`, `md:hidden`, `aria-expanded="false"`), home JS
  chunks all serve 200 so the toggle is wired live; the unstyled overlay could
  not be proven open. **Source-verified only** (`src/components/Header.tsx`:
  open overlay `role="dialog" aria-modal="true" aria-label="Mobile
  navigation"` with 7 nav links + Contact Sales; close button
  `aria-label="Close menu"`). Evidence: `p7-events-p7-mobilenav-390x844.txt`,
  `p7-events-p7-mobilenav2-390x844.txt`.
- **CSP nonce — PASS (wire-verified):** the `Content-Security-Policy` header
  on content routes is a per-request `nonce-<32 base64>` with
  `script-src 'self' 'nonce-…'`; the same nonce is present on the CSS link and
  every script tag in the served HTML; `unsafe-inline` is **not** in
  script-src; no CSP-violation events in any retained console stream.
- **Browser console errors — FAIL (root-caused to the serving/build
  mismatch, not Phase-7 source):** every route logs the CSS strict-MIME error
  above; `/contact` additionally logs the contact-chunk script MIME refusal.
  No other console errors, CSP violations, or page-error events were observed
  in any retained event stream (events files: `p7-events-*.txt` in the
  screenshots directory).
- **Metadata / canonical / JSON-LD — PASS:** the served home head contains the
  WebSite JSON-LD, per-page `<title>`/description from `generateMetadata`,
  and canonical links; `/sitemap.xml` serves the 28-URL sitemap.

**Net result:** content/structure checks all PASS; the only failures are the
stale-build serving mismatch (CSS 400 → unstyled render + one console error
per route; contact chunk 400 → form state machine inert), which is a
server-environment issue resolvable by restarting the server against the
fresh on-disk build — and two runtime checks (mobile-nav open state, contact
`notConnected`) recorded as NOT VERIFIED at runtime rather than claimed,
pending that restart.

---

## §11 — Reconciliation note (source-folder correction, 2026-12-05, audit)

*Additive correction to §0 and the historical record above. No historical finding in §0–§10 is erased. This note records the corrected source-folder identification discovered during the Source Correction & Content Reconciliation Audit. Full detail: [DRUGS-SOURCE-CORRECTION-AUDIT.md](./DRUGS-SOURCE-CORRECTION-AUDIT.md).*

- **Corrected authority.** Phase 7's source-of-record (this report's §0) was the **Siflon Pharma crawl** — `exisiting website/siflonpharma.com/siflonpharma.com/` (Lineage C). The **primary authoritative Siflon Drugs source** is a *different* folder: `exisiting website/www.siflondrugs.com/www.siflondrugs.com/` (Lineage A), a Website-Downloader crawl of the genuine original Siflon Drugs site, saved 2026-12-05T09:54Z. Phase 7 worked from the **wrong authority** and the Pharma crawl should be treated as candidate/conflict material only — which is exactly the entity rule this report already applied. That rule remains correct; what was corrected is *which folder is the primary authority*.

- **A genuine Drugs source exists with full API spec data.** Lineage A contains **12 product detail pages with complete spec sets** (Standard, CAS, formula, assay, solubility, packing) plus 12 catalogue thumbnails and 11 local product PNGs. The Phase 7 finding that the source "contains no API technical data for the 19 slugs" was **true of the Pharma crawl** but **does not hold for the genuine Drugs source.** The 12-spec set is verified and is now the authority for the 12 slugs it covers; the remaining 7 slugs (`halquinol`, `enrofloxacin`, `niclosamide-piperazine-salt`, `oxfendazole`, `toltrazuril`, `albendazole`, `nitroxynil`) trace to an **earlier crawl of the same www.siflondrugs.com site** (Lineage B, `docs/research/probe/raw/`, dated 2026-11-27, 19-product state) and are genuine Drugs legacy-state content — **not** Pharma material. The catalogue appears to have **shrunk 19 → 12** between the Nov and Dec crawls; business confirmation is required before promoting those 7 (audit §8 B-7).

- **`products.ts` header claim.** The header note in `src/data/products.ts` (lines 9–15) that the catalogue "has no API technical data" was written against the Pharma crawl and is now **invalidated** for the 12-slug subset; it should be re-based on the genuine 12-spec set (audit §6, §11 step F).

- **Open items I3/I4 resolvable.** The genuine Drugs `exports.html` carries a **32-country / 5-region table** (Asia 10, South America 5, Africa 6, Europe 7, Middle East 5), which resolves I3/I4 (export country count + region mapping). The stale `exports/page.tsx` "3 legacy regions" note (Mexico/Ethiopia/Turkey/Russia) is out of sync and correctable (audit §6, K-7). Source defects in that table (Mexico listed under South America; "Ethopia" misspelling) are **flagged, not silently corrected**.

- **Careers email.** The genuine Drugs `careers.html` lists `career@siflondrugs.com` (line 172). The `career@siflonpharma.com` value shown ⚑ in `/careers` (Phase 7 Batch 3) is **correctable** to the genuine Drugs address (audit §6, K-5).

- **Founder / PTFE / "chemical engineer".** Genuine `about-us.html:231` publishes "Founded in 1996 by Mr. R. Ananthaiah…" and `about-us.html:191–192` publishes "The founder being a chemical engineer…" — so the founder name, PTFE/group history, and the chemical-engineer detail **are** published on the genuine Drugs site (group-flavoured wording). This supersedes the legacy register's "founder name MISSING" entry and corrects the earlier UNVERIFIED status of the chemical-engineer detail (audit §6, F-5 corrected).

- **Guardrails unchanged.** All of the Phase 7 guardrails still stand: no deploy/commit/push; no fabricated business information; CSP nonce never weakened; the leaked Google Maps API key (`AIzaSy…ro_U`, present only in the Pharma crawl's `_external/`) is **never** propagated; and Siflon Drugs remains separate from Siflon Group/Pharma. The genuine Drugs `contact.html` uses a plain Google Maps embed with no key, confirming no key is required for the Drugs site.

*Deployment readiness remains **not declared**. This note reconciles source identification only; it does not begin the content corrections (deferred to the §11 sequence in the audit, gated on approval of that audit).*

---

*Report is a record of what was done and verified; it asserts no new business
facts and declares no deployment readiness.*
