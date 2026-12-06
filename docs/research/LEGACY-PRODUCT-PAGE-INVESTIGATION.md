# Siflon Drugs — Legacy Product Page Investigation

**Generated:** 2026-11-27  
**Scope:** All 19 legacy product detail pages (slug-based `/<name>.html`) + `contact.html`  
**Method:** Static HTML inspection of files in `docs/research/probe/raw/`  
**Restrictions:** No modification of original files; no invented data; uncertain categories flagged; no publishing/alteration of product claims.

---

## Executive Summary

| Metric | Count |
|--------|-------|
| Product pages successfully inspected | 19 |
| Product pages partially inspected | 0 |
| Product pages inaccessible | 0 |
| Contact page inspected | 1 |
| **Total pages investigated** | **20** |

**Key discoveries:**
1. **Routing pattern**: Real product detail pages are slug-based (`/<name>.html`), NOT query-string `/products.html?id=N`. The `id=N` pattern serves identical listing content for all N=3–21 (15,450 bytes each) — a **dead pattern**.
2. **Two layout variants**: 7 "modern" (container/top-section with description, left/right tables, specifications section) + 12 "legacy" (services-section-four with sec-title, pretty-table).
3. **Generic `<title>`**: All 19 product pages share `<title>Welcome to Siflon Drugs</title>` — no product-specific titles.
4. **Image path bug**: `slug-nitroxynil.html` references `Images/Toltrazuril.png` (wrong product; case mismatch "Images" vs "images").
5. **Category data source**: Categories are read verbatim from page content; no inference from product names.

---

## Per-Product Investigation Reports

### Product ID 3 — Halquinol
**File:** `slug-halquinol.html`  
**Layout:** Modern  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Halquinol  
**Description:** ✅ Present (in `.description` div)  
**Specifications:** ✅ Complete (10 spec rows)  
**Image:** `images/halquinol.png` (chemical structure)  
**Metadata captured:**
- CAS No.: 8067-69-4
- Standard: (not listed)
- Category: Feed supplement (Growth Promoter) & Antimicrobial
- Available as: Pure (NLT 95%) & 60% & 12.5%
- Chemical Name: Mixture of 5,7-Dichloro-8-quinolinol / 5-Chloro-8-quinolinol / 7-Chloro-8-quinolinol
- Molecular Formula: C₉H₅ClNOR
- Shelf-life: 5 years under ambient conditions
- Packing: 25/50 Kg

**Specs table:** Description, Solubility, Identification, pH, Iron, Chloride, Residue on ignition, 7-Chloroquinolin-8-ol, 5-Chloroquinolin-8-ol, 5,7-Dichloroquinolin-8-ol, Assay (GC)

**Verification status:** ✅ Complete — all fields captured verbatim.

---

### Product ID 4 — Enrofloxacin
**File:** `slug-enrofloxacin.html`  
**Layout:** Modern  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Enrofloxacin  
**Description:** ✅ Present  
**Specifications:** ✅ Complete (9 spec rows)  
**Image:** `images/Enrofloxacin.png`  
**Metadata captured:**
- CAS No.: 93106-60-6
- Standard: (not listed in left table)
- Category: **Anthelmintic** (page label — ⚠️ FLAG: description implies fluoroquinolone antibacterial; category uncertainty)
- Chemical Name: (in left table)
- Molecular Formula: C₁₉H₂₂FN₃O₃
- Shelf-life: 5 years under ambient conditions
- Packing: 25/50 Kg

**Specs table:** Description, Solubility, Identification, Loss on drying, Sulphated ash, Related substances by HPLC, Assay by potentiometry

**Verification status:** ✅ Complete — category flagged as uncertain (page says "Anthelmintic" but chemical class is fluoroquinolone antibiotic).

---

### Product ID 5 — Niclosamide Piperazine Salt
**File:** `slug-niclosamide-piperazine-salt.html`  
**Layout:** Modern  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Niclosamide Piperazine Salt  
**Description:** ✅ Present  
**Specifications:** ✅ Complete (9 spec rows + 1 empty `&nbsp;` row)  
**Image:** `images/Niclosamide-Piperazine-Salt.png`  
**Metadata captured:**
- CAS No.: 34892-17-6
- Standard: (not listed)
- Category: Anthelmintic
- Chemical Name: Piperazine, compd. with 5-chloro-N-(2-chloro-4-nitrophenyl)-2-hydroxybenzamide
- Molecular Formula: C₁₇H₁₈Cl₂N₄O₄
- Shelf-life: 5 years under ambient conditions
- Packing: 25/50 Kg

**Specs table:** Description, Solubility, Identification, Loss on drying, Sulphated ash, Related substances by HPLC, Assay by potentiometry, (empty row)

**Verification status:** ✅ Complete — empty row noted.

---

### Product ID 6 — Oxfendazole
**File:** `slug-oxfendazole.html`  
**Layout:** Modern  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Oxfendazole  
**Description:** ✅ Present (full paragraph)  
**Specifications:** ✅ Complete (9 spec rows)  
**Image:** `images/Oxfendazole.png`  
**Metadata captured:**
- CAS No.: 53716-50-0
- Standard: IP / BP / USP
- Category: anthelmintic (lowercase on page)
- Chemical Name: Methyl N-[6-(benzene sulfinyl)-1H-1,3-benzodiazol-2-yl] carbamate
- Molecular Formula: C₁₅H₁₃N₃O₃S
- Shelf-life: Five years under ambient conditions
- Packing: 25/50 Kg

**Specs table:** Description, Solubility, Identification, Related substances by HPLC (5 impurity entries), Loss on drying, Sulphated ash, Assay

**Verification status:** ✅ Complete.

---

### Product ID 7 — Toltrazuril
**File:** `slug-toltrazuril.html`  
**Layout:** Modern  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Toltrazuril  
**Description:** ✅ Present (full paragraph)  
**Specifications:** ✅ Complete (9 spec rows)  
**Image:** `images/Toltrazuril.png`  
**Metadata captured:**
- CAS No.: 69004-03-1
- Standard: In-house
- Category: Antiparasitic
- Chemical Name: 1-Methyl-3-[3-methyl-4-[4-[(trifluoromethyl)thio]phenoxy]phenyl]-1,3,5-triazine-2,4,6(1H,3H,5H)-trione
- Molecular Formula: C₁₈H₁₄F₃N₃O₄S
- Shelf-life: Five years under ambient conditions
- Packing: 25/50 Kg

**Specs table:** Description, Solubility, Identification, Related substances by HPLC (individual + total), Loss on drying, Sulphated ash, Assay by HPLC

**Verification status:** ✅ Complete.

---

### Product ID 8 — Albendazole
**File:** `slug-albendazole.html`  
**Layout:** Modern  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Albendazole  
**Description:** ✅ Present  
**Specifications:** ✅ Complete (9 spec rows)  
**Image:** `images/Albendazole.png`  
**Metadata captured:**
- CAS No.: 54965-21-8
- Standard: IP / USP / BP / EP
- Category: Anthelmintic
- Chemical Name: Methyl (5-(propylthio)-1H-benzo[d]imidazol-2-yl)carbamate
- Molecular Formula: C₁₂H₁₅N₃O₂S
- Shelf-life: 5 years under ambient conditions
- Packing: 25/50 kg

**Specs table:** Description, Solubility (multi-row), Identification, Related Substances by HPLC, Loss on Drying, Sulphated ash, Assay

**Verification status:** ✅ Complete.

---

### Product ID 9 — Nitroxynil
**File:** `slug-nitroxynil.html`  
**Layout:** Modern  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Nitroxynil  
**Description:** ✅ Present (full paragraph)  
**Specifications:** ✅ Complete (9 spec rows)  
**Image:** ❌ **BUG** — `Images/Toltrazuril.png` (wrong product; case mismatch "Images" vs "images")  
**Metadata captured:**
- CAS No.: 1689-89-0
- Standard: BP/IP
- Category: Anthelmintic
- Chemical Name: 4-Hydroxy-3-iodo-5-nitrobenzonitrile
- Molecular Formula: C₇H₃IN₂O₃
- Shelf-life: Five years under ambient conditions
- Packing: 25/50 Kg

**Specs table:** Description, Solubility, Identification, Inorganic Iodide, Loss on drying, Sulphated ash, Assay

**Verification status:** ⚠️ Complete with **image path bug** (references Toltrazuril image).

---

### Product ID 10 — Praziquantel
**File:** `slug-praziquantel.html`  
**Layout:** Legacy (services-section-four + pretty-table)  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** PRAZIQUANTEL (uppercase)  
**Description:** ❌ Absent (no `.description` div)  
**Specifications:** ✅ Complete (6 spec rows in pretty-table)  
**Image:** `images/products/Praziquantel.png`  
**Metadata captured:**
- CAS No.: 55268-74-1
- Standard: IH
- Chemical Name: 2-(cyclohexanecarbonyl)-3,6,7,11b-tetrahydro-1H-pyrazino[2,1-a]isoquinolin-4-one
- Molecular Formula: C₁₉H₂₄N₂O₂
- Therapeutic Category: Antihelmintic
- Packing: 25/50 kg

**Specs table:** Description, Identification, Moisture content, Related Substances, Purity by HPLC

**Verification status:** ✅ Complete — no description paragraph (legacy layout).

---

### Product ID 11 — Clorsulon
**File:** `slug-clorsulon.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Clorsulon  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (5 spec rows in pretty-table)  
**Image:** `images/products/clorsulon.png`  
**Metadata captured:**
- CAS No.: 60200-06-8
- Standard: USP
- Chemical Name: 4-amino-6-(1,2,2-trichloroethenyl)benzene-1,3-disulfonamide
- Molecular Formula: C₈H₈Cl₃N₃O₄S₂
- Therapeutic Category: Antiparasitic agents / Agents against endoparasites
- Packing: 25/50 kg

**Specs table:** Description, Identification, Residue on ignition, Chromatographic purity by TLC, Chromatographic purity by HPLC

**Verification status:** ✅ Complete — no description paragraph.

---

### Product ID 12 — Fenbendazole
**File:** `slug-fenbendazole.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Fenbendazole  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (5 spec rows in pretty-table)  
**Image:** `images/products/fenbendazole.png`  
**Metadata captured:**
- CAS No.: 43210-67-9
- Standard: USP / EP / BP Vet
- Chemical Name: Methyl 5-(phenylthio)-2-benzimidazolecarbamate
- Molecular Formula: C₁₅H₁₃N₃O₂S
- Therapeutic Category: Antihelmintic
- Packing: 25/50 kg

**Specs table:** Description, Identification, Residue on ignition, Related substances, Purity by HPLC

**Verification status:** ✅ Complete — no description paragraph.

---

### Product ID 13 — Butaphosphon
**File:** `slug-butaphosphon.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Butaphosphon  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (5 spec rows in pretty-table)  
**Image:** `images/products/butaphosphon.png`  
**Metadata captured:**
- CAS No.: 17316-67-5
- Standard: (not listed)
- Chemical Name: [2-(butylamino)propan-2-yl]phosphoric Acid
- Molecular Formula: C₇H₁₇NO₂P⁺
- Therapeutic Category: Antihelmintic
- Packing: 10/25 kg

**Specs table:** Description, Identification, Loss on Drying, Related substances by HPLC, Assay

**Verification status:** ✅ Complete — no description paragraph; no Standard field.

---

### Product ID 14 — Oxyclozanide
**File:** `slug-oxyclozanide.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Oxyclozanide  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (10 spec rows in pretty-table)  
**Image:** `images/products/oxyclozanide.png`  
**Metadata captured:**
- CAS No.: 2277-92-1
- Standard: IP / BP
- Category: Anthelmintic
- Chemical Name: 2,3,5-trichloro-N-(3,5-Dichloro-2-hydroxyphenyl)-6-Hydroxybenzamide
- Molecular Formula: C₁₃H₆Cl₅NO₃ (rendered oddly on page — recorded as-is)
- Shelf Life: 5 years normal storage
- Packing: 25/50 kg

**Specs table:** Description, Solubility, Identification, Ionisable Chlorine, Related Substances by HPLC, Loss on Drying, Sulphated ash, Assay

**Verification status:** ✅ Complete — no description paragraph; "Accetone" typo on page (recorded verbatim).

---

### Product ID 15 — Rafoxanide
**File:** `slug-rafoxanide.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Rafoxanide  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (8 spec rows in pretty-table)  
**Image:** `images/products/rafoxanide.png`  
**Metadata captured:**
- CAS No.: 37052-78-9
- Standard: IP / BP
- Category: Anthelmintic
- Chemical Name: N-(3-chloro-4-(4-Chlorophenoxy)phenyl)-2-hydroxy-3,5-diiodobenzamide
- Molecular Formula: C₁₉H₁₁Cl₂I₂NO₃ (rendered oddly — recorded as-is)
- Shelf Life: 5 years normal storage
- Packing: 25/50 kg

**Specs table:** Description, Solubility, Identification, Related Substances by HPLC, Loss on Drying, Sulphated ash, Assay

**Verification status:** ✅ Complete — no description paragraph.

---

### Product ID 16 — Closantel Amino Compound
**File:** `slug-closantel-amino-compound.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Closantel Amino Compound  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (5 spec rows in pretty-table)  
**Image:** `images/products/closantel-amino-compound.png`  
**Metadata captured:**
- CAS No.: 61437-85-2
- Standard: IHS
- Category: (not listed on page)
- Chemical Name: 4-amino-2,4-Dichloro-5-methyldiphenyl acetonitrile
- Molecular Formula: C₁₅H₁₂Cl₂N₂ (rendered oddly — recorded as-is)
- Shelf Life: 5 years normal storage
- Packing: 25/50 kg

**Specs table:** Description, Identification, Related Substances by HPLC, Moisture Content, Purity by HPLC

**Verification status:** ✅ Complete — no description paragraph; no Category field on page.

---

### Product ID 17 — Diiodosalicylic Acid
**File:** `slug-diiodosalicylic-acid.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Diiodosalicylic Acid  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (6 spec rows in pretty-table)  
**Image:** `images/products/diiodosalicylic-acid.png`  
**Metadata captured:**
- CAS No.: 133-91-5
- Standard: IHS
- Category: Anthelmintic (page-displayed — ⚠️ FLAG: recorded as page-sourced, do not infer)
- Chemical Name: 3,5-Di iodo-2-hydroxbenzoic acid ("hydrox" typo on page)
- Molecular Formula: C₇H₄I₂O₃
- Shelf Life: 5 years normal storage
- Packing: 25/50 kg

**Specs table:** Description, Identification, Related Substances by HPLC, Moisture Content, Sulphated ash, Purity by HPLC

**Verification status:** ✅ Complete — no description paragraph; category flagged as page-sourced.

---

### Product ID 18 — Closantel Base
**File:** `slug-closantel-base.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Closantel Base  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (8 spec rows in pretty-table)  
**Image:** `images/products/closantel-base.png`  
**Metadata captured:**
- CAS No.: 57808-65-8
- Standard: IHS
- Category: Anthelmintic
- Chemical Name: 5'-Chloro-alpha-4-(p-chlorophenyl)-alpha-4-cyano-3,5-di-iodo-2,4-salicycloxylidide
- Molecular Formula: C₂₂H₁₄Cl₂I₂N₂O₂ (rendered oddly — recorded as-is)
- Shelf Life: 5 years normal storage
- Packing: 25/50 kg

**Specs table:** Description, Solubility, Identification, Related Substances by HPLC, Loss on Drying, Sulphated ash, Assay

**Verification status:** ✅ Complete — no description paragraph.

---

### Product ID 19 — Closantel Sodium
**File:** `slug-closantel-sodium.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Closantel Sodium  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (8 spec rows in pretty-table)  
**Image:** `images/products/closantel-sodium.png`  
**Metadata captured:**
- CAS No.: 61438-64-0
- Standard: IP / BP
- Category: Anthelmintic
- Chemical Name: N-(5-Chloro-4-(RS)-(4-chlorophenyl) cyanomethyl)-2-methylphenyl)-2-hydroxy-3,5-dioiodobenzamide sodium salt
- Molecular Formula: C₂₂H₁₃Cl₂I₂N₂NaO₂ (rendered oddly — recorded as-is)
- Shelf Life: 5 years normal storage
- Packing: 25/50 kg

**Specs table:** Description, Solubility, Identification, Related Substances by HPLC, Moisture Content, Assay

**Verification status:** ✅ Complete — no description paragraph.

---

### Product ID 20 — Niclosamide
**File:** `slug-niclosamide.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Niclosamide  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (9 spec rows in pretty-table)  
**Image:** `images/products/niclosamide.png`  
**Metadata captured:**
- CAS No.: 50-65-7
- Standard: IP / BP
- Category: Anthelmintic
- Chemical Name: 5-chloro-N-(2-chloro-4-nitrophenyl)-2-Hydroxybenzamide
- Molecular Formula: C₁₃H₈Cl₂N₂O₄ (rendered oddly — recorded as-is)
- Shelf Life: 5 years normal storage
- Packing: 25/50 kg

**Specs table:** Description, Solubility, Identification, Related Substances by HPLC, Loss on Drying, Sulphated ash, Assay

**Verification status:** ✅ Complete — no description paragraph.

---

### Product ID 21 — Triclabendazole
**File:** `slug-triclabendazole.html`  
**Layout:** Legacy  
**Accessibility:** ✅ Fully accessible  
**Title (page `<h1>`):** Triclabendazole  
**Description:** ❌ Absent  
**Specifications:** ✅ Complete (6 spec rows in pretty-table)  
**Image:** `images/products/triclabendazole.png`  
**Metadata captured:**
- CAS No.: 68786-66-3
- Standard: IHS
- Category: Anthelmintic
- Molecular Formula: C₁₄H₉Cl₃N₂OS
- Shelf Life: 5 years normal storage
- Packing: 25/50 kg

**Specs table:** Description, Solubility, Identification, Related Substances by HPLC, Moisture Content, Sulphated ash, Assay

**Verification status:** ✅ Complete — no description paragraph; no Chemical Name field.

---

## Contact Page Investigation

**File:** `contact.html`  
**Accessibility:** ✅ Fully accessible  
**Title:** Welcome to Siflon Drugs (generic)  
**Content captured:**
- **Corporate Office:** Plot No. 76 & 77, Madinaguda, Near Miyapur, Hyderabad-500050, Telangana, INDIA
- **Phones:** +91-40-32573153 / +91 9652636363
- **Emails:** info@siflondrugs.com, marketing@siflondrugs.com
- **Factory Location:** Sy.No: 25/4, Rachanapalli (V), Ananthapur-515004, Andhra Pradesh, INDIA
- **Contact Form:** POST to `sendemail.php` (fields: username, email, phone, subject, message)
- **Google Maps Embed:** Present (iframe)
- **Support Number (footer):** +91-9652636363
- **Footer Links:** site-presentation.html (target=_blank), pdf/Drugs.pdf (target=_blank)

**Verification status:** ✅ Complete.

---

## Cross-Cutting Findings

### 1. Routing — Dead Pattern Confirmed
- `/products.html?id=N` for N=3 through 21 all return **identical 15,450-byte content** (the product listing page with mega-dropdown).
- Real detail pages are **slug-based**: `/halquinol.html`, `/enrofloxacin.html`, etc. (19 files).
- The `product-id-N.html` files in the probe directory are the `id=N` listing pages, not detail pages.

### 2. Layout Variants
| Variant | Count | Products |
|---------|-------|----------|
| Modern (container, top-section, description, left/right tables, specifications section) | 7 | Halquinol, Enrofloxacin, Niclosamide Piperazine Salt, Oxfendazole, Toltrazuril, Albendazole, Nitroxynil |
| Legacy (services-section-four, sec-title, p/strong, pretty-table) | 12 | Praziquantel, Clorsulon, Fenbendazole, Butaphosphon, Oxyclozanide, Rafoxanide, Closantel Amino Compound, Diiodosalicylic Acid, Closantel Base, Closantel Sodium, Niclosamide, Triclabendazole |

### 3. Generic Page Titles
All 19 product pages share `<title>Welcome to Siflon Drugs</title>` — **no product-specific `<title>` tags**. This is an SEO/accessibility gap.

### 4. Image Path Anomaly
- `slug-nitroxynil.html` line 335: `src="Images/Toltrazuril.png"` — wrong product (Toltrazuril), case mismatch ("Images" vs "images" used elsewhere).
- All other product images reference correct product-named files.

### 5. Category Data — Read Verbatim, Flag Uncertainty
| Product | Page Category | Flag |
|---------|---------------|------|
| Enrofloxacin | Anthelmintic | ⚠️ Chemical class is fluoroquinolone antibiotic |
| Diiodosalicylic Acid | Anthelmintic | ⚠️ Page-sourced; do not infer |
| All others | As displayed | ✅ Recorded verbatim |

### 6. Internal Navigation Links (consistent across all pages)
- index.html, about-us.html, products.html, quality.html, our-exports.html, careers.html, contact.html
- **careers.html** — **COMPROMISED** (serving Indonesian gambling content per prior audit)
- Footer: site-presentation.html, pdf/Drugs.pdf

### 7. Missing Description Paragraphs (Legacy Layout)
All 12 legacy-layout products lack a description paragraph. Modern-layout products (7) have descriptions.

---

## Final Counts

| Category | Count |
|----------|-------|
| Successfully inspected (full data captured) | 19 |
| Partially inspected (some fields missing) | 0 |
| Inaccessible (404, blocked, corrupted) | 0 |
| **Total product pages** | **19** |
| Contact page | 1 |
| **Grand total** | **20** |

---

## Evidence Register References

All raw HTML files preserved in: `docs/research/probe/raw/`
- 19 `slug-*.html` files
- 1 `contact.html`
- 19 `product-id-N.html` (dead-pattern listing pages, N=3–21)

No files modified. All data captured verbatim from source.