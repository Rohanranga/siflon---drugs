# Siflon Drugs — Source Correction & Content Reconciliation Audit

**Audit type:** READ-ONLY source audit + content reconciliation (no source/implementation mutation).
**Authority for this audit:** `exisiting website\www.siflondrugs.com\www.siflondrugs.com\` (the genuine original Siflon Drugs website crawl).
**Date:** 2026-12-05.
**Scope rule:** Audit and reconciliation only. No content correction, asset replacement, or redesign has been performed. Nothing here claims deployment readiness.

> **STOP-CONDITION NOTICE:** This document is the audit deliverable only. The actual content corrections, asset replacement, and redesign are deliberately **not** started. This audit must be reviewed and approved before any implementation phase begins.

---

## Progress Checkpoints (resumable index)

| CP | Coverage | Status |
|----|----------|--------|
| CP-1 | §1 source-folder identification (three lineages) | ✅ done |
| CP-2 | §2 original Drugs source inventory | ✅ done |
| CP-3 | §3 documents + product information inspected | ✅ done |
| CP-4 | §4 original images and assets inventory | ✅ done |
| CP-5 | §5 verified Drugs content | ✅ done |
| CP-6 | §6 Pharma-specific content detected | ✅ done |
| CP-7 | §7 existing implementation that can be retained | ✅ done |
| CP-8 | §8 conflicting / unverified business claims | ✅ done |
| CP-9 | §9 missing genuine Drugs content | ✅ done |
| CP-10 | §10 pages & assets requiring correction | ✅ done |
| CP-11 | §11 recommended correction & migration sequence | ✅ done |
| CP-12 | §12 technical verification + outstanding issues | ✅ done |

Resume from the last unmet CP. Each checkpoint is a self-contained inspection batch.

---

# §1 — Correct source-folder identification

Three distinct source lineages exist on disk. They must be kept separate; they are **not** interchangeable.

| Lineage | Location | What it is | Status for this audit |
|---------|----------|------------|-----------------------|
| **A — Authoritative (correct)** | `exisiting website\www.siflondrugs.com\www.siflondrugs.com\` | The genuine original Siflon Drugs website crawl. `README.txt` = "Website Downloader" Chrome Extension. This is the **primary authority** for Siflon Drugs. | **READ-ONLY authority.** |
| **B — Legacy Drugs crawl (same entity, earlier snapshot)** | `docs/research/probe/raw\` (investigation dated 2026-11-27) | An **earlier crawl of the same www.siflondrugs.com site**. Proven Drugs entity: `slug-halquinol.html:536` = "Copyrights © 2026 Siflon Drugs. All Rights Reserved." Holds 19 `slug-*.html` + `contact.html` + 19 byte-identical dead `product-id-3..21.html` (15,450 B each). | Verified Siflon-Drugs content, but reflects an **older catalogue state (19 products)**. |
| **C — Siflon Pharma crawl** | `exisiting website\siflonpharma.com\siflonpharma.com\` (~296 files, ~39 MB) | The Siflon Pharma / Siflon Drugs & Pharmaceuticals Pvt. Ltd. formulations site. **NOT** the Siflon Drugs API redesign target. | Excluded as authority. Phase 7 used this by mistake. |

**Catalogue-state finding (A vs B):** The genuine Dec-5-2026 crawl (A) contains **12** product detail pages with full specs. The earlier Nov-2026 crawl (B) contains **19** product slugs. In ~9 days the published catalogue appears to have **shrunk from 19 → 12**. The 7 extra slugs in B but absent from A — `halquinol`, `enrofloxacin`, `niclosamide-piperazine-salt`, `oxfendazole`, `toltrazuril`, `albendazole`, `nitroxynil` — are **genuine Drugs content from a legacy state**, flagged "absent from current authoritative crawl → requires business confirmation." They are **not** Pharma material. See §8 (conflict register, item B-7) and §11.

**Do not mix the four business identities.** Siflon Group (1996, PTFE/PTFE-lined components, founders' origin), Siflon Drugs (veterinary APIs, 1999 subsidiary), Siflon Drugs & Pharmaceuticals Pvt. Ltd. (veterinary formulations), and Siflon Vet Pharma / Siflon Polymers / Siflon Engineering / Aloewell Herbals (sibling divisions) are distinct. Group/Pharma text appears *published on* the genuine Drugs site but is group-flavoured wording, not Drugs-specific fact.

---

# §2 — Original Drugs source inventory

Authoritative crawl root `exisiting website\www.siflondrugs.com\www.siflondrugs.com\`.

**HTML pages (20 files):**
- `index.html` — home (4 slider headings incl. "WORLD'S LARGEST PRODUCER OF OXYCLOZANIDE"; main-slider images missing).
- `about-us.html` — company profile + history + infrastructure + quality.
- `products.html` — 12-card product catalogue grid.
- `quality.html` — quality pillars (also carries group-flavoured 1996/PTFE text).
- `exports.html` — export map + 32-country / 5-region table.
- `careers.html` — careers copy (4 culture paragraphs) + `career@siflondrugs.com`; no vacancies.
- `contact.html` — phones/emails/addresses + plain Google Maps embed (no API key).
- `site-presentation.html` — presentation (1999 WHO certified; blank founder field; unverified YouTube ref).
- **12 product detail pages** (full specs): `triclabendazole`, `rafoxanide`, `praziquantel`, `oxyclozanide`, `niclosamide`, `fenbendazole`, `diiodosalicylic-acid`, `closantel-sodium`, `closantel-base`, `closantel-amino-compound`, `clorsulon`, `butaphosphon`.

**Shared chrome:** generic title; 12-item product dropdown; `+91-9652636363`; "© 2018 Siflon Drugs"; Google Analytics `UA-130720582-1`. All 12 product detail pages use `background/6.jpg`.

**Other files:** `pdf/Drugs.pdf` (see §4); vendor chrome in `css/`, `js/`, `plugin/`, `fonts/`; image tree in `images/` (see §4); external `../_external/` (googletagmanager gtag snapshot).

**No API product data for 19 slugs exists in this crawl.** The 12 product detail pages above are the complete spec set in the authoritative source.

---

# §3 — Documents and product information inspected

**PDF:** `pdf/Drugs.pdf` = 3,097,336 B, `%PDF-1.5`, 11 pages, 34 embedded images, **0 extractable text** (scanned/image-only). Metadata-only; **do not migrate** as text. (Distinct from the legacy 9,317,139 B / 28-page / 135-image Drugs.pdf that supplied Phase 6 image extractions.)

**12 product spec extractions (authoritative crawl, verbatim essentials):**

| Slug | Standard | Notable source wording (preserved verbatim, incl. typos) |
|------|----------|-------------------------------------------------------------|
| praziquantel | IH | white crystalline powder; NMT 0.5% w/w; HPLC NLT 98.0%; 25/50 kg. Formula quirk recorded as `C₁9H₂₄N₂O₂`. |
| clorsulon | USP | "C8 H8 CL3 N3 O4 S2"; "Antiparasitic agents/Agents against endoparasites."; RoI NMT 0.1%; TLC T.I NMT 2.0%; HPLC NLT 99%. |
| fenbendazole | "USP/EP/ BP Vet" | RoI NMT 0.3%; HPLC NLT 99%. |
| butaphosphon | (none listed) | "C7 H17 NO2 P+"; 10/25 kg; "Related substances by HPLC NLT 99.0%" (label/assay mismatch, flagged not corrected); Assay 98.0–102.0%. |
| oxyclozanide | IP/BP | "C13 H6 C15 NO3"; "Stable for five years under normal storage conditions."; "Accetone" freely; Ionisable Chlorine NMT 1.4 ml; "Loss on Drying (Vocc.60c)" NMT 0.1%; Assay NLT 98%–NMT 101% dry basis. |
| rafoxanide | IP/BP | "C19 H11 C12 I2 NO3"; Accetone 25 parts; Chloroform 40 parts; LOD NMT 0.5%; Sulphated ash NMT 0.1%; 98–101%. |
| closantel-amino | IHS | "4-amino-2,4 Dichloro-5-methyldiphenyl acetonitrile"; "C15 H12 C12 N2"; Moisture NMT 0.5%; NLT 98.0%. |
| diiodosalicylic-acid | IHS | "3,5-Di iodo-2-hydroxbenzoic acid"; category listed "Anthelmintic" (anomaly, flagged not corrected); Moisture NMT 0.5%; NLT 98%. |
| closantel-base | IHS | "C22 H14 C12 I2 N2 O2"; DMF freely; LOD NMT 0.5%; 98–101%. |
| closantel-sodium | IP/BP | "C22 H13 C12 I2 N2 NaO2"; "Yellow powder slightly hygroscopic"; "Moisture Content 4.8 to 5.8% W/W"; Assay NLT 98.5%–NMT 101.5%. |
| niclosamide | IP/BP | "C13 H8 C12 N2 O4"; "Loss on Drying (Vocc.60c)" NMT 0.5%; 98–101%. |
| triclabendazole | IHS | "C14 H9 C13 N2 OS"; Chemical Name field EMPTY; "Absolute Alcohol: Soluble"; Moisture NMT 1.0%; NLT 98%–NMT 102%. |

**7 legacy-slug verbatim metadata (from Lineage B, `docs/research/LEGACY-PRODUCT-PAGE-INVESTIGATION.md`, 2026-11-27):**

| Slug | CAS | Category note | Formula |
|------|-----|---------------|---------|
| halquinol | 8067-69-4 | Feed supplement (Growth Promoter) & Antimicrobial | C₉H₅ClNOR |
| enrofloxacin | 93106-60-6 | Anthelmintic-flagged | C₁₉H₂₂FN₃O₃ |
| niclosamide-piperazine-salt | 34892-17-6 | — | C₁₇H₁₈Cl₂N₄O₄ |
| oxfendazole | 53716-50-0 | "IP / BP / USP" | C₁₅H₁₃N₃O₃S |
| toltrazuril | 69004-03-1 | "In-house" | C₁₈H₁₄F₃N₃O₄S |
| albendazole | 54965-21-8 | "IP / USP / BP / EP" | C₁₂H₁₅N₃O₂S |
| nitroxynil | 1689-89-0 | "BP/IP" | C₇H₃IN₂O₃ (image bug: `Images/Toltrazuril.png`) |

**Document-level evidence status:** All spec values above are **OBSERVED** directly in the source. No CAS, chemical value, certification, registration, capacity, statistic, export destination, approval, news item, or vacancy was invented. Values with source typos ("Accetone", "3,5-Di iodo", "C12" as I₂/C₂/Cl₂ rendering ambiguity, "Vocc.60c") are **preserved verbatim**, not auto-corrected.

---

# §4 — Original images and assets inventory

Authoritative crawl `images/` tree — 44 files.

**Root images:** `why-us.jpg`, `video.png`, `logo.png`, `logo-small.png`, `favicon.png`, `about.jpg`, `pet.jpg`, `exports.png`, `pdf.png`, `quality.png`, `products.png`, `img-service-1..3.jpg`, `quality1..3.jpg`, 12 `*-products.gif` (catalogue thumbnails), `icons/preloader.svg`, `background/pattern-1..2.png`.

**`images/products/` — 11 local PNGs** (incl. `Praziquantel.png` with a capital P). The 12th product thumbnail (`clorsulon`) is referenced as an absolute remote URL `https://www.siflondrugs.com/images/products/clorsulon.png` and was **not** saved by the crawler — a **crawl gap**, not a missing source asset.

**Gaps (absent from crawl):** `main-slider/image-1..4.jpg`, `background/1..6.jpg` (all product pages reference `background/6.jpg`), `clorsulon.png` (remote ref above), and PNG detail images for `halquinol` / `nitroxynil`.

**Two distinct Drugs.pdf files** — authoritative crawl `pdf/Drugs.pdf` (3,097,336 B / 11 pp / 34 images / 0 text, scanned) vs. legacy 9,317,139 B / 28 pp / 135 images PDF that supplied Phase 6 image extractions. They are different documents; do not conflate.

**Leaked-credential exclusion:** No Google Maps API key exists in the genuine Drugs `contact.html` (plain `https://www.google.com/maps/embed` iframe). The leaked key found earlier (`AIzaSy…ro_U`) lives only under `siflonpharma.com\_external\maps.googleapis.com\...` (Lineage C) and is **never** propagated.

---

# §5 — Verified Drugs content (category 1)

Content in the current implementation confirmed **genuine Siflon Drugs** from Lineage A (authoritative crawl):

- **12 product CAS numbers** — all match the authoritative spec set (praziquantel 55268-74-1, clorsulon 60200-06-8, fenbendazole 43210-67-9, butaphosphon 17316-67-5, oxyclozanide 2277-92-1, rafoxanide 37052-78-9, closantel-amino 61437-85-2, diiodosalicylic 133-91-5, closantel-base 57808-65-8, closantel-sodium 61438-64-0, niclosamide 50-65-7, triclabendazole 68786-66-3).
- **Chemical names** exact, including the "3,5-Di iodo" typo preserved.
- **Standards** (IHS/IH/IP/BP/USP/EP) match.
- **butaphosphon** "10/25 kg" + Standard null; **triclabendazole** Chemical Name null — both correctly reflect source omissions.
- **Contact/phone/email:** main `+91-40-32573153`, sales `+91-9652636363`, `info@`/`marketing@`siflondrugs.com — all genuine.
- **Facility facts (about-us.html:166, :211, :231):** Siflon Drugs = subsidiary of Siflon Group started **1999** for veterinary APIs with "WHO certified" facilities; manufacturing at **Anantapur, Andhra Pradesh** and **Kothur, Telangana**; capacity **350 MT/annum**, planning expansion to **1000 MT/annum**; group **founded 1996 by Mr. R. Ananthaiah** as a small-scale PTFE component industry. `FOUNDING_YEARS = { group: 1996, drugs: 1999 }` in `constants.ts` is **correct**.
- **`career@siflondrugs.com`** (genuine careers.html:172) is the authoritative careers email.
- **Corporate address C1 wording** — genuine contact.html:165 = "Plot No. 76 & 77, Madinaguda, Near Miyapur, Hyderabad-500050, Telangana, INDIA."
- **Export count** — genuine exports.html table = 32 countries, 5 regions.

---

# §6 — Pharma-specific content detected in the current project (category 2)

Places where Siflon-Pharma / Siflon-Group wording or attribution has leaked into the Drugs project (must be re-attributed or corrected, not silently kept as "Drugs" fact):

| File:line | Item | Issue |
|-----------|------|-------|
| `src/app/about/page.tsx:255` | "group materials (siflonpharma.com) and await confirmation by Siflon" | Attributions cite Pharma source. |
| `src/app/careers/page.tsx:122` | comment "genuine copy migrated from Siflon group materials (Phase 7, siflonpharma.com careers page)" | The 4 culture paragraphs are **also** in genuine Drugs careers.html — attribution correctable. |
| `src/app/careers/page.tsx:154` | "(siflonpharma.com, careers page) and await confirmation" | Same. |
| `src/app/careers/page.tsx:201` | displays `career@siflonpharma.com` as ⚑ unverified | Genuine source email is `career@siflondrugs.com` (line 172) — **correctable**. |
| `src/app/quality/page.tsx:67,96` | "three pillars (migrated from Siflon group materials)" / "(siflonpharma.com) and await confirmation" | Pillars also in genuine Drugs quality.html (with quality1/2/3.jpg) — **correctable attribution**. |
| `src/lib/constants.ts:87-89` | C1 corporate address comment "from legacy Siflon-Pharma contact block … (siflonpharma.com crawl)" | Attribution wrong/correctable — genuine Drugs contact.html:165 carries the fuller block. |
| `src/lib/constants.ts:121` | `countryCount: 32` "OBSERVED from legacy" | Now **resolvable** from genuine exports.html (32 countries, 5 regions) — I3/I4 resolvable. |
| `src/data/products.ts:9-15` | header cites siflonpharma.com crawl ("~70 finished formulation brands — no CAS…") | Claim **invalidated** by the authoritative 12-product spec set. |
| `src/app/exports/page.tsx:155` | "Legacy data references Asia, Africa, and Americas regions." | **Stale** — genuine table = Asia/South America/Africa/Europe/Middle East. |
| `src/app/exports/page.tsx:164-168` | "Mexico (Americas), Ethiopia (Africa), and Turkey/Russia (Asia)… pending I4" | Out of sync with genuine 32-country table. |

**Founder / PTFE / 1996 group-flavour:** The genuine Drugs `about-us.html:231` publishes "Founded in 1996 by Mr. R. Ananthaiah … PTFE component manufacturing." So the founder name and PTFE/group history **are** published on the genuine Drugs site (group-flavoured wording). The "chemical engineer" detail (`about/page.tsx:194`) is **verified** at genuine `about-us.html:191–192`: "The founder being a chemical engineer, always had a zeal to establish chemical industry and started Siflon Drugs for the manufacture of veterinary APIs." So the founder name, PTFE/group history, and the chemical-engineer detail are all published on the genuine Drugs site (group-flavoured wording). This **supersedes** the legacy register's "founder name MISSING" entry (that was the Nov-2026 legacy state, Lineage B) and corrects the earlier UNVERIFIED status of F-5 (see §8, updated CP-8).

---

# §7 — Existing implementation that can be retained (category 5)

Preserve all valid existing work; do **not** refactor, rebuild, or replace:

- Next.js 15 App Router + Cloudflare Workers/OpenNext architecture; Tailwind v4; pnpm; `output:'standalone'`.
- Design system, homepage + supporting pages, centralized `src/data/products.ts`, product detail pages, image integration, SEO/sitemap/robots, a11y/security, CSP nonce, contact form validation/state, careers rebuild, existing reports/docs.
- **Product detail page architecture** is **force-dynamic (per-request)**, NOT SSG — `generateStaticParams` deliberately removed (CSP middleware stamps a per-request nonce onto inline flight scripts; build-time bake would break hydration). `sitemap.ts` generates URLs from `PRODUCTS`. The earlier "19 SSG detail pages" wording is **outdated**; decision #8 in DEVELOPMENT-PROGRESS.md carries the Phase-5 revision.
- The **12 authoritative CAS/spec values** in `products.ts` are verified and retained.
- Existing `[CONTENT_PENDING_APPROVAL]` placeholders and empty states that follow the content policy are retained (do not invent values to fill them).

---

# §8 — Conflicting or unverified business claims (category 3) — conflict register

| ID | Claim | Conflict / status |
|----|-------|-------------------|
| F-1 | **Formula normalization deviation.** `products.ts` header claims typos "preserved intentionally and never auto-corrected," yet 7 source-malformed formulas were normalized to Unicode subscript notation: oxyclozanide `C₁₃H₆Cl₅NO₃` ← "C13 H6 C15 NO3"; rafoxanide `C₁₉H₁₁Cl₂I₂NO₃` ← "C19 H11 C12 I2 NO3"; closantel-amino `C₁₅H₁₂Cl₂N₂` ← "C15 H12 C12 N2"; closantel-base `C₂₂H₁₄Cl₂I₂N₂O₂` ← "C22 H14 C12 I2 N2 O2"; closantel-sodium `C₂₂H₁₃Cl₂I₂N₂NaO₂` ← "C22 H13 C12 I2 N2 NaO2"; niclosamide `C₁₃H₈Cl₂N₂O₄` ← "C13 H8 C12 N2 O4"; triclabendazole `C₁₄H₉Cl₃N₂OS` ← "C14 H9 C13 N2 OS". **Documented judgment deviation** — silent technical correction contradicting header policy. | FLAGGED |
| F-2 | `closantel-amino` chemicalName "2,4-Dichloro" vs source "2,4 Dichloro" (spacing). | FLAGGED (minor) |
| F-3 | Shelf-life reworded to "5 years normal" vs source "Stable for five years under normal storage conditions." | FLAGGED (wording deviation) |
| F-4 | `praziquantel` formula quirk `C₁9H₂₄N₂O₂` (mixed subscript). | FLAGGED (recorded) |
| K-1 | **Kothur district conflict.** `about/page.tsx:111-114` "Kothur, Anantapur District" vs genuine `about-us.html:211` "Kothur, Telangana". | CONFLICT — genuine source says **Telangana**. |
| K-2 | **1996 vs 1999 framing.** `about/page.tsx:10` "founded in 1996" for the Drugs page. Genuine: Drugs subsidiary started **1999**; **1996 = Group**. 1996 is only correct as group history. | CONFLICT — reframe. |
| K-3 | **WHO stat wording.** `about/page.tsx:52` Stat "WHO-GMP Certified Facility" vs genuine "WHO certified manufacturing facilities" (`about-us.html:166`). | VERIFY exact stat wording. |
| K-4 | **"Six continents" wording.** `about/page.tsx:209` + `exports/page.tsx:10` "exporting to 32+ countries across six continents." Not source-backed; genuine table = **5 regions**. | CONFLICT — remove/soften. |
| K-5 | **Career email.** Displayed `career@siflonpharma.com` ⚑ vs genuine `career@siflondrugs.com`. | CORRECTABLE. |
| K-6 | **C1 corporate address attribution** (constants.ts:87-89, contact page) points to Pharma; genuine Drugs wording is fuller. | CORRECTABLE. |
| K-7 | **Stale exports note** (`exports/page.tsx:155,164-168`) references 3 legacy regions vs genuine 5-region/32-country table. | CORRECTABLE. |
| K-8 | **Quality attribution** (`quality/page.tsx:67,96`) cites Pharma; pillars are in genuine Drugs quality.html. | CORRECTABLE. |
| F-5 | **"Chemical engineer" detail** for founder (`about/page.tsx:194`) — **VERIFIED** at genuine `about-us.html:191–192`: "The founder being a chemical engineer, always had a zeal to establish chemical industry and started Siflon Drugs for the manufacture of veterinary APIs." (Initially recorded UNVERIFIED; superseded by the CP-5/CP-8 read of `about-us.html` lines 190–294.) | **VERIFIED** (group-flavoured wording published by the Drugs site). |
| B-7 | **7-slug legacy lineage.** `halquinol`, `enrofloxacin`, `niclosamide-piperazine-salt`, `oxfendazole`, `toltrazuril`, `albendazole`, `nitroxynil` present in Lineage B (Nov-2026, 19-product state) but absent from Lineage A (Dec-5-2026, 12-product state). Category (1) verified Drugs legacy-state content; **business confirmation** needed on whether they are still marketed. | FLAGGED — not Pharma material. |
| U-1 | **Unsubstantiated marketing claim.** "World's largest producer of Oxyclozanide" (genuine index.html) — OBSERVED but unsubstantiated; do not amplify. | FLAGGED |

---

# §9 — Missing genuine Drugs content (category 4)

Genuinely-missing items (use safe neutral placeholders / empty states; do **not** invent):

- **Legal entity name** (`LEGAL_ENTITY_NAME` = `[CONTENT_PENDING_APPROVAL]`, I1) — not present in genuine source.
- **Leadership roster** (`LEADERSHIP_TEAM: []`, I5) — genuine source names only the founder (Mr. R. Ananthaiah, `about-us.html:231`); no named leadership team beyond that. The "chemical engineer" role is **verified** (`about-us.html:191–192`, see F-5 — corrected from an earlier unlocatable record).
- **ISO / WHO certificate numbers** — source has **zero** cert numbers; only "WHO certified" wording. ISO 9001/14001/45001 remain `[CONTENT_PENDING_APPROVAL]` (Q1); WHO details pending (Q2).
- **TDS / MSDS / COA / DMF / CEP** — all missing from genuine source.
- **Facility photographs** (`photos: []`, M2) — genuine source has no facility photos.
- **main-slider images** (`image-1..4.jpg`) and `background/1..6.jpg` — crawl gaps.
- **`clorsulon.png`** — remote ref not saved (crawl gap).
- **`halquinol` / `nitroxynil` product detail PNGs** — missing (Lineage B `halquinol.png` 404; `Nitroxynil` no PNG; Nitroxynil had an image bug pointing to Toltrazuril).
- **Technical / PV / export email addresses** (C2/C5) — not in genuine source.
- **Job openings** (`JOB_OPENINGS: []`, H1) and **news** (`NEWS_ARTICLES: []`, T10) — none present.

**Never reuse compromised legacy careers content/assets** (the earlier "Indonesian gambling content" takedown, register §8). The careers rebuild from genuine `careers.html` stands.

---

# §10 — Pages and assets requiring correction

Corrections (to be executed only after audit approval; none performed now):

| Area | Correction |
|------|------------|
| `about/page.tsx` | K-1 Kothur→Telangana; K-2 1996→1999 (Drugs) framing; K-3 WHO stat wording; K-4 drop "six continents"; F-5 "chemical engineer" now VERIFIED — keep the claim with source citation `about-us.html:191–192`; re-attribution note (K-8 style). |
| `careers/page.tsx` | K-5 email → `career@siflondrugs.com`; fix K-8-attribution comments (lines 122/154). |
| `quality/page.tsx` | K-8 attribution → genuine Drugs quality.html; keep pillars. |
| `exports/page.tsx` | K-4 drop "six continents"; K-7 replace 3-region legacy note with genuine 5-region table; resolve I3/I4 from genuine exports.html (32 countries). |
| `contact/page.tsx` + `constants.ts` | K-6/C1 → genuine "Plot No. 76 & 77, Madinaguda, Near Miyapur, Hyderabad-500050, Telangana, INDIA"; fix C1 attribution comment. |
| `data/products.ts` | F-1–F-4 formula/wording deviation register — decide preserve-verbatim vs. normalize as a documented policy; fix header (lines 9-15) claim; B-7 keep 7 legacy slugs flagged pending business confirmation. |
| `IMAGE-ASSET-INVENTORY.md` | Note `clorsulon.png` crawl gap; `halquinol`/`nitroxynil` missing PNGs. |
| `PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md` | Additive reconciliation note (see §11 step R). |

---

# §11 — Recommended correction and migration sequence

Execute **only after** this audit is reviewed/approved. Ordered, low-risk-first; do not mix the four identities.

1. **R (doc reconciliation, no code).** Add an additive note to `PHASE-7-ORIGINAL-WEBSITE-MIGRATION-REPORT.md` explaining the corrected source-folder identification (A = `www.siflondrugs.com` crawl, not the Pharma crawl C), that I3/I4 are resolvable from the genuine 32-country table, and that the `products.ts` header claim was based on the wrong crawl. **Do not erase historical findings.**
2. **K-1/K-2/K-4 (about + exports facts).** Correct Kothur→Telangana; 1996(group)/1999(drugs) framing; drop "six continents." All from genuine source.
3. **K-5 (career email).** Swap to `career@siflondrugs.com`.
4. **K-6/C1 (corporate address).** Adopt genuine full wording; fix constants attribution.
5. **K-7/I3/I4 (exports table).** Replace stale 3-region note with the genuine 5-region / 32-country table.
6. **K-8 (quality + careers + about attribution).** Re-point Pharma attributions to genuine Drugs pages where content matches; keep group-flavoured wording labelled as group.
7. **F-1–F-4 (product formula register).** Make a single documented decision: preserve source-verbatim (with typo) OR normalize — and align `products.ts` header policy accordingly. Record either way.
8. **B-7 (7 legacy slugs).** Seek business confirmation on whether `halquinol/enrofloxacin/niclosamide-piperazine-salt/oxfendazole/toltrazuril/albendazole/nitroxynil` remain marketed. Until confirmed, keep them flagged, not promoted.
9. **§9 placeholders.** Leave `[CONTENT_PENDING_APPROVAL]` / empty states as-is for legal entity, cert numbers, TDS/COA/DMF/CEP, facility photos, openings, news. Do **not** invent.
10. **Assets.** Note crawl gaps (`clorsulon.png`, `halquinol`/`nitroxynil` PNGs, main-slider, background). No fabricated assets.

**Do not** deploy, commit, push, change env vars/API keys, weaken the CSP nonce, or make unnecessary dependency/architecture changes during correction.

---

# §12 — Technical verification and outstanding issues

**Checks run and recorded (executed 2026-12-05, on the existing working tree — the audit modified no source files, so results reflect the pre-audit state):**
- `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` → **exit 0** (clean, no type errors; only a harmless npm warning about the unknown project config `onlyBuiltDependencies`).
- `pnpm build` → **exit 0** — Compiled successfully in 7.0s; 13 build rows: `ƒ /` (183 B / 111 kB), `ƒ /_not-found` (982 B / 103 kB), `ƒ /about`, `ƒ /careers`, `ƒ /contact` (6.1 kB / 112 kB), `ƒ /exports`, `○ /icon.svg` (0 B), `ƒ /news`, `ƒ /products` (4.9 kB / 116 kB), `ƒ /products/[slug]`, `ƒ /quality`, `ƒ /resources`, `○ /sitemap.xml` (129 B / 102 kB); First Load JS shared by all 102 kB; `ƒ Middleware` 34.1 kB; 4 static pages generated; linting disabled (`--no-lint`).

Both checks passed with actual verified output. No defects were fixed or introduced by this audit (record-only).

**Outstanding / carried issues:**
- **Stale-build caveat (Phase 7):** the running `next start -p 3302` server served an older `.next` build (served CSS `3b52824e31f679cd.css` 400s vs on-disk `c75efc4607509811.css`). Mobile-nav open-state and contact `notConnected` state were **NOT VERIFIED** at runtime (source-verified only). Restart is a **user action only** (TaskStop first), per project rule.
- **P5-07** (contrast) open for P7.
- **Two Drugs.pdf files** are distinct (scanned 11-pp vs. legacy 28-pp) — do not conflate in any later migration.
- **Leaked Maps key** (`AIzaSy…ro_U`, Lineage C only) — permanently excluded; never propagated.
- **Deployment readiness is NOT declared** anywhere.

---

## Audit conclusion (summary of findings a–h)

- **(a) Original Drugs source successfully inspected:** YES — Lineage A (`exisiting website\www.siflondrugs.com\www.siflondrugs.com\`) fully inventoried: 20 HTML files, 12 spec pages, image tree, 2 PDFs.
- **(b) How much of the current implementation is verified as Drugs-specific:** The 12 authoritative CAS/spec values, contact/phone/email block, facility facts (1999/1996 duality, Anantapur + Kothur-Telangana, 350/1000 MT), founding years, and `career@siflondrugs.com` are **verified genuine**. The 7 extra slugs + 5 detail PNGs + 12 gifs are **verified Drugs legacy-state** (Lineage B). A minority of attributions point to Pharma (correctable).
- **(c) Whether Pharma material entered the project:** Yes — as **attribution/copy** (careers, quality, about, exports notes) and one displayed careers email. No Pharma *API product data* entered the 19-slug dataset.
- **(d) Which files/pages need correction:** `about`, `careers`, `quality`, `exports`, `contact` pages + `constants.ts` C1 + `data/products.ts` (header + formula register + 7-slug flags) + Phase 7 report note.
- **(e) What can be retained:** All architecture, design system, force-dynamic product pages, 12 verified spec values, placeholders, SEO/a11y/CSP work.
- **(f) Whether genuine Drugs source info is still missing:** Yes — legal entity name, cert numbers, TDS/COA/DMF/CEP, facility photos, job openings, news, and 4 image groups (main-slider, background, clorsulon.png, halquinol/nitroxynil PNGs). The founder "chemical engineer" role is **not** missing — verified at `about-us.html:191–192`. Use placeholders for the rest; do not invent.
- **(g) Recommended next implementation phase:** The §11 sequence (R → K-1..K-8 → F-1..F-4 → B-7 → §9 placeholders → asset gap notes), gated on approval of this audit.
- **(h) Build/TypeScript checks:** Executed in this audit pass — `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` exit 0; `pnpm build` exit 0 (13 rows; 4 static pages; shared First Load JS 102 kB; middleware 34.1 kB). Full output recorded in §12. No defects fixed or introduced by the audit (record-only).

**Final rule honored:** The existing work is protected; the correct Siflon Drugs source (Lineage A) is used as authority; the four business identities (Group / Drugs API / Drugs & Pharma formulations / Vet Pharma siblings) are not mixed.
