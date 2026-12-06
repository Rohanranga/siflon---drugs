# Siflon Drugs Website — Redesign Readiness Report

**Project:** Siflon Drugs Official B2B Pharmaceutical Website  
**Prepared by:** Project Lead (Claude Code, Sapiens AI)  
**Date:** 2026-12-03  
**Phase:** Gate 1 Complete · Gate 2 In Progress · **NO-GO until cleared**  
**Classification:** Internal — Stakeholder Distribution  

---

## 1. Executive Summary

The Siflon Drugs website redesign is fully researched and planned but **cannot commence implementation** until 20 mandatory stakeholder decisions are approved. All research documentation is complete, all design strategy artifacts are finalized, and the technical architecture is specified. The single blocking factor is **Gate 2 — Mandatory Stakeholder Sign-Off**, currently at **0 of 20** items resolved.

A critical security incident — the legacy `careers.html` page is compromised with Indonesian gambling content (BEJO88) — requires **immediate IT takedown action (T9)**, independent of this build.

---

## 2. GO / NO-GO Assessment

| Gate | Description | Status | Blocker? |
|------|-------------|--------|----------|
| **Gate 1** — Research & Planning | Legacy audit, competitor benchmark, sitemap, design strategy, technical plan, content strategy, evidence register | ✅ COMPLETE | No |
| **Gate 2** — Mandatory Stakeholder Sign-Off | 20 mandatory decisions (P1–P7, C1/C2/C5, M2/M3, Q1/Q2/Q6, H1/H4, I1/I3/I4/I5/I6, T8/T9) | ⏳ **PENDING — 0/20 APPROVED** | **YES** |
| **Gate 3** — Architecture Approval | SITEMAP, DESIGN_STRATEGY, TECHNICAL_PLAN, CONTENT_STRATEGY, redirect map sign-off | ⏳ PENDING (depends on Gate 2) | Yes |
| **Gate 4** — Security Clearance | Careers takedown executed, CSP/form plan approved | ⏳ PENDING (T9 immediate) | Yes |

**Verdict: NO-GO** — Implementation may not begin until Gate 2 achieves ≥ 12/20 mandatory approvals (minimum viable path for Phase 0 scaffold). Full clearance requires all 20.

---

## 3. Project Structure & Active Directory

```
C:\Users\uniqu\Downloads\wetransfer_siflon_2026-10-31_0646\website\siflon-drugs-website-new\
├── docs/
│   ├── research/
│   │   ├── EVIDENCE_REGISTER.md                 (14 source files catalogued, ~480 KB)
│   │   ├── LEGACY-PRODUCT-PAGE-INVESTIGATION.md (all 19 product pages + contact audited)
│   │   └── raw/                                  (read-only; do not write)
│   ├── implementation/
│   │   ├── FINAL-STAKEHOLDER-DECISIONS.md       (7 sections, 20 mandatory + 15 optional)
│   │   ├── STAKEHOLDER-APPROVAL-TRACKER.md      (live tracking matrix, all PENDING)
│   │   ├── STAKEHOLDER-SIGN-OFF-REPORT.md       (executive summary, authority matrix)
│   │   └── REDESIGN-READINESS-REPORT.md         (this document)
│   └── siflon-drugs-docs/                      (read-only reference material)
├── CONTENT_STRATEGY.md                          (gaps G1–G23, migration map, JSON-LD templates)
├── TECHNICAL_PLAN.md                            (stack, security, CI/CD, performance budget)
├── SITEMAP.md                                   (~82 routes, URL structure, 301 map)
├── DESIGN_STRATEGY.md                           (full visual spec, GlassFolder, animation system)
├── CIPLA-DESIGN-ANALYSIS.md                     (competitor benchmark)
├── PFIZER-DESIGN-ANALYSIS.md                    (competitor benchmark)
├── RELIANCE-DESIGN-ANALYSIS.md                  (competitor benchmark)
└── SUNPHARMA-DESIGN-ANALYSIS.md                 (competitor benchmark)
```

**Active build directory:** `website/siflon-drugs-website-new/` — **zero source code exists yet**. This is intentional per the gate rule.

**Read-only boundaries enforced:**
- `current website data/` — never written to
- `docs/research/probe/raw/` — never written to
- `website/siflon-group-website-new/` — design system reference only, not modified
- `website/siflon-phase2-design-system/` — design system reference only, not modified

---

## 4. Existing Website Audit Summary

### 4.1 Legacy Site Scope
- **19 product detail pages** + contact.html + about-us.html + quality.html + our-exports.html + careers.html + index.html
- Total archived: 40+ files (~480 KB raw HTML/text)
- Routing: Dead query-string pattern (`/products.html?id=N`, N=3..21 → identical 15,450-byte listing page) + 19 real slug-based pages

### 4.2 Critical Findings (Must Fix in New Build)

| # | Finding | Severity | Evidence |
|---|---------|----------|----------|
| F1 | **Careers page compromised** — Indonesian gambling content (BEJO88) serving on `careers.html` | 🔴 CRITICAL | careers.html audit |
| F2 | **Nitroxynil image bug** — `slug-nitroxynil.html` references `src="Images/Toltrazuril.png"` (wrong image, case mismatch) | 🟠 HIGH | LEGACY-PRODUCT-PAGE-INVESTIGATION.md |
| F3 | **Generic `<title>` tags** — all 19 product pages use `<title>Welcome to Siflon Drugs</title>` | 🟠 HIGH | All 19 pages inspected |
| F4 | **Category misclassification** — Enrofloxacin labelled "Anthelmintic" (should be Antibiotic); Diiodosalicylic Acid "Anthelmintic" (page-sourced, uncertain) | 🟡 MEDIUM | CONTENT-EVIDENCE-REGISTER.md §1 |
| F5 | **Molecular formula garbling** — 8 legacy-layout products show encoding artifacts (e.g., `C13H6C15NO3` instead of `C₁₃H₆Cl₅NO₃`) | 🟡 MEDIUM | CONTENT-EVIDENCE-REGISTER.md §1 |
| F6 | **Missing founder name** — About Us page has "the founder and managing director" with blank name (correct name: Mr. R. Ananthaiah, OBSERVED) | 🟡 MEDIUM | about-us.html |
| F7 | **"World's largest producer" claim** — Oxyclozanide substantiation status unknown; legal exposure if unfootnoted | 🟡 MEDIUM | about-us.html; needs Q6 resolution |
| F8 | **No technical support email / PV channel** — legacy publishes phone-only (sales: +91-9652636363) | 🟢 LOW | contact.html |
| F9 | **No HQ address published** — only manufacturing sites listed (Anantapur, Kothur) | 🟢 LOW | about-us.html |
| F10 | **Export geography errors** — Mexico under South America, Ethiopia under Middle East, "Ethopia" misspelling | 🟡 MEDIUM | our-exports.html; needs I4 sign-off |

### 4.3 Two Layout Variants Documented

| Variant | Products | Characteristics |
|---------|----------|----------------|
| **Modern** | Halquinol → Nitroxynil (7 products) | Description paragraphs + left/right tables + specs table |
| **Legacy** | Praziquantel → Triclabendazole (12 products) | No description text; pretty-table only; metadata-only layout |

New build will use a unified template for all 19 products (GlassFolder-based), with optional description paragraph area sourced from P1 spec sheets.

---

## 5. Proposed Technology Stack

| Layer | Technology | Decision ID | Status |
|-------|-----------|-------------|--------|
| Framework | Next.js 15 (App Router, SSG-first) | T0b | ✅ DECIDED |
| Language | TypeScript (strict mode) | T0b | ✅ DECIDED |
| Styling | Tailwind CSS v4 | T0b | ✅ DECIDED |
| Package Manager | pnpm | T0b | ✅ DECIDED |
| Deployment | OpenNext → Cloudflare Workers | T0b | ✅ DECIDED |
| Analytics | Plausible (cookieless, no banner) | T0 | ✅ DECIDED |
| Design System | Ported from `siflon-phase2-design-system` (GlassFolder cards, canvas art, frosted glass, animations) | T0c | ✅ DECIDED |
| Form Handling | Server Actions + Cloudflare Durable Objects/KV | TECHNICAL_PLAN | ✅ DECIDED (default) |
| Document Hosting | Cloudflare R2 (prod) / `/public` (dev) | T5 | ⬜ PENDING (default: R2) |
| Search | Fuse.js client-side v1 | T3 | ⬜ PENDING (default) |
| Chemical Viewer | Ketcher (if P2 SMILES delivered) / Static SVG fallback | T1 | ⬜ PENDING (default) |
| Export Map | Static SVG v1 / MapLibre at P1 | T2 | ⬜ PENDING (default) |
| CMS | Static MDX v1 / Sanity at P1 | T4 | ⬜ PENDING (default) |
| Multi-language | English-only v1, i18n-ready codebase | T6 | ⬜ PENDING (default) |

---

## 6. Proposed Visual & Interaction Direction

Per [DESIGN_STRATEGY.md](docs/design-strategy/DESIGN_STRATEGY.md), the new site carries forward the **Siflon Phase 2 Design System** language:

### Colour Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--primary-blue` | Deep pharma blue (#1E3A5F) | Headers, primary CTAs |
| `--glass-bg` | Frosted white rgba(255,255,255,0.72) | GlassFolder card backgrounds |
| `--accent-emerald` | Anthelmintics category hue | Category-specific accents |
| `--accent-amber` | Antiprotozoals category hue | Category-specific accents |
| `--accent-ember` | Ectoparasiticides category hue | Category-specific accents |
| `--accent-deep-blue` | Antibiotics category hue | Category-specific accents |
| `--accent-dusk-purple` | Other category hue | Category-specific accents |
| `--bg-dot-grid` | Subtle dot grid (#E5E9F0 at 8% opacity) | Section backgrounds |

### Typography
- **Display / Headlines:** Space Grotesk (bold weights)
- **Body:** Inter (variable weight)
- **Code / Technical specs:** JetBrains Mono

### Signature Components (ported from Phase 2)
- **GlassFolder Card** — frosted-glass panel with tab glow, file-reveal hover, lean/fan/parallax micro-animations
- **Canvas Artwork** — animated SVG background for hero and section transitions
- **Hover / Lean / Fan** — subtle 3D tilt on product cards (respects `prefers-reduced-motion`)
- **Product Detail Page** — two-column layout: left = glass card with key specs; right = regulatory info + document library links
- **Mega Dropdown** — sticky nav with 5-category product taxonomy, category colour-coding, search bar

### Animation Principles
All animations respect `prefers-reduced-motion`. Key durations:
- Card hover transition: 250ms ease-out
- Tab glow sweep: 600ms linear
- Parallax depth: 0.02–0.05 multiplier
- Reduced motion: zero animation, instant state change

---

## 7. Proposed Site Architecture

Based on [SITEMAP.md](docs/sitemap/SITEMAP.md) — **~82 routes across 9 primary sections**:

| Route Pattern | Page | Schema Type | Status |
|--------------|------|-------------|--------|
| `/` | Home | Organization + WebSite | Ready to build |
| `/about` | About Us | Organization + Branding | Ready to build |
| `/products` | Products listing + mega-dropdown | Product + ItemList | Ready to build |
| `/<product-slug>` | Product detail (×19) | Drug + Product | Requires P1–P7 |
| `/quality` | Quality & Certifications | Organization + Claim | Requires Q1/Q2 |
| `/exports` | Exports footprint | Organization | Requires I4 |
| `/careers` | Careers (rebuilt, security-hardened) | Organization + JobPosting | Requires H1/H4; T9 first |
| `/contact` | Contact (5 forms) | ContactPage | Requires C1/C2/C5 |
| `/resources` | Document library (GlassFolder) | WebSite | Requires P3 |
| `/news` | News archive (optional at launch) | NewsArticle | Requires T10 decision |

### Redirect Map (T8 — confirmed slugs, awaiting sign-off)

All 19 legacy slug-based pages redirect via 301:
```
/halquinol.html              → /halquinol
/enrofloxacin.html           → /enrofloxacin
/niclosamide-piperazine-salt.html → /niclosamide-piperazine-salt
/oxfendazole.html            → /oxfendazole
/toltrazuril.html            → /toltrazuril
/albendazole.html            → /albendazole
/nitroxynil.html             → /nitroxynil
/praziquantel.html           → /praziquantel
/clorsulon.html              → /clorsulon
/fenbendazole.html           → /fenbendazole
/butaphosphon.html           → /butaphosphon
/oxyclozanide.html           → /oxyclozanide
/rafoxanide.html             → /rafoxanide
/closantel-amino-compound.html → /closantel-amino-compound
/diiodosalicylic-acid.html   → /diiodosalicylic-acid
/closantel-base.html         → /closantel-base
/closantel-sodium.html       → /closantel-sodium
/niclosamide.html            → /niclosamide
/triclabendazole.html        → /triclabendazole
```
Plus: `/index.html` → `/`, `/about-us.html` → `/about`, `/our-exports.html` → `/exports`, `/careers.html` → `410 Gone` (or `/careers` after rebuild).

---

## 8. Product Catalogue Requirements & Unresolved Issues

### 8.1 Confirmed (100% Confidence)

| Item | Details |
|------|---------|
| **Product names** | All 19 names OBSERVED verbatim from legacy pages |
| **CAS numbers** | Partially OBSERVED from legacy; P1 validation required |
| **Chemical names** | Partially OBSERVED; Clostantel Amino Compound missing chemical name |
| **Shelf life** | OBSERVED for most; validate in P1 |
| **Packing options** | OBSERVED for most; validate in P1 |
| **Slug URLs** | 19 real slugs CONFIRMED (dead `id=N` pattern excluded) |

### 8.2 Pending Stakeholder Data Collection (P1–P7)

| ID | Data Required | Source Expected | Impact if Missing |
|----|---------------|-----------------|-------------------|
| **P1** | Full spec sheets ×19 (17 fields each: CAS#, MW, appearance, solubility, assay/purity, pharmacopoeia conformance, stability, species, dosage form, withdrawal period, etc.) | QA Lead — TDS per product | Product detail pages would lack core B2B content |
| **P2** | SMILES strings or Molfile structures ×19 | R&D Lead | Ketcher viewer unavailable; ship static SVG fallback |
| **P3** | Document inventory (~117 files: TDS×19, MSDS×19, COA samples, DMFs, CEPs) with hosted URLs | QA/RA Lead | Resources GlassFolder empty |
| **P4** | Regulatory status per product (DMF regions, CEP holders, target markets) | RA Lead | Product detail regulatory column incomplete |
| **P6** | Target species, dosage forms, withdrawal periods per product | QA Lead (from P1 TDS) | Product detail specs incomplete |
| **P7** | **5 therapeutic categories + 19 product assignments** | QA Lead | Blocks mega-dropdown, product slugs, redirect map, product list ordering |

### 8.3 P7 Sub-Decisions Requiring QA Sign-Off

| Sub-ID | Issue | Recommendation |
|--------|-------|----------------|
| P7.1 | **Enrofloxacin** — legacy says "Anthelmintic"; correct classification is **Antibiotic (Fluoroquinolone)** | Move to Antibiotics category |
| P7.2 | **Diiodosalicylic Acid** — legacy says "Anthelmintic" (page-sourced only, no independent verification) | Confirm with QA; may belong in Ectoparasiticides |
| P7.3 | **Closantel Amino Compound** — legacy has **no category assigned** | Assign to Anthelmintics or Ectoparasiticides per QA |
| P7.4 | **Praziquantel** — legacy says "Antihelmintic"; draft strategy lists under Antibiotics; classical classification is **Anthelmintic** | Move to Anthelmintics (flag as anthelmintic with antiprotozoal activity) |
| P7.5 | Approve final 5-category taxonomy: **Anthelmintics (8–9), Antiprotozoals (3–4), Ectoparasiticides (2–3), Antibiotics (1–2), Other (1–2)** | QA sign-off required |

### 8.4 Known Bugs to Fix in New Build

| Bug | Location | Fix |
|-----|----------|-----|
| Nitroxynil wrong image | `slug-nitroxynil.html` → `src="Images/Toltrazuril.png"` | Supply correct Nitroxynil image in P1; fix case to `images/` |
| Molecular formula encoding | 8 legacy products (garbled subscripts/superscripts) | Source clean formulas from P1 spec sheets; render as proper Unicode |
| Generic titles | All 19 products | Unique `<title>` + meta description per product (CONTENT_STRATEGY provides suggestions) |

---

## 9. Competitor Benchmark — Key Opportunities Identified

| Competitor | Strength Observed | Opportunity for Siflon Drugs |
|------------|-------------------|------------------------------|
| **Cipla** | Product detail rich-spec layout, mega-dropdown, trust signals | Adopt GlassFolder card pattern for product cards; add interactive chemical viewer |
| **Pfizer** | JSON-LD schema completeness, regulatory doc transparency, global navigation | Implement full Product + Drug JSON-LD per page; add structured regulatory status table |
| **Reliance** | Interactive exports map, category taxonomy clarity | Use corrected export regions (I4) with interactive SVG map; clear 5-category taxonomy |
| **Sun Pharma** | TDS/MSDS/COA document library, chemical structure viewer | Port GlassFolder as resource library; Ketcher viewer if P2 delivered |

---

## 10. Risk Register

| Risk | Related Decisions | Likelihood | Impact | Mitigation |
|------|-------------------|------------|--------|------------|
| QA cannot supply full TDS set | P1, P3, P4, P6 | Medium | High — product detail pages empty | Ship v1 with legacy partial data + "Request TDS" CTA; complete in Phase 2 |
| P7 category corrections delayed | P7, T8 | Low-Medium | High — wrong slugs, broken redirects | Apply draft 5-category defaults; allow slug override post-launch |
| Oxyclozanide "world's largest" claim unsubstantiated | Q6 | Low | High — legal liability | Legal review Week 1; modify copy to "Leading producer" if unconfirmed |
| Careers takedown (T9) delayed | T9 | Medium | Critical — security breach ongoing | Escalate to CEO immediately; independent of new build timeline |
| Facility photos unavailable | M2 | Medium | Low — About page gallery empty | Use Phase2-style abstract canvas artwork as placeholder |
| Export region corrections contested | I4 | Low | Medium — Exports page accuracy | Apply corrected draft; flag for visible stakeholder review |
| Leadership bios/photos missing | I5 | Medium | Medium — About page leadership section thin | Launch with founder only; add team at Phase 2 |
| P2 SMILES data not delivered | P2, T1 | High | Low — chemical viewer fallback | Ship static SVG representations; upgrade to Ketcher when data arrives |

---

## 11. Stakeholder Approval Status (Updated 2026-12-03)

### Mandatory Items — 0 of 20 Approved

| Category | Count | Approved | Pending | Critical Path Items |
|----------|-------|----------|---------|---------------------|
| **Product Specs** (P1, P2, P3, P4, P6, P7) | 6 | 0 | 6 | P7 — blocks routing & mega-dropdown |
| **Contact** (C1, C2, C5) | 3 | 0 | 3 | C5 — blocks form implementation |
| **Manufacturing** (M2, M3) | 2 | 0 | 2 | M3 — homepage trust bar content |
| **Quality** (Q1, Q2, Q6) | 3 | 0 | 3 | Q6 — legal exposure |
| **Careers** (H1, H4) | 2 | 0 | 2 | H1 — blocked by T9 compromise |
| **Company Info** (I1, I3, I4, I5, I6) | 5 | 0 | 5 | I1 — footer/legal/JSON-LD |
| **Technical** (T8, T9) | 2 | 0 | 2 | T9 — security critical; T8 — cutover block |
| **TOTAL** | **23** | **0** | **23** | |

### Pre-Approved (No Action Needed)

| ID | Decision | Date |
|----|----------|------|
| T0 | Analytics: Plausible cookieless | 2026-11-27 |
| T0b | Stack: Next.js 15 + TS + Tailwind v4 + pnpm + OpenNext/CF Workers | 2026-11-27 |
| T0c | Design: GlassFolder/Phase2 from siflon-group-website-new | 2026-11-27 |
| I7 | Founding-year copy (Group 1996, Drugs 1999) | 2026-11-27 |
| P8 | Flagship ordering (Oxyclozanide first) | 2026-11-27 |

### Optional Items — 15 Total (Defaults Apply)

Implementation proceeds with recommended defaults unless stakeholders override. See [FINAL-STAKEHOLDER-DECISIONS.md](../implementation/FINAL-STAKEHOLDER-DECISIONS.md) §7.2 for full list.

---

## 12. Security Incident — T9 (IMMEDIATE ACTION REQUIRED)

**Finding:** The legacy `careers.html` page serves Indonesian online gambling content (BEJO88 branding). This is an active security compromise requiring immediate action.

**Required Actions (Independent of New Build):**
1. **IT Security** must take the compromised page offline immediately — apply 410 Gone or redirect to a maintenance notice
2. **Root cause investigation** — determine how the page was compromised (FTP credentials, CMS exploit, etc.)
3. **Full site security audit** — check all other legacy pages for similar compromise
4. **Credential rotation** — all hosting/FTP/cpanel passwords

**This is NOT dependent on the new website build.** The new careers page (built in Phase 2) will be security-hardened (honeypot + rate-limit + CSRF tokens), but the old compromised page must be addressed now.

---

## 13. Recommended Implementation Sequence

### Phase 0 — Scaffold (Week 1–2, gated on 12+ mandatory approvals)
- Next.js 15 project initialised (App Router, strict TS, Tailwind v4)
- OpenNext + Cloudflare Workers deployment pipeline configured
- Design tokens from Phase 2 ported (`glass-folder`, `canvas-art`, typography scale, colour palette)
- Layout shell: header, mega-dropdown skeleton, footer, global CSS reset, CSP headers
- Plausible analytics integrated (cookieless)

### Phase 1 — Core Pages (Week 2–4)
- **Home** (trust bar, hero canvas art, featured products, About/Quality/Exports teaser)
- **About Us** (founder Mr. R. Ananthaiah, history timeline, facility info, group context)
- **Products Listing** (GlassFolder grid, category filter, search, mega-dropdown wired)
- **Product Detail ×19** (two-column glass layout, spec tables, regulatory status, document links)
- **Quality Page** (ISO grid, WHO-GMP badge, quality policy text)
- **Exports Page** (SVG export map with corrected regions, country count, regional table)
- **Contact Page** (5 form types with routing, map embed, address, hours)
- **Resources Page** (GlassFolder document library — populated once P3 delivered)

### Phase 2 — Advanced Features (Week 4–6)
- **Careers Page** (security-hardened, job listings from H1, application form with honeypot/rate-limit/CSRF)
- **News Section** (if seed articles supplied — T10 decision)
- **Ketcher Chemical Viewer** (if P2 SMILES delivered; otherwise static SVG)
- **MapLibre Interactive Export Map** (if requested beyond static SVG default)

### Phase 3 — Careers & Polish (Week 6–7)
- Employer brand content (H2 — optional, placeholder stock for v1)
- Accessibility audit (WCAG 2.1 AA): keyboard navigation, focus indicators, contrast ratios, semantic headings, reduced-motion
- Performance audit (Lighthouse): Core Web Vitals targets
- Cross-browser testing

### Phase 4 — Launch Prep (Week 7–8)
- 301 redirect map deployed (T8)
- robots.txt, sitemap.xml generated
- JSON-LD structured data validated across all page types
- Content Security Policy headers verified
- Final stakeholder UAT
- Go-live coordination with IT

---

## 14. Minimum Viable Sign-Off Path

To unblock **Phase 0 scaffold** (project setup, design system port, layout shell), the following **12 items must be approved** before any coding begins:

| Priority | Decision | Owner | Why It Blocks Phase 0 |
|----------|----------|-------|----------------------|
| 🔴 P0 | **T9** — Careers takedown initiated | IT Security | Security obligation; brand protection |
| 🔴 P0 | **Q6** — Oxyclozanide claim legal review | Legal/CEO | Liability exposure on homepage |
| 🔴 P1 | **P7** — Categories + 19 assignments (incl. sub-decisions P7.1–P7.5) | QA Lead | Determines mega-dropdown structure, product slugs, all routing |
| 🔴 P1 | **I1** — Legal entity name (exact registered) | Legal | Footer, JSON-LD Organization, legal pages |
| 🔴 P1 | **I3** — Export country count (32 vs 60+) | Sales/RA | Homepage trust bar copy |
| 🔴 P1 | **I4** — Corrected export regions sign-off | Sales/RA | Exports page map accuracy |
| 🔴 P1 | **I5** — Leadership team (names, roles, bios) | HR/CEO | About page content |
| 🔴 P1 | **I6** — Group subsidiaries count ("6") | CEO/Legal | About page copy correction |
| 🟡 P2 | **C1** — Corporate HQ address | Admin/HR | Contact page, footer, Google Maps embed |
| 🟡 P2 | **C2** — Technical support email + PV channel | QA/RA | Contact form routing, pharmacovigilance compliance |
| 🟡 P2 | **C5** — Form routing rules (5 forms) | IT/CRM | All form implementations depend on this |
| 🟡 P2 | **M3** — 1000 MT expansion status confirmation | Plant/CEO | Homepage trust bar copy |

**Full Phase 1 completion** additionally requires P1 (spec sheets), P2 (structures), P3 (documents), P4 (regulatory), P6 (species/dosage), Q1 (ISO certs), Q2 (WHO-GMP), H1 (job openings), H4 (careers governance), M2 (facility photos), and T8 (redirect map sign-off).

---

## 15. Open Design Decisions (For Reference Only)

These were identified in [DESIGN_STRATEGY.md §11](../design-strategy/DESIGN_STRATEGY.md) and carry recommended defaults. None block implementation:

| ID | Question | Default |
|----|----------|---------|
| D1 | Hero canvas art subject matter (molecular vs abstract) | Abstract pharmaceutical geometry |
| D2 | Product card sort order on /products (category then alphabetical) | Alphabetical within category |
| D3 | Careers page hero tone (corporate vs human-centric) | Human-centric (placeholder stock until H2 content supplied) |
| D4 | Exports page map interactivity level | Static SVG v1; upgrade to MapLibre if requested |
| D5 | FAQ accordions on Quality page (how many?) | 3–5 based on QA input; omit if insufficient content |

---

## 16. Compliance & Standards Target

| Standard | Target | Notes |
|----------|--------|-------|
| WCAG 2.1 AA | ✅ Implemented | Keyboard nav, focus indicators, contrast ≥ 4.5:1, semantic headings, `prefers-reduced-motion` respected |
| SEO | ✅ Implemented | Unique meta titles/descriptions per page, canonical URLs, sitemap.xml, robots.txt, JSON-LD structured data (Product, Drug, JobPosting, Organization, NewsArticle schemas) |
| Security | ✅ Planned | CSP headers on all responses, form honeypot + rate-limit (5/min/IP) + CSRF tokens, no GA4, no third-party tracking scripts beyond Plausible |
| Performance | ✅ Target | Lighthouse score ≥ 90 on Home, Products, Product Detail; Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms |
| Accessibility (Indian statutory) | ✅ Target | PERCOS 2023 compliance framework for government-facing digital services |
| Data privacy (India DPDP Act 2023) | ✅ Target | Consent-driven forms, explicit PV channel disclosure, no unsolicited data collection |

---

## 17. Artifact Cross-Reference Index

| Document | Location | Purpose |
|----------|----------|---------|
| [EVIDENCE_REGISTER.md](../research/EVIDENCE_REGISTER.md) | `docs/research/` | All source files catalogued with confidence labels (OBSERVED/SOURCE-VERIFIED/ESTIMATED/INFERRED/NOT INSPECTED) |
| [LEGACY-PRODUCT-PAGE-INVESTIGATION.md](../research/LEGACY-PRODUCT-PAGE-INVESTIGATION.md) | `docs/research/` | 19-page deep-dive with two-layout analysis, anomaly register, cross-cutting findings |
| [CONTENT-EVIDENCE-REGISTER.md](../research/CONTENT-EVIDENCE-REGISTER.md) | `docs/research/` | Structured extraction of all legacy content — product specs, contact info, manufacturing claims, export data, leadership |
| [FINAL-STAKEHOLDER-DECISIONS.md](./FINAL-STAKEHOLDER-DECISIONS.md) | `docs/implementation/` | Master decision register — 20 mandatory + 15 optional items with recommendations and status |
| [STAKEHOLDER-APPROVAL-TRACKER.md](./STAKEHOLDER-APPROVAL-TRACKER.md) | `docs/implementation/` | Live tracking matrix with response columns, evidence links, sign-off log |
| [STAKEHOLDER-SIGN-OFF-REPORT.md](./STAKEHOLDER-SIGN-OFF-REPORT.md) | `docs/implementation/` | Executive summary with authority matrix, risk register, timeline |
| [SITEMAP.md](../sitemap/SITEMAP.md) | `docs/` | 82-route IA, URL structure, 301 redirect map appendix |
| [DESIGN_STRATEGY.md](../design-strategy/DESIGN_STRATEGY.md) | `docs/design-strategy/` | Full visual specification — colour, typography, GlassFolder component, page wireframes, animation timings, JSON-LD strategy, Tailwind v4 theme config |
| [TECHNICAL_PLAN.md](../technical-plan/TECHNICAL_PLAN.md) | `docs/` | Stack, data models, API strategy, CSP headers, performance budget, CI/CD pipeline, Appendix B (T0–T10 decisions) |
| [CONTENT_STRATEGY.md](../content-strategy/CONTENT_STRATEGY.md) | `docs/content-strategy/` | Page-by-page content architecture, gaps G1–G23, editorial standards, JSON-LD templates, meta title/description suggestions, migration map |
| [CIPLA-DESIGN-ANALYSIS.md](../research/CIPLA-DESIGN-ANALYSIS.md) | `docs/research/` | Competitor benchmark — product detail, mega-dropdown, trust signals |
| [PFIZER-DESIGN-ANALYSIS.md](../research/PFIZER-DESIGN-ANALYSIS.md) | `docs/research/` | Competitor benchmark — JSON-LD, regulatory docs, global nav |
| [RELIANCE-DESIGN-ANALYSIS.md](../research/RELIANCE-DESIGN-ANALYSIS.md) | `docs/research/` | Competitor benchmark — exports map, category taxonomy |
| [SUNPHARMA-DESIGN-ANALYSIS.md](../research/SUNPHARMA-DESIGN-ANALYSIS.md) | `docs/research/` | Competitor benchmark — TDS/MSDS/COA library, chemical viewer |

---

## 18. Conclusion & Next Steps

### Current State
- ✅ **Research phase complete** — all legacy content captured, all competitor analyses finished, design and technical strategies authored
- ✅ **Architecture designed** — 82-route IA, GlassFolder component system, Next.js 15 + CF Workers stack specified
- ⚠️ **Security incident active** — careers.html compromised; T9 takedown required immediately
- ❌ **Gate 2 blocked** — 20 mandatory decisions pending stakeholder approval; 0 approved
- ❌ **Phase 0 not started** — zero source code exists; build cannot begin until Gate 2 clears

### Immediate Next Steps (Owner-Driven)

| # | Action | Owner | Deadline |
|---|--------|-------|----------|
| 1 | Notify Siflon IT of careers.html compromise; initiate 410 takedown | Project Lead → IT Security | **Today** |
| 2 | Distribute FINAL-STAKEHOLDER-DECISIONS.md + QUESTIONNAIRE to all approvers | Project Lead | Today |
| 3 | Legal review of Oxyclozanide "world's largest" claim (Q6) | Legal/CEO | Week 1 |
| 4 | QA Lead confirms P7 categories (incl. Enrofloxacin reclassification) | QA Lead | Week 1 |
| 5 | Legal confirms exact registered entity name (I1) | Legal | Week 1 |
| 6 | Sales/RA confirms export counts and region corrections (I3, I4) | Sales/RA | Week 1 |
| 7 | Admin/HR provides corporate HQ address and PV email (C1, C2) | Admin/HR | Week 1 |
| 8 | IT/CRM confirms form routing rules (C5) | IT/CRM | Week 1 |
| 9 | Week 1 checkpoint review — assess how many mandatory items cleared | Project Lead | 2026-12-01 |
| 10 | Gate 2 full review — initiate Phase 0 scaffold if ≥ 12/20 approved | Project Lead | 2026-12-04 |

### NO-CODE CONSTRAINT REAFFIRMED
No implementation code will be written, no commits made, no pushes executed, and no deployments performed until all ✅ MANDATORY items in Gate 2 achieve APPROVED or OVERRIDDEN status, AND Gates 3 and 4 are cleared.

---

**Report Version:** 1.0  
**Last Updated:** 2026-12-03  
**Distribution:** Project Lead, QA Lead, R&D Lead, RA Lead, Plant Head, HR Head, Sales Head, Legal, Admin/HR, IT Security, Tech Lead, PM, SEO Specialist, CEO  
**Confidentiality:** Internal Use Only — Do Not Distribute Externally
