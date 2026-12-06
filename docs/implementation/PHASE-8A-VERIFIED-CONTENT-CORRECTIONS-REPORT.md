# Phase 8A — Verified Business Content Corrections Report

**Date:** 2026-12-05
**Status:** ✅ Corrections complete (K-1…K-8, C1, I3, I4 + 12-spec products.ts re-base). **F-1…F-4 and B-7 remain gated — not implemented, per mandate.** No deployment-readiness declaration. No deploy/commit/push.
**Authoritative reference:** [DRUGS-SOURCE-CORRECTION-AUDIT.md](./DRUGS-SOURCE-CORRECTION-AUDIT.md)
**Source authority (Lineage A, READ-ONLY):** `exisiting website\www.siflondrugs.com\www.siflondrugs.com\` — genuine Siflon Drugs website crawl (Website-Downloader, 2026-12-05T09:54Z). No Pharma/Group content was migrated.

---

## 1. Files Changed

| File | Change summary |
|------|----------------|
| `src/data/products.ts` | Header re-attributed to Lineage A (Phase 7 Pharma crawl declared non-authoritative); 12 authoritative spec sets re-based verbatim (CAS, formula, assay, solubility, packing preserved); 7 Lineage-B legacy slugs **preserved** with B-7 "pending business confirmation" notes; gated F-1…F-4 values untouched |
| `src/lib/constants.ts` | C1 corporate address corrected + "VERIFIED C1" comment; `FACILITY_INFO.addresses` (corporate + Anantapur factory); `EXPORT_INFO` countryCount 32 + verbatim 32-entry country list + 5 Region objects with source-defect comments; `FOUNDING_YEARS` {group: 1996, drugs: 1999}; phones/emails verified; pending placeholders (C2/C5, Q1/Q2/Q3/Q4, I5/I6, H1/H4, M2, C5 form routing) kept intact |
| `src/app/about/page.tsx` | K-1 (Kothur, Telangana), K-2 (Drugs 1999 / group 1996), K-3 ("WHO certified"), K-4 ("32 countries across five regions"), K-8 re-attribution to genuine crawl; 2006-formulations timeline item retained with explicit flag comment; "5 major areas lists 6" source quirk documented, not fixed |
| `src/app/careers/page.tsx` | K-3, K-5 (`career@siflondrugs.com` verified; incorrect `career@siflonpharma.com` removed), K-8 — culture narrative re-flagged as Siflon-group material (amber "⚑ Verification pending" note deliberately names siflonpharma.com as the *source being flagged*, not as Drugs content) |
| `src/app/quality/page.tsx` | K-8 "✓ Verified" note on three pillars (quality.html:188–207); cert numbers/expiry explicitly pending Q1/Q2; WHO card shown as "Observed in legacy" without invented numbers |
| `src/app/exports/page.tsx` | K-4/K-7: "32 countries across five regions"; verified 5-region mapping rendered from `EXPORT_INFO` (Asia 10 / South America 5 / Africa 6 / Europe 7 / Middle East 4); source defects ("Mexico" under South America, "Ethopia [sic]") preserved as published and explicitly flagged |
| `src/app/contact/page.tsx` | K-6/C1: verified Madinaguda corporate address on card + map placeholder with "✓ Verified" note; phone/email cards show verified values with pending fallbacks (`[P2]`, `[C2/C5]`, `[C5]`); C5 form-routing pending state machine preserved (no delivery claimed) |

No other source files were modified. Read-only source folders, other Siflon projects, and the live website were untouched.

## 2. Corrections Implemented (with source evidence)

| ID | Correction | Evidence (Lineage A) |
|----|------------|----------------------|
| K-1 | "Kothur, Telangana" (not Andhra Pradesh) as expansion site | `about-us.html:211` |
| K-2 | Siflon Drugs est. **1999**; Siflon group founded **1996** | `about-us.html:166, 231` |
| K-3 | "WHO certified" (dropped "WHO-GMP" as a claim of the specific GMP scheme) | `about-us.html:166` |
| K-4 | "32 countries across five regions" (dropped "six continents" — not source-backed; "continent" appears nowhere in the crawl) | `exports.html:168–246` |
| K-5 | Careers channel = `career@siflondrugs.com`; removed `career@siflonpharma.com` | `careers.html:172` |
| C1/K-6 | Corporate address: "Plot No. 76 & 77, Madinaguda, Near Miyapur, Hyderabad-500050, Telangana, INDIA." | `contact.html:163–172` |
| I3/K-7 | Export count = **32** countries, **5** regions | `exports.html:168–246` |
| I4 | Region→country mapping (Asia 10, South America 5 incl. "Mexico", Africa 6, Europe 7, Middle East 4 incl. "Ethopia" [sic]) — defects **preserved as published and flagged**, not silently corrected | `exports.html` |
| K-8 | All migrated content re-attributed from the Phase 7 siflonpharma.com crawl to the genuine www.siflondrugs.com crawl (2026-12-05) | audit §2/§11 |
| Products re-base | 12 spec sets (Standard, CAS, formula, assay, solubility, packing) re-based verbatim; typos preserved per audit policy | 12 API spec pages in Lineage A |

**Gated items left untouched:** F-1 (malformed plain-digit formulas / stored Unicode normalization deviation — decision pending), F-2 ("2,4 Dichloro" vs "2,4-Dichloro" — stored value kept), F-3 (shelf-life "5 years normal"/"5 years ambient" wording — kept), F-4 (praziquantel "C₁9H₂4N₂O₂" source quirk — kept), B-7 (7 legacy slugs — **preserved, not deleted/hidden/rewritten**; flagged "pending business confirmation").

## 3. Products Preserved (B-7)

All **19** catalogue slugs remain, structured for SSG + detail routes:

- **12 authoritative (Lineage A):** praziquantel, clorsulon, fenbendazole, butaphosphon, oxyclozanide, rafoxanide, closantel-amino-compound, diiodosalicylic-acid, closantel-base, closantel-sodium, niclosamide, triclabendazole
- **7 legacy-only (Lineage B, preserved pending B-7):** halquinol, enrofloxacin, niclosamide-piperazine-salt, oxfendazole, toltrazuril, albendazole, nitroxynil — each carries a "pending business confirmation" note; no specs were invented for them.

## 4. §7 Verification Results (actual, recorded)

| # | Check | Result |
|---|-------|--------|
| 7.1 | `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` | **PASS — exit 0** (one pre-existing, cosmetic npmrc warning; no type errors) |
| 7.2 | `pnpm build` | **PASS — exit 0.** Build output lists the single dynamic route `ƒ /products/[slug]` with 4/4 static pages prerendered; the 19 slugs are not enumerated in build output by design (force-dynamic, CSP per-request nonce) |
| 7.3 | All 19 product routes | **PASS — verified from the built static sitemap** `.next\server\app\sitemap.xml.body` (Next writes `.body`/`.meta` for static sitemaps): exactly **28 URLs = 9 static routes + 19 `/products/<slug>`** entries. All 19 slugs from §3 present, each `changefreq=monthly`, `priority=0.6`; no slugs missing or extra |
| 7.4 | Product search & category filters | **PASS (static).** Listing search/filter derive entirely from the `PRODUCTS` array (`name`/`slug`/`category`); all 19 records retain category + display fields, so filtering behaviour is unchanged and complete. Logic untouched — no runtime claim made |
| 7.5 | Corrected attribution/contact references | **PASS.** `career@siflonpharma.com` → **0 hits**; `six continents` → **0 hits**; `32+` → **0 hits**. Remaining `siflonpharma` mentions: 4, **all deliberate flag notes** (careers/page.tsx:123, :158 — the K-8 verification-pending block; resources/page.tsx:33 — comment; products.ts:18 — header re-attribution) |
| 7.6 | Exports information | **PASS.** 32 countries / 5 regions rendered from `EXPORT_INFO`; "Mexico under South America" and "Ethopia [sic]" preserved as published and flagged in page copy (map caption + emerald note box). No silent correction |
| 7.7 | No Pharma-specific identity in audited display locations | **PASS within the 7 audited files — with one recorded residual.** None of the audited §2 files contains "WHO-GMP" display text. **Residual (out of §2's identified-file list, NOT fixed per no-unrelated-rework rule):** "WHO-GMP" display text remains in 6 non-audited files — `src/app/layout.tsx:53`, `src/app/page.tsx:91,255,310,570,594`, `src/app/products/[slug]/page.tsx:47`, `src/app/products/layout.tsx:7`, `src/app/products/page.tsx:49`, `src/components/Footer.tsx:18,92` (10 display occurrences). Recommended for a follow-up decision (K-3 extension); **recorded, not implemented** |
| 7.8 | Browser verification | **NOT performed — and not claimed.** The production server was not running and was not restarted (standing instruction). All §7 evidence above is static: tsc/build exit codes, sitemap `.body` file, and source greps |

**Other honest notes:**
- `exports/page.tsx` contains dead strings `'Pending I4 confirmation'` (L144) and `'Country list pending'` (L148) plus the dead fallback branch (L153–161), unreachable because `EXPORT_INFO.regions` is now populated. **Left in place** (removal would be unrelated rework); recorded here.
- `src/lib/constants.ts` key `whoGMP` (lowercase `w`) is an internal identifier and intentionally remains; the case-sensitive "WHO-GMP" greps do not match it.
- Contact cards: verified values shown for main phone / sales phone / info & marketing emails; pending items (technical/pv/exports emails C2/C5, P2) fall back to bracketed pending markers, never invented values.
- U-1 ("World's largest producer of Oxyclozanide") — **not amplified anywhere**; unsubstantiated, per audit.
- About-page 2006 formulations timeline item — retained with an in-source flag comment (source defect, not silently dropped).
- Founder "Mr. R. Ananthaiah" (group) recorded from `about-us.html:231`; the name-missing anomaly at `about-us.html:168` (F-5) noted in the audit, not fixed.

## 5. Remaining Content Gaps (still pending — no invention)

| Ref | Item | Status |
|-----|------|--------|
| C2 / C5 | technical / pv / exports emails; contact-form delivery routing | pending approval |
| Q1 / Q2 | ISO 9001/14001/45001 cert numbers + WHO cert numbers/expiry | pending regulatory confirmation |
| Q3 / Q4 | CEP list (`[]`) | pending |
| I5 / I6 | leadership team (`[]`), subsidiary count | pending |
| H1 / H4 | job openings (`[]`), careers approval workflow | pending |
| M2 | facility photographs | pending |
| B-7 | business confirmation of the 7 legacy-only slugs | **gated** |
| F-1…F-4 | formula policy + related source-defect decisions | **gated** |
| Legal | `LEGAL_ENTITY_NAME` / `VAT_ID` | `[CONTENT_PENDING_APPROVAL]` |
| WHO-GMP residual | 6 non-audited files (10 occurrences), §7.7 above | recorded, awaiting K-3-extension decision |
| 2006 item / U-1 | about-page flag; unsubstantiated claim | documented only |

## 6. Preservation Confirmations (§6 of mandate)

Next.js 15 App Router, Cloudflare/OpenNext `output:'standalone'` config, design system tokens, product routes + force-dynamic rendering, CSP nonce/security headers, SEO metadata, `sitemap.ts`/`robots.txt`, a11y structure, contact-form state machine (`idle → notConnected`, honeypot, "do not claim delivery"), responsive layouts, and all image integration are intact. No security weakening; no unrelated refactoring (the one deliberately-untouched dead branch is recorded in §4).

## 7. Constraints Honoured

- Only the active Siflon Drugs project modified; original source folders read-only; Group/Pharma/Pipes projects untouched; live site untouched.
- No deployment, commit, or push.
- No invented or silently altered business information; source defects preserved and flagged.
- **Stopped before F-1…F-4 and B-7**, per the mandate's explicit instruction.
