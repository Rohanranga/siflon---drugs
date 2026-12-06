# Siflon Drugs Website — Final Stakeholder Decisions

**Generated:** 2026-11-27
**Consolidated from:** SITEMAP.md, DESIGN_STRATEGY.md, TECHNICAL_PLAN.md (Appendix B), CONTENT_STRATEGY.md (Gap Register G1–G23, Open Questions O1–O10)
**Evidence base:** EVIDENCE_REGISTER.md, website_evidence.txt (legacy audit), LEGACY-PRODUCT-PAGE-INVESTIGATION.md, CONTENT-EVIDENCE-REGISTER.md
**Rule:** No invented answers. Every open item carries a recommendation, but resolution is the stakeholder's decision.

---

## How to Read This Document

- **MANDATORY** = must be resolved before implementation starts (blocks P0 content or security).
- **OPTIONAL** = improvement; implementation can proceed with the recommended default.
- Status values: `OPEN` (needs answer) · `DECIDED` (already resolved, see note).

---

## 1. Product Specifications (MANDATORY)

The 19 product names are OBSERVED (100% confidence). **All 19 product detail pages HAVE BEEN INSPECTED** (see LEGACY-PRODUCT-PAGE-INVESTIGATION.md, CONTENT-EVIDENCE-REGISTER.md). Legacy provides partial data per product (CAS#, category, standard, chemical name, molecular formula, shelf life, packing, specifications tables). **Stakeholder must supply validated/corrected complete data for all fields.**

Key legacy findings affecting this section:
- **Two layout variants**: 7 "Modern" (Halquinol–Nitroxynil) include description paragraphs + left/right tables + specs; 12 "Legacy" (Praziquantel–Triclabendazole) have no description, only metadata + pretty-table specs
- **Generic titles**: All 19 pages have `<title>Welcome to Siflon Drugs</title>` — SEO gap
- **Image bug**: Nitroxynil page references `Images/Toltrazuril.png` (wrong product, case mismatch)
- **Category flags**: Enrofloxacin labeled "Anthelmintic" but is fluoroquinolone antibiotic; Diiodosalicylic Acid "Anthelmintic" (page-sourced only)
- **Molecular formula garbling**: 8 legacy-layout products show encoding artifacts (e.g., `C13H6C15NO3` for `C₁₃H₆Cl₅NO₃`) — recorded verbatim, do not auto-correct
- **Missing fields**: Triclabendazole lacks Chemical Name; Closantel Amino Compound lacks Category; Butaphosphon lacks Standard

| ID | Decision / Data | Mandatory | Recommendation | Status |
|----|-----------------|-----------|----------------|--------|
| P1 | **Full spec sheets for all 19 products** — CAS#, molecular formula, MW, appearance, solubility, assay/purity grade, pharmacopoeia conformance (IP/BP/USP/EP), stability summary | ✅ | Siflon QA to supply 1 TDS-per-product, mapped to 17 fields in CONTENT_STRATEGY §1.4 | OPEN |
| P2 | **Chemical structure data** (SMILES or Molfile) for 19 products | ✅ | Provide SMILES; rendered client-side via viewer (see T1) | OPEN |
| P3 | **Document inventory + URLs**: 19 TDS, 19 MSDS, 19 COA (sample), DMF, CEP — for the Resources GlassFolder | ✅ | QA/RA provide final file set (~117 docs); hosted on Cloudflare R2 in prod | OPEN |
| P4 | **Regulatory status per product**: US/EDQM/WHO DMF status, CEP availability, target markets where registered | ✅ | RA to supply per-product table | OPEN |
| P5 | **DMF/CEP access gating** | ⬜ Optional | Email-gate for DMF/CEP downloads (verified email + region capture); open access for TDS/MSDS/COA | OPEN (default: email-gate) |
| P6 | **Target species, dosage forms, withdrawal periods** per product | ✅ | From TDS files | OPEN |

### Product Categories & Inventory (MANDATORY — P7)

| ID | Decision | Mandatory | Recommendation | Status |
|----|----------|-----------|----------------|--------|
| P7 | **Confirm 5 therapeutic categories and the 19 product assignments** | ✅ | **Legacy category labels OBSERVED per product** (CONTENT-EVIDENCE-REGISTER.md §1): Halquinol: "Feed supplement (Growth Promoter) & Antimicrobial" · Enrofloxacin: "Anthelmintic" ⚠️ (fluoroquinolone antibiotic) · Niclosamide Piperazine Salt: "Anthelmintic" · Oxfendazole: "anthelmintic" · Toltrazuril: "Antiparasitic" · Albendazole: "Anthelmintic" · Nitroxynil: "Anthelmintic" · Praziquantel: "Antihelmintic" · Clorsulon: "Antiparasitic agents / Agents against endoparasites" · Fenbendazole: "Antihelmintic" · Butaphosphon: "Antihelmintic" · Oxyclozanide: "Anthelmintic" · Rafoxanide: "Anthelmintic" · Closantel Amino Compound: **missing** · Diiodosalicylic Acid: "Anthelmintic" ⚠️ (page-sourced only) · Closantel Base: "Anthelmintic" · Closantel Sodium: "Anthelmintic" · Niclosamide: "Anthelmintic" · Triclabendazole: "Anthelmintic". **Draft 5-category system** (CONTENT_STRATEGY §1.4): Anthelmintics (8): Albendazole, Fenbendazole, Oxfendazole, Oxyclozanide, Rafoxanide, Closantel Base, Closantel Sodium, Triclabendazole · Antiprotozoals (4): Halquinol, Niclosamide Piperazine Salt, Toltrazuril, Clorsulon · Ectoparasiticides (3): Butaphosphon, Nitroxynil, Diiodosalicylic Acid · Antibiotics (2): Enrofloxacin + Praziquantel (classically anthelmintic but draft counts it here) · Other (2): Niclosamide, Closantel Amino Compound. **QA must correct Enrofloxacin category, confirm Diiodosalicylic Acid, and assign Praziquantel.** | OPEN |
| P8 | **Flagship ordering on /products** | ⬜ Optional | Feature Oxyclozanide ("world's largest producer" — OBSERVED claim) first; then by category | DECIDED (default) |

---

## 2. Contact Information (MANDATORY)

Verified today (OBSERVED): phone **+91-9652636363** (sales enquiry, all pages). Legacy site publishes **no email, no HQ/registered office address, no social links**.

| ID | Decision | Mandatory | Status |
|----|----------|-----------|--------|
| C1 | **Registered/corporate office address** (legacy About Us lists only the two manufacturing sites: Anantapur, AP and Kothur, Telangana) | ✅ | OPEN |
| C2 | **Technical support email** + adverse-event / pharmacovigilance reporting channel (pharma expectation; not on legacy site) | ✅ | OPEN |
| C3 | **Sales email** (or confirm phone-only is intentional) | ⬜ Optional | OPEN |
| C4 | **Office hours (IST)** for contact page + support SLA statement | ⬜ Optional | OPEN |
| C5 | **Form routing rules**: which form (sales / technical / export / careers) routes to which mailbox/CRM | ✅ | OPEN |
| C6 | **Social profiles** (LinkedIn confirmed in evidence register; Twitter/Facebook not OBSERVED) | ⬜ Optional | OPEN |

---

## 3. Manufacturing Information (MANDATORY for copy accuracy)

All OBSERVED at 100%: facilities at **Anantapur (AP)** and **Kothur (Telangana)**; capacity **350 MT/yr → 1000 MT/yr planned**; **WHO-certified** manufacturing; backward integration (reactors, PTFE-lined components) + forward integration (formulations, franchisee outlets).

| ID | Decision | Mandatory | Status |
|----|----------|-----------|--------|
| M1 | **Timeline dates**: year of WHO certification, ISO certifications, Kothur facility commissioning, 1000 MT expansion target date (About/History page needs exact years; legacy text lacks them) | ⬜ Optional | OPEN |
| M2 | **Facility photographs** (Anantapur, Kothur) — legacy site exposes none via audit | ✅ | OPEN |
| M3 | **Confirm "expansion to 1000 MT" is still current** (legacy page is © 2026; capacity may already be achieved) | ✅ | OPEN |

---

## 4. Quality & Certification Evidence (MANDATORY)

OBSERVED: WHO certification (About Us page only — **not repeated on the legacy Quality page**, a gap the new site fixes). Quality Policy verbatim text (Customer Focus / Leadership / Process Approach) is available for migration.

| ID | Decision | Mandatory | Status |
|----|----------|-----------|--------|
| Q1 | **ISO certifications**: are ISO 9001:2015 / 14001 / 45001 held? Legacy site does not name any ISO | ✅ | OPEN |
| Q2 | **WHO-GMP certificate details**: certificate number, issuing authority, latest audit date — needed for Quality page + JSON-LD trust claims | ✅ | OPEN |
| Q3 | **CEP/ASMF status** (which products, which bodies) | ⬜ Optional | OPEN |
| Q4 | **Analytical laboratory inventory** (HPLC/UPLC, GC-MS, FTIR, Karl Fischer, microbiology suite) for Quality page | ⬜ Optional | OPEN |
| Q5 | **Audit history** (regulator/customer inspections, last 5 years) — optional depth for Quality page | ⬜ Optional | OPEN |
| Q6 | **Substantiation of "world's largest producer of Oxyclozanide"** (source/year of claim) — legal exposure if used unfootnoted | ✅ | OPEN |

---

## 5. Careers & Job Listings (MANDATORY — security-critical)

Legacy `careers.html` is **compromised** (serving Indonesian gambling content — CRITICAL finding). The careers section is rebuilt from scratch; legacy careers content cannot be migrated.

| ID | Decision | Mandatory | Status |
|----|----------|-----------|--------|
| H1 | **Current job openings** (titles, department, location: Anantapur / Kothur / hybrid) | ✅ | OPEN |
| H2 | **Employer-brand content**: "Life at Siflon" photos, testimonials, training programs — must be supplied fresh (nothing verified from legacy) | ⬜ Optional | OPEN |
| H3 | **Application channel**: custom form (v1 recommended) vs ATS integration (P2) | ⬜ Optional | DECIDED (default: custom form, honeypot + rate-limit + CSRF per security plan) |
| H4 | **Confirm careers content freeze/review process**: who approves job postings before publish | ✅ | OPEN |

---

## 6. Missing Company Information (MANDATORY as flagged)

| ID | Decision | Mandatory | Status |
|----|----------|-----------|--------|
| I1 | **Legal entity name** (e.g., "Siflon Drugs Pvt. Ltd." — exact registered name; footer/legal/JSON-LD) | ✅ | OPEN |
| I2 | **Headcount / employee range** (for JSON-LD Organization schema) | ⬜ Optional | OPEN |
| I3 | **Export country count**: legacy lists 32 (OBSERVED); LinkedIn claims 60+. Use 32 until confirmed | ✅ | OPEN |
| I4 | **Corrected export regions sign-off**: Mexico → Americas, Ethiopia → Africa, "Ethopia" → Ethiopia, Turkey region confirmation, Russia (Asia assignment) confirmation | ✅ | OPEN |
| I5 | **Leadership team**: names, roles, bios, photos — legacy page has a missing-founder-name error ("the founder and managing director" with blank name); correct founder is Mr. R. Ananthaiah (OBSERVED) | ✅ | OPEN |
| I6 | **Group subsidiaries count copy**: legacy says "5 major areas" but lists 6; new site will say 6 — confirm | ✅ | OPEN |
| I7 | **Founding-year copy**: use "Siflon Group founded 1996; Siflon Drugs subsidiary started 1999" (both OBSERVED) — confirm this dual-date wording | ⬜ Optional | DECIDED (default) |

---

## 7. Technical Decisions Requiring Approval

Consolidated from TECHNICAL_PLAN Appendix B + SITEMAP open questions + CONTENT_STRATEGY open questions:

### 7.1 Resolved

| ID | Decision | Status |
|----|----------|--------|
| T0 | **Analytics: Plausible (cookieless) only, no GA4** — no cookie banner needed | **DECIDED** (2026-11-27) |
| T0b | Base stack: Next.js 15 (App Router, SSG-first) + TypeScript + Tailwind v4 + pnpm + OpenNext/Cloudflare Workers | DECIDED (in TECHNICAL_PLAN §1) |
| T0c | GlassFolder/Phase2 design language carried from siflon-group-website-new | DECIDED (in DESIGN_STRATEGY) |

### 7.2 Open — Recommended Defaults (approve or override)

| ID | Question | Recommendation | Mandatory? |
|----|----------|----------------|------------|
| T1 | Chemical structure viewer: **Ketcher** (interactive, open-source) vs SMILES static image | Ketcher; only if P2 structure data is delivered | No — P1; ship static SVG first if data not ready |
| T2 | Export map tech: **static SVG v1** vs MapLibre/Deck.gl | Static SVG with region colour-coding; MapLibre only if T2-data-driven country detail is requested | No |
| T3 | Search: **Fuse.js client-side v1** vs Meilisearch | Fuse.js (19 products); Meilisearch at P1 if catalog grows >50 | No |
| T4 | News/Careers CMS: **static MDX v1** vs Sanity | Static MDX v1 (git-versioned, zero runtime); adopt Sanity at P1 if posting cadence >2/week | No |
| T5 | Document hosting: **R2 in prod, /public in dev** | R2 (prod) + signed-URL access for gated docs | No |
| T6 | Multi-language: **English-only v1, i18n-ready code** | Confirm English-only | No |
| T7 | Careers applications: custom form (see H3) | Confirmed above | n/a |
| T8 | **301 redirect map sign-off** — **CONFIRMED SLUGS DISCOVERED** (EXISTING-WEBSITE-AUDIT.md §Routing, CONTENT-EVIDENCE-REGISTER.md §11): All 19 slug-based detail pages verified: `/halquinol.html`, `/enrofloxacin.html`, `/niclosamide-piperazine-salt.html`, `/oxfendazole.html`, `/toltrazuril.html`, `/albendazole.html`, `/nitroxynil.html`, `/praziquantel.html`, `/clorsulon.html`, `/fenbendazole.html`, `/butaphosphon.html`, `/oxyclozanide.html`, `/rafoxanide.html`, `/closantel-amino-compound.html`, `/diiodosalicylic-acid.html`, `/closantel-base.html`, `/closantel-sodium.html`, `/niclosamide.html`, `/triclabendazole.html`. Dead pattern `/products.html?id=3..21` (19 identical files) confirmed. | Ship exactly as written; requires P7 category confirmation for product slug stability | Yes — block cutover, not build |
| T9 | **Legacy careers.html takedown** (take compromised page offline / redirect to 410) | Coordinate with Siflon IT **immediately**, independent of new-site build | **Yes — highest priority, security** |
| T10 | News at launch: 3–5 seed articles (capacity expansion, WHO-GMP, Kothur facility) | Supply or omit News section from v1 | No — omit if not supplied by launch |

---

## 8. Consolidated Checklist — Implementation Readiness

### Completed (research & planning)

- [x] Legacy website audit (website_evidence.txt + EVIDENCE_REGISTER.md)
- [x] **Complete legacy product-page investigation** — all 19 slug-based detail pages + contact.html (LEGACY-PRODUCT-PAGE-INVESTIGATION.md, CONTENT-EVIDENCE-REGISTER.md)
- [x] Competitor benchmark (Cipla, Pfizer, Reliance, Sun Pharma analyses; cross-matrix S11)
- [x] Sitemap & IA (SITEMAP.md, ~82 routes, 301 map)
- [x] Design strategy (DESIGN_STRATEGY.md, Phase2-weighted)
- [x] Technical plan (TECHNICAL_PLAN.md, stack/security/perf/CI)
- [x] Content strategy (CONTENT_STRATEGY.md, gaps G1–G23)
- [x] Analytics decision (Plausible, cookieless)
- [x] **Routing architecture confirmed**: Dead pattern `/products.html?id=3..21` (19 identical 15,450-byte files) vs. 19 real slug-based detail pages
- [x] **Layout variants documented**: Modern (7 products, with descriptions) vs Legacy (12 products, no descriptions)
- [x] **Critical anomalies flagged**: Nitroxynil image bug, Enrofloxacin/Diiodosalicylic Acid category uncertainty, molecular formula garbling (8 products), generic titles, careers.html compromise

### Awaiting your approval (you)

- [ ] This document: mandatory section sign-off (§1–§6 answers)
- [ ] T8 redirect map sign-off
- [ ] Confirmation of recommended defaults in §7.2 that are not overridden

### Awaiting stakeholder information (Siflon)

**Mandatory (blocks implementation):**
- [ ] P1 spec sheets ×19 · P2 structure data · P3 doc inventory · P4 regulatory status · P6 species/dosage/withdrawal
- [ ] **P7 category confirmation** — critical: Enrofloxacin legacy says "Anthelmintic" (fluoroquinolone); Diiodosalicylic Acid legacy says "Anthelmintic" (page-sourced); Closantel Amino Compound missing category; Praziquantel assignment
- [ ] H1 job openings · H4 careers review process
- [ ] C1 corporate address · C2 technical/PV email · C5 form routing
- [ ] M2 facility photos · M3 capacity status
- [ ] Q1/Q2 ISO + WHO-GMP cert details · Q6 Oxyclozanide claim substantiation
- [ ] I1 legal entity name · I3 export count (32 vs 60+) · I4 region corrections · I5 leadership · I6 "6 areas" copy

**Optional (improvements, default applied):**
- [ ] P5 gating rule · P8 ordering · M1 timeline dates · Q3–Q5 depth · H2 employer brand · I2 headcount · C3/C4/C6 · T1–T7 overrides · T10 seed news

**Note:** Legacy product data extracted (CONTENT-EVIDENCE-REGISTER.md §1) provides CAS#, category, standard, chemical name, molecular formula (verbatim with encoding artifacts), shelf life, packing, and specs tables for all 19 products. Stakeholder must **validate/correct** this data, not just supply missing items.

### Ready for implementation (after both above clear)

- [ ] Phase 0 scaffold (Next.js 15 + Tailwind v4 + OpenNext, design tokens, layout shell)
- [ ] Phase 1 core pages (Home, About, Products listing + 19 detail, Quality, Exports, Contact, Resources)
- [ ] Phase 2 Careers (security-hardened) + News
- [ ] Phase 3 Polish: redirects, analytics, Lighthouse/axe gates, launch checklist

**Do not start coding until the mandatory rows are resolved and the architecture is approved. No commit/push/deploy before that gate.**