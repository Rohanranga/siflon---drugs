# Phase 8C — Approved Decisions Report

**Project:** Siflon Drugs website (`siflon-drugs-website-new`)
**Date:** 2026-12-05
**Mandate source:** Phase 8B Business Decisions Register — owner review recorded 2026-12-05
**Status:** ✅ **All owner-approved items implemented; all deferred items documented and left gated.**
**Scope:** Siflon Drugs project only. Original source folders read-only. Siflon Group / Pharma / Pipes untouched. No deploy, no commit, no push.

---

## 1. Owner Decisions (from Phase 8B register §Owner Decisions)

The owner reviewed `PHASE-8B-BUSINESS-DECISIONS-REGISTER.md` and authorised the following. Only the **APPROVED** rows were implemented; the **DEFERRED** rows were left gated.

| Ref | Decision | Disposition |
|-----|----------|-------------|
| F-1 | APPROVED — Adopt consistent Unicode subscript notation for chemical formulas (canonical internal format) | **Implemented** |
| Praziquantel formula | APPROVED — Correct to `C₁₉H₂₄N₂O₂`, verified against the authoritative source | **Implemented** |
| F-2 | APPROVED — Restore the original source wording for the closantel-amino-compound chemical name | **Implemented** |
| F-4 | APPROVED — Correct the Praziquantel data-entry error using the authoritative original specification | **Implemented** |
| K-3 extension | APPROVED — Remove all 11 unsupported WHO-GMP display claims; whole-project search (not only the six identified files); neutral wording ("Quality Standards" / "Quality Assurance"); **do NOT** replace with "WHO Certified" / "Quality Certified" | **Implemented** |
| F-3 | DEFERRED — No global 5-year shelf-life standardization; verify each product independently, later | Gated — no change |
| B-7 (7 slugs) | DEFERRED — All seven legacy-only products remain in the catalogue unchanged | Gated — no change |
| C1 (legal entity, VAT) | DEFERRED | Gated — placeholders retained |
| C2 / C5 | DEFERRED | Gated — placeholders retained |
| Q1–Q4 | DEFERRED | Gated — pending markers retained |
| I5 / I6 | DEFERRED | Gated — no change |
| H1 | DEFERRED — Keep the safe empty state | Gated — no change |
| H4 / M2 | DEFERRED | Gated — no change |
| T10 | DEFERRED — No news content without genuine articles | Gated — no change |

---

## 2. Changes Implemented (all with source evidence)

### 2.1 Formula / spec corrections — `src/data/products.ts`

| Item | Location | Value applied | Source evidence |
|------|----------|---------------|-----------------|
| Praziquantel molecular formula (F-4 + approved) | [products.ts:260](src/data/products.ts#L260) | `molecularFormula: 'C₁₉H₂₄N₂O₂'` | Authoritative source `praziquantel.html` — C<sub>19</sub> H<sub>24</sub> N<sub>2</sub> O<sub>2</sub> |
| Praziquantel correction record | [products.ts:33–34](src/data/products.ts#L33-L34) | Header comment documents the source value (`"C₁9H₂₄N₂O₂"` mixed subscript/plain → corrected `C₁₉H₂₄N₂O₂`) | Historical source value preserved in comment |
| Closantel-amino-compound chemical name (F-2) | [products.ts:417](src/data/products.ts#L417) | `chemicalName: '4-amino-2, 4 Dichloro-5-methyldiphenyl acetonitrile'` | Source `closantel-amino-compound.html:169` — reads exactly `4-amino-2, 4 Dichloro-5-methyldiphenyl acetonitrile` (space after the comma in `2, 4`) |
| Closantel F-2 source-spelling note | [products.ts:435–436](src/data/products.ts#L435-L436) | `notes` field documents the source spelling and that the earlier stored form `2,4-Dichloro` (hyphen added in an earlier phase) was reverted per the approved decision | Source spelling preserved; rationale documented |

**F-1 note:** The Unicode-subscript canonical format is now the consistent internal representation. `C₁₉H₂₄N₂O₂` (all subscripts Unicode) is the applied value; the mixed `C₁9…` form appears **only** in the historical header comment (L33) as the recorded *source* value, not in live data.

**Unchanged (as mandated):** the closantel-amino-compound molecular formula at [products.ts:418](src/data/products.ts#L418) (`C₁₅H₁₂Cl₂N₂`) was **not** touched — it was not in the approved correction set. The 12 other verified specification sets are preserved.

### 2.2 K-3 extension — neutralisation of unsupported WHO-GMP display claims

The K-3 extension removed every **hyphenated "WHO-GMP"** display claim and replaced it with neutral wording. A **whole-project** search was performed (per the extension's mandate), not limited to the six files in register §3.

**Confirmed neutral display locations:**

| File | Location | Neutralised text |
|------|----------|------------------|
| [layout.tsx:53](src/app/layout.tsx#L53) | site metadata description | "Veterinary pharmaceutical manufacturer with **documented quality standards**. Producing active pharmaceutical ingredients for animal health worldwide." |
| [page.tsx:91–92](src/app/page.tsx#L91-L92) | mission pillar | `h3: 'Quality Assurance'`, body "Manufacturing standards aligned with internationally recognised pharmaceutical quality requirements." |
| [page.tsx:257–259](src/app/page.tsx#L257-L259) | hero paragraph | "…producing Active Pharmaceutical Ingredients and finished veterinary formulations **under internationally recognised quality standards**." |
| [page.tsx:286](src/app/page.tsx#L286) | hero stat card | `{ value: 'ISO', label: 'Quality Standards', sub: 'Certifications pending approval' }` |
| [page.tsx:287](src/app/page.tsx#L287) | hero stat card | `{ value: 'QA', label: 'Quality Assurance', sub: 'Certification details pending approval' }` |
| [page.tsx:594](src/app/page.tsx#L594) | exports stat | `{ value: 'QA', unit: '', label: 'Quality Assurance' }` |
| [products/[slug]/page.tsx:47](src/app/products/[slug]/page.tsx#L47) | generateMetadata fallback | "…Manufactured at Siflon Drugs, Hyderabad, **under documented quality standards**." |
| [products/layout.tsx:6–7](src/app/products/layout.tsx#L6-L7) | PRODUCTS_DESC | "…Each product manufactured **under documented quality standards**." |
| [products/page.tsx:48–50](src/app/products/page.tsx#L48-L50) | catalogue hero | "Each product is manufactured **under documented quality standards**." |
| [Footer.tsx:18](src/components/Footer.tsx#L18) | footer quality link | `{ label: 'Quality Assurance', href: '/quality#certifications' }` |
| [Footer.tsx:92](src/components/Footer.tsx#L92) | footer brand blurb | "Veterinary pharmaceutical manufacturer **with documented quality standards**." |

#### Judgment call — L287 stat card (documented per mandate)

The former stat card read `{ value: 'WHO', label: 'GMP Certified', sub: 'Status: Observed' }`. It was neutralised to `{ value: 'QA', label: 'Quality Assurance', sub: 'Certification details pending approval' }`. **The honest pending-approval state was preserved** in the `sub` field (the "OBSERVED" / pending-approval condition is retained, not erased) — only the unsupported "WHO-GMP Certified" claim was removed. This keeps the card truthful: it presents no certification as fact while still indicating that certification details are pending. This is a deliberate judgment call, not a wholesale deletion of status.

#### Internal `whoGMP` key — intentionally retained

The lower-case identifier `CERTIFICATIONS.whoGMP` in [constants.ts:115](src/lib/constants.ts#L115) (`whoGMP: { status: 'OBSERVED', … }`) is **retained**. It is an internal data key, not a display claim; case-sensitive "WHO-GMP" searches do not match the lower-case `whoGMP` token. Its consumer at [page.tsx:310](src/app/page.tsx#L310) (`Quality Standards: {CERTIFICATIONS.whoGMP.status}`) now displays the label "Quality Standards" with the observed/pending status — consistent with the neutral wording.

#### Critical string distinction — "WHO certified" (no GMP) RETAINED

The K-3 extension targets the **hyphenated "WHO-GMP"** claim only. The **source-verified** phrasing **"WHO certified"** (space, no GMP) is a distinct, genuinely source-backed statement (Lineage A `about-us.html`: "WHO certified") and is **intentionally retained** — 15 occurrences across `about`, `careers`, `exports`, and `quality` pages. These were **not** removed and **not** the substitution the mandate forbids ("WHO Certified" / "Quality Certified", capital C). Verified: a case-sensitive grep for `WHO Certified` / `Quality Certified` returns **zero** matches in `src/` and `public/`; the retained phrases are lowercase-c "WHO certified".

**Careers lineage flag:** the "Life at Siflon" culture narrative on the careers page (narrative block ~L127–165) carries an unverified-lineage comment (L122–126). That flag is scoped to the **narrative only** — it does **not** extend to the three "WHO certified" claims on that page, which remain source-verified and retained.

---

## 3. Deferred items — documented, left gated (no change)

The following owner-deferred decisions were **not** implemented and remain exactly as-is in the codebase:

- **F-3** — No global 5-year shelf-life standardization. Each affected product's shelf-life is to be verified independently later. *(See §5 register-inaccuracy note re: the praziquantel shelf-life row.)*
- **B-7** — All seven legacy-only slugs remain in the catalogue unchanged.
- **C1** — Legal entity / VAT placeholders retained.
- **C2 / C5** — Tech/PV/exports email + form-routing placeholders retained.
- **Q1–Q4** — ISO/WHO certificate-number and CEP pending markers retained.
- **I5 / I6** — Leadership / subsidiary-count items unchanged.
- **H1** — Safe empty state kept.
- **H4 / M2** — Approval workflow / facility-photo items unchanged.
- **T10** — No news content added without genuine articles.

---

## 4. Verification (actual results, 2026-12-05)

All checks below were **run and passed** this phase.

| Check | Command / method | Result |
|-------|-----------------|--------|
| TypeScript | `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` | **PASS — exit 0** (cosmetic pre-existing npmrc warning about `onlyBuiltDependencies`; not an error) |
| Production build | `pnpm build` | **PASS — exit 0**, 13 route rows + Middleware, 4/4 static pages |
| Sitemap | `.next\server\app\sitemap.xml.body` | **28 URLs, 19 product slugs** |
| Product routes | `PRODUCTS` slug count + `products/[slug]` lookup + `generateStaticParams`-independent sitemap | **19 slugs intact** (the 20th `slug:` grep hit is the type definition at products.ts:57, not a data entry) |
| Formula / spec consistency | grep `C₁₉H₂₄N₂O₂` / `C₁9H` / closantel chemical name | **PASS** — `C₁₉H₂₄N₂O₂` live at products.ts:260; old `C₁9` only in header comment L33; closantel chemical name verbatim at products.ts:417 |
| Residual unsupported WHO-GMP | grep `WHO-GMP`/`WHO GMP` (and `WHO Certified`/`Quality Certified`) in `src/` + `public/` | **PASS — zero residual** hyphenated WHO-GMP; zero forbidden "WHO Certified"/"Quality Certified" substitutions. Retained lowercase "WHO certified" = 15 (source-verified, distinct string) |
| Internal `whoGMP` key retained | grep `whoGMP` | **Intact** — constants.ts:115 (key) + consumers page.tsx:310, quality/page.tsx:124/126/127 |

**Not performed / not claimed:**
- **Browser verification** — a production server was not running and, per standing instruction, was **not** restarted. No runtime browser claims are made in this phase.
- **Deployment readiness** — **still not declared.**
- Read-only source folders and other Siflon projects (Group, Pharma, Pipes) were **not modified.** No deploy / commit / push.

---

## 5. Register-inaccuracy note (carried forward, no change made)

The Phase 8B register's **F-3** row cited `praziquantel.html:176` as a shelf-life source. The authoritative `praziquantel.html` page in fact has **no shelf-life row**. F-3 was **deferred** by the owner and **no change** was made; this note is recorded so the later independent shelf-life verification (F-3) does not rely on the inaccurate line reference. No other register references were altered.

---

## 6. Summary

- **5 approved items implemented** with source evidence: praziquantel formula correction + Unicode-subscript canonical form (F-1 / F-4), closantel-amino-compound chemical-name restoration (F-2), and whole-project neutralisation of all unsupported WHO-GMP display claims with neutral wording (K-3 extension).
- **10 deferred items documented and left gated.**
- **All build/type/sitemap/formula/WHO-GMP checks passed.** No deploy, commit, or push; read-only source and sibling projects untouched.
- **Next:** owner may later lift the deferred gates (F-3 independent shelf-life verification, B-7 commercial confirmation, C1/C2/C5/Q/I placeholders, H1/H4/M2/T10) in subsequent phases.

*End of Phase 8C report.*
