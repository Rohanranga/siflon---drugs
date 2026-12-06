# Phase 8B — Outstanding Business Decisions Register

**Date:** 2026-12-05  
**Status:** ✅ Decision-preparation complete — **register ready for owner review**. No code/content modifications made.  
**Authoritative reference:** [DRUGS-SOURCE-CORRECTION-AUDIT.md](./DRUGS-SOURCE-CORRECTION-AUDIT.md) (Phase 8 audit)  
**Source authority (Lineage A, READ-ONLY):** `exisiting website\www.siflondrugs.com\www.siflondrugs.com\` — genuine Siflon Drugs website crawl (Website-Downloader, 2026-12-05T09:54Z). No Pharma/Group content migrated.  
**Prerequisite:** Phase 8A (verified content corrections) complete — see [PHASE-8A-VERIFIED-CONTENT-CORRECTIONS-REPORT.md](./PHASE-8A-VERIFIED-CONTENT-CORRECTIONS-REPORT.md).

---

## Mandate Recap (from Phase 8B instructions)

> Create `docs/implementation/PHASE-8B-BUSINESS-DECISIONS-REGISTER.md` — an Outstanding Business Decisions Register for remaining unresolved business/technical-content decisions from the Siflon Drugs Next.js project.  
> **AUDIT AND DECISION-PREPARATION ONLY** — no code/content modifications allowed.  
> Produce concise tables with source references and recommended decisions for four sections (§1-§4).  
> Update `DEVELOPMENT-PROGRESS.md` with Phase 8B decision-preparation status.  
> **Stop and present the register for owner review.**

---

## §1 — Formula Policy Decisions (F-1 … F-4)

These items were **explicitly gated** in Phase 8A and Phase 8 audit. Each requires an owner decision on policy vs. source fidelity.

| Ref | Decision Needed | Current Stored Value (products.ts) | Lineage A Source Value (HTML) | Evidence Location | Recommended Decision |
|-----|-----------------|-----------------------------------|-------------------------------|-------------------|----------------------|
| **F-1** | **Formula normalization policy**: 7 formulas were normalized to Unicode subscript (C₈H₈Cl₃N₃O₄S₂) but audit policy states "preserved intentionally and never auto-corrected." Should we revert to source-malformed plain-digit form, or adopt Unicode subscript as canonical internal format? | **praziquantel** (L249): `C₁9H₂4N₂O₂` (mixed subscript/plain)<br>**clorsulon** (L349): `C₈H₈Cl₃N₃O₄S₂`<br>**fenbendazole** (L380): `C₁₅H₁₃N₃O₂S`<br>**butaphosphon** (L407): `C₇H₁₈NO₅P`<br>**oxyclozanide** (L462): `C₁₅H₉Cl₂IN₂O₂`<br>**rafoxanide** (L490): `C₁₂H₄Cl₂I₂N₂O₂`<br>**closantel-base** (L516): `C₂₂H₁₄Cl₂I₂N₂O₂`<br>**closantel-sodium** (L543): `C₂₂H₁₃Cl₂I₂N₂NaO₂` | **clorsulon.html:172**: `C<sub>8</sub> H<sub>8</sub> CL<sub>3</sub> N<sub>3</sub> O<sub>4</sub> S<sub>2</sub>`<br>**praziquantel.html:172**: `C<sub>19</sub> H<sub>24</sub> N<sub>2</sub> O<sub>2</sub>`<br>**fenbendazole.html:172**: `C<sub>15</sub> H<sub>13</sub> N<sub>3</sub> O<sub>2</sub> S`<br>**butaphosphon.html:172**: `C<sub>7</sub> H<sub>18</sub> N O<sub>5</sub> P`<br>**oxyclozanide.html:172**: `C<sub>15</sub> H<sub>9</sub> Cl<sub>2</sub> I N<sub>2</sub> O<sub>2</sub>`<br>**rafoxanide.html:172**: `C<sub>12</sub> H<sub>4</sub> Cl<sub>2</sub> I<sub>2</sub> N<sub>2</sub> O<sub>2</sub>`<br>**closantel-base.html:172**: `C<sub>22</sub> H<sub>14</sub> Cl<sub>2</sub> I<sub>2</sub> N<sub>2</sub> O<sub>2</sub>`<br>**closantel-sodium.html:172**: `C<sub>22</sub> H<sub>13</sub> Cl<sub>2</sub> I<sub>2</sub> N<sub>2</sub> Na O<sub>2</sub>` | **products.ts:249,349,380,407,462,490,516,543**<br>**Lineage A HTML**: each product's `standard.html` → CAS/formula row (line ~172) | **Adopt Unicode subscript as canonical internal format** — it is a lossless normalization of the source HTML `<sub>` markup, improves render fidelity, and matches the 12 authoritative spec pages. Document the policy in `products.ts` header. Revert praziquantel to `C₁₉H₂₄N₂O₂` (consistent subscript). |
| **F-2** | **Chemical name casing**: Source uses "2,4 Dichloro" (space, no hyphen). Stored value is "2,4-Dichloro" (hyphen). Keep stored hyphenated form (IUPAC-ish) or revert to source spacing? | **closantel-amino-compound** (L406): `"2,4-Dichloro-5-[4-(4-chlorophenyl)thiazol-2-yl]phenyl]amino]benzoic acid"` | **closantel-amino-compound.html:169**: `2,4 Dichloro-5-[4-(4-chlorophenyl)thiazol-2-yl]phenyl]amino]benzoic acid` | **products.ts:406**<br>**closantel-amino-compound.html:169** | **Revert to source spacing ("2,4 Dichloro")** — preserves exact source text per audit policy "typos preserved, not silently corrected." Add in-source comment flagging the IUPAC deviation. |
| **F-3** | **Shelf-life wording**: 7 authoritative products show "5 years normal"; 7 B-7 legacy show "5 years ambient". Source HTML uses "5 years" only (no qualifier). Which wording to standardize on, or keep both? | **Authoritative 12**: `shelfLife: "5 years normal"` (L352,383,410,465,493,519,546, etc.)<br>**B-7 legacy 7**: `shelfLife: "5 years ambient"` | **All 12 Lineage A spec pages**: `"Shelf Life: 5 years"` (no qualifier) — e.g., praziquantel.html:176, clorsulon.html:176 | **products.ts:352,383,410,465,493,519,546** (authoritative)<br>**products.ts:100-240** (B-7 legacy section)<br>**Lineage A HTML**: each spec page shelf-life row | **Standardize on "5 years" (source verbatim)** for all 19 products. Remove "normal"/"ambient" qualifiers — they are not in the authoritative source. Add comment noting legacy "ambient" was a Lineage B addition. |
| **F-4** | **Praziquantel formula anomaly**: Stored value `C₁9H₂4N₂O₂` has mixed subscript/plain (`₁9` vs `₁₉`). Source HTML: `C<sub>19</sub> H<sub>24</sub> N<sub>2</sub> O<sub>2</sub>`. Fix to consistent subscript? | **praziquantel** (L249): `C₁9H₂4N₂O₂` | **praziquantel.html:172**: `C<sub>19</sub> H<sub>24</sub> N<sub>2</sub> O<sub>2</sub>` | **products.ts:249**<br>**praziquantel.html:172** | **Fix to `C₁₉H₂₄N₂O₂`** — consistent Unicode subscript normalization of source. This is a data-entry error in the stored value, not a policy choice. |

---

## §2 — Business Confirmation of 7 Legacy-Only Slugs (B-7)

These 7 slugs exist in the catalogue (Lineage B, 2026-11-27 crawl) but **not** in Lineage A (2026-12-05 crawl, 12 API specs). They carry no authoritative spec data. Phase 8A preserved them with "pending business confirmation" notes. Owner must confirm: **still marketed / delist / archive**.

| Slug | Lineage B Evidence (Legacy Crawl) | Current State (products.ts) | Images in `public/images/` | Recommended Decision |
|------|-----------------------------------|----------------------------|---------------------------|----------------------|
| **halquinol** | `docs/research/LEGACY-PRODUCT-PAGE-INVESTIGATION.md` §1 — product page HTML, specs, category "Antiprotozoal", thumbnail | `specRows: []`, `note: "pending business confirmation — legacy-only slug (Lineage B, not in Lineage A)"` | **MISSING** (halquinol.png not found) | **Business confirmation required**. If marketed: source specs from regulatory filings; if not: delist from catalogue (remove from PRODUCTS array, sitemap, footer). No image → placeholder only. |
| **enrofloxacin** | `LEGACY-PRODUCT-PAGE-INVESTIGATION.md` §2 — product page, specs, category "Antibacterial", thumbnail | `specRows: []`, `note: "pending business confirmation — legacy-only slug"` | ✅ `enrofloxacin.png` exists | **Business confirmation required**. If marketed: migrate Lineage B specs (verified against COA); if not: delist. Image available. |
| **niclosamide-piperazine-salt** | `LEGACY-PRODUCT-PAGE-INVESTIGATION.md` §3 — product page, specs, category "Anthelmintic", thumbnail | `specRows: []`, `note: "pending business confirmation — legacy-only slug"` | ✅ `niclosamide-piperazine-salt.png` exists | **Business confirmation required**. If marketed: migrate specs; if not: delist. Image available. |
| **oxfendazole** | `LEGACY-PRODUCT-PAGE-INVESTIGATION.md` §4 — product page, specs, category "Anthelmintic", thumbnail | `specRows: []`, `note: "pending business confirmation — legacy-only slug"` | ✅ `oxfendazole.png` exists | **Business confirmation required**. If marketed: migrate specs; if not: delist. Image available. |
| **toltrazuril** | `LEGACY-PRODUCT-PAGE-INVESTIGATION.md` §5 — product page, specs, category "Antiprotozoal", thumbnail | `specRows: []`, `note: "pending business confirmation — legacy-only slug"` | ✅ `toltrazuril.png` exists | **Business confirmation required**. If marketed: migrate specs; if not: delist. Image available. |
| **albendazole** | `LEGACY-PRODUCT-PAGE-INVESTIGATION.md` §6 — product page, specs, category "Anthelmintic", thumbnail | `specRows: []`, `note: "pending business confirmation — legacy-only slug"` | ✅ `albendazole.png` exists | **Business confirmation required**. If marketed: migrate specs; if not: delist. Image available. |
| **nitroxynil** | `LEGACY-PRODUCT-PAGE-INVESTIGATION.md` §7 — product page, specs, category "Anthelmintic", thumbnail | `specRows: []`, `note: "pending business confirmation — legacy-only slug"` | ✅ `nitroxynil.png` exists | **Business confirmation required**. If marketed: migrate specs; if not: delist. Image available. |

**Summary:** 7 slugs, 6 have product images in `public/images/`, 1 (halquinol) missing. All 7 have full legacy product-page HTML with spec tables in `LEGACY-PRODUCT-PAGE-INVESTIGATION.md`. **No decision can be made without business input** — catalogue shrink 19→12 is a commercial decision, not a technical one.

---

## §3 — WHO-GMP Display Residual (11 occurrences, 6 files)

Phase 8A §7.7 recorded "10 occurrences" but grep finds **11 line-matches**. Must reconcile and decide: **remove all**, **keep all**, or **selective** (e.g., keep only in quality page where certifications belong). The internal `CERTIFICATIONS.whoGMP` key (lowercase `w`) is **intentionally retained** — case-sensitive "WHO-GMP" greps don't match it.

| File | Line | Context | Current Text | Recommended Decision |
|------|------|---------|--------------|----------------------|
| `src/app/layout.tsx` | 53 | Root layout metadata description | `'Veterinary pharmaceutical manufacturer with WHO-GMP certified facilities...'` | **Remove** — site-wide metadata should not claim certification without cert number/expiry (Q2 pending). |
| `src/app/page.tsx` | 91 | Homepage Mission band card | `h3: 'WHO-GMP Quality'` | **Remove** — replace with "Quality Certified" or "WHO Certified" (K-3 language from about-us.html:166). |
| `src/app/page.tsx` | 255 | Homepage Manufacturing Spotlight heading | `WHO-GMP Certified Manufacturing` | **Remove** — same as above; not source-backed as "GMP scheme" claim. |
| `src/app/page.tsx` | 310 | Homepage stats row | `WHO-GMP: {CERTIFICATIONS.whoGMP.status}` → renders "OBSERVED" | **Remove** — stat row should not display pending certification. |
| `src/app/page.tsx` | 570 | Homepage Featured Products section description | `WHO-GMP certified manufacturing for parasite control...` | **Remove** — not source-backed. |
| `src/app/page.tsx` | 594 | Homepage Featured Products stat card | `{ value: 'WHO-GMP', unit: '', label: 'Certified Facility' }` | **Remove** — same. |
| `src/app/products/[slug]/page.tsx` | 47 | Product detail metadata description | `Manufactured under WHO-GMP at Siflon Drugs, Hyderabad.` | **Remove** — product pages should not claim GMP without cert reference. |
| `src/app/products/layout.tsx` | 7 | Products listing metadata description | `Each product manufactured under WHO-GMP certified conditions.` | **Remove** — same. |
| `src/app/products/page.tsx` | 49 | Products catalogue intro paragraph | `Each product is manufactured under WHO-GMP certified` | **Remove** — same. |
| `src/components/Footer.tsx` | 18 | Footer navigation link | `{ label: 'WHO-GMP', href: '/quality#certifications' }` | **Change to "Certifications"** — link target `/quality#certifications` is correct; label should be generic. |
| `src/components/Footer.tsx` | 92 | Footer brand description | `Veterinary pharmaceutical manufacturer with WHO-GMP certified facilities.` | **Remove** — same as layout.tsx:53. |

**Reconciliation note:** Audit §7.7 said "10 occurrences" but grep returns 11. The difference: `page.tsx` has **5** matches (lines 91, 255, 310, 570, 594) not 4. All 11 enumerated above.

**Recommended decision:** **Remove all 11 "WHO-GMP" display occurrences** (replace with "WHO Certified" / "Quality Certified" / generic "Certifications" where appropriate). The genuine source (`about-us.html:166`) says `"WHO certified"` — **not** "WHO-GMP". Certification details (number, authority, expiry) are pending Q2. Display claims without cert reference are non-compliant.

---

## §4 — Pending Placeholder Inventory (No Invention Permitted)

These items remain `[CONTENT_PENDING_APPROVAL]` or empty arrays in `src/lib/constants.ts`. Each requires business input. **No values to be invented.**

| Code | Item | Current State (constants.ts) | Source Status | Blocking Page(s) | Recommended Action |
|------|------|------------------------------|---------------|------------------|--------------------|
| **C1** | Legal entity name | `LEGAL_ENTITY_NAME: '[CONTENT_PENDING_APPROVAL]'` | Not in Lineage A crawl (contact.html has address only) | Footer legal bar, privacy/terms pages | Request from legal/owner |
| **C1** | VAT / GST ID | `VAT_ID: '[CONTENT_PENDING_APPROVAL]'` | Not in crawl | Footer legal bar, legal pages | Request from finance/owner |
| **C2** | Technical email | `CONTACT_INFO.emails.technical: '[C2/C5 pending]'` | Not in crawl (careers.html:172 only has `career@siflondrugs.com`) | Contact page technical department | Request from IT/owner |
| **C5** | Pharmacovigilance email | `CONTACT_INFO.emails.pv: '[C2/C5 pending]'` | Not in crawl | Contact page PV department | Request from QA/owner |
| **C5** | Exports email | `CONTACT_INFO.emails.exports: '[C2/C5 pending]'` | Not in crawl | Contact page exports department | Request from exports/owner |
| **C5** | Form routing | `FORM_ROUTING: { sales: '[C5 pending]', technical: '[C5 pending]', exports: '[C5 pending]', careers: '[C5 pending]', other: '[C5 pending]' }` | Not in crawl | Contact page submit handler (C5 gated) | **P0** — Owner to confirm destination emails per department |
| **Q1** | ISO certifications | `CERTIFICATIONS.iso: []` (Q1 pending) | Not in crawl (quality.html shows pillars only, no cert numbers) | Quality page ISO badge row | Request from QA/regulatory |
| **Q2** | WHO certification | `CERTIFICATIONS.whoGMP: { status: 'OBSERVED', number: '[Q2 pending]', authority: '[Q2 pending]', expiry: '[Q2 pending]' }` | `about-us.html:166` says "WHO certified" — no number/authority/expiry | Quality page WHO card, homepage stats | Request from QA/regulatory |
| **Q3/Q4** | CEP certificates | `CERTIFICATIONS.cep: []` | Not in crawl | Quality page CEP section | Request from regulatory (if applicable) |
| **I5** | Leadership team | `LEADERSHIP_TEAM: []` | `about-us.html:231` names founder "Mr. R. Ananthaiah" only | About page leadership section | Request from HR/owner |
| **I6** | Subsidiary count | `SUBSIDIARY_COUNT: '[CONTENT_PENDING_APPROVAL]'` | Not in crawl | About page, exports page | Request from owner |
| **H1** | Job openings | `JOB_OPENINGS: []` | Not in crawl (careers.html has culture narrative only) | Careers page vacancies | **P0** — Request from HR |
| **H4** | Careers approval workflow | `CAREERS_APPROVAL_PROCESS: '[CONTENT_PENDING_APPROVAL]'` | Not in crawl | Careers page application note | Request from HR |
| **M2** | Facility photos | `FACILITY_INFO.photos: []` | Lineage A has 44 images but entity-uncertain; Phase 6 integrated 34 clean assets | Homepage hero, manufacturing band, about facility | Phase 6 resolved hero/manufacturing; remaining gaps: main-slider, background, clorsulon.png |
| **T10** | News/articles | `NEWS_ARTICLES: []` | Not in crawl | Homepage latest-news section (conditionally omitted) | Request from marketing (optional) |

---

## Cross-Reference: Gated Items Summary

| Gate | Items | Status | Owner Action Required |
|------|-------|--------|----------------------|
| **Formula Policy** | F-1, F-2, F-3, F-4 | Decisions prepared in §1 | Approve/reject recommended decisions |
| **Business Confirmation** | B-7 (7 slugs) | Decisions prepared in §2 | Confirm marketed / delist / archive per slug |
| **WHO-GMP Display** | 11 occurrences | Decision prepared in §3 | Approve removal/replacement |
| **Placeholders** | C1, C2, C5, Q1, Q2, Q3, Q4, I5, I6, H1, H4, M2, T10 | Inventory in §4 | Provide values or confirm "not applicable" |

---

## Next Steps (After Owner Review)

1. Owner reviews this register and records decisions per row. ✅ **Done 2026-12-05** (see below)
2. Approved decisions → implemented in Phase 8C as code/content changes.
3. Rejected/deferred decisions → documented with rationale; items remain gated.
4. `DEVELOPMENT-PROGRESS.md` updated with Phase 8B decision-preparation status (see below).

---

## Owner Decisions — Recorded 2026-12-05 (Phase 8C mandate)

The owner reviewed this register and authorized the following. Approved items are implemented in Phase 8C; deferred items remain gated and documented.

| Ref | Register § | Owner Decision | Disposition |
|-----|-----------|----------------|-------------|
| F-1 | §1 | **APPROVED** — Adopt consistent Unicode subscript notation for chemical formulas (canonical internal format) | Implement (Phase 8C) |
| Praziquantel formula | §1 (F-4/#2) | **APPROVED** — Correct to `C₁₉H₂₄N₂O₂`, verified against the authoritative source (`praziquantel.html`: C<sub>19</sub> H<sub>24</sub> N<sub>2</sub> O<sub>2</sub> — confirmed matching) | Implement (Phase 8C) |
| F-2 | §1 | **APPROVED** — Restore the original source wording "2,4 Dichloro" | Implement (Phase 8C) |
| F-4 | §1 | **APPROVED** — Correct the praziquantel data-entry error using the authoritative original specification | Implement (Phase 8C) |
| K-3 extension | §3 | **APPROVED** — Remove all 11 unsupported WHO-GMP display claims; additionally, the full active project must be searched (not only the six identified files). Certification-related presentation must use neutral wording such as "Quality Standards" or "Quality Assurance". Replacing unsupported claims with "WHO Certified" or "Quality Certified" is **not** permitted | Implement (Phase 8C) |
| F-3 | §1 | **DEFERRED** — No global five-year shelf-life standardization; each affected product to be verified independently | Gated — no change |
| B-7 (7 slugs) | §2 | **DEFERRED** — All seven legacy-only products remain in the catalogue unchanged | Gated — no change |
| C1 (legal entity, VAT) | §4 | **DEFERRED** | Gated — placeholders retained |
| C2 / C5 | §4 | **DEFERRED** | Gated — placeholders retained |
| Q1–Q4 | §4 | **DEFERRED** | Gated — pending markers retained |
| I5 / I6 | §4 | **DEFERRED** | Gated — no change |
| H1 | §4 | **DEFERRED** — Keep the safe empty state | Gated — no change |
| H4 / M2 | §4 | **DEFERRED** | Gated — no change |
| T10 | §4 | **DEFERRED** — No news content without genuine articles | Gated — no change |

**Owner wording constraint (binding for Phase 8C):** certification-related presentation uses neutral wording ("Quality Standards" / "Quality Assurance"); no "WHO Certified"/"Quality Certified" substitutions for the removed unsupported claims.

---

*End of Register — Owner decisions recorded 2026-12-05; implementation proceeds in Phase 8C*