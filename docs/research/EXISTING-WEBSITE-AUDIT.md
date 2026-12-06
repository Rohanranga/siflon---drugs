# Siflon Drugs — Existing Website Audit

**Generated:** 2026-11-27  
**Scope:** Complete static audit of legacy siflondrugs.com (as captured in `docs/research/probe/raw/`)  
**Sources:** `website_evidence.txt` (prior), `EVIDENCE_REGISTER.md`, `LEGACY-PRODUCT-PAGE-INVESTIGATION.md`

---

## Site Overview

- **Platform:** Static HTML (no CMS detected)
- **CSS:** Bootstrap (css/bootstrap.css), custom style.css, responsive.css
- **JS:** jQuery, Bootstrap JS, owl.carousel, fancybox, wow.js, slick, validate, appear, jquery-ui, custom script.js
- **Analytics:** Google Analytics UA-130720582-1 (gtag.js)
- **Charset:** UTF-8
- **Meta:** X-UA-Compatible IE=edge, viewport width=device-width
- **Favicon:** images/favicon.png, images/logo-small.png

---

## Page Inventory (Discovered)

| Page | File | Status | Notes |
|------|------|--------|-------|
| Home | index.html | ✅ Captured | Hero, product categories, stats, exports map, testimonials |
| About Us | about-us.html | ✅ Captured | History, facilities, certifications, leadership (founder name missing in legacy) |
| Products Listing | products.html | ✅ Captured | Mega-dropdown with 19 slug links; also `/products.html?id=N` (dead pattern) |
| Quality | quality.html | ✅ Captured | Quality policy, no ISO/WHO-GMP details |
| Exports | our-exports.html | ✅ Captured | 32 countries listed, region assignments need correction |
| Careers | careers.html | ❌ **COMPROMISED** | Serving Indonesian gambling content — **do not migrate** |
| Contact | contact.html | ✅ Captured | Corporate/factory addresses, phones, emails, form → sendemail.php |
| Product Detail (19) | slug-*.html | ✅ All captured | See LEGACY-PRODUCT-PAGE-INVESTIGATION.md |
| Site Presentation | site-presentation.html | ⚠️ Referenced | Linked in footer (target=_blank) — not captured |
| Brochure | pdf/Drugs.pdf | ⚠️ Referenced | Linked in footer (target=_blank) — not captured |

---

## Routing Architecture

### Dead Pattern: `/products.html?id=N`
- **N = 3 through 21** (19 values, matching 19 products)
- **All return identical 15,450-byte content** — the products listing page with mega-dropdown
- **Server ignores `id` parameter** — no product-specific content served
- **Confirmed via:** `product-id-3.html` through `product-id-21.html` in probe raw (all identical)

### Real Detail Pages: Slug-Based
| Product ID | Slug URL | Layout |
|------------|----------|--------|
| 3 | /halquinol.html | Modern |
| 4 | /enrofloxacin.html | Modern |
| 5 | /niclosamide-piperazine-salt.html | Modern |
| 6 | /oxfendazole.html | Modern |
| 7 | /toltrazuril.html | Modern |
| 8 | /albendazole.html | Modern |
| 9 | /nitroxynil.html | Modern |
| 10 | /praziquantel.html | Legacy |
| 11 | /clorsulon.html | Legacy |
| 12 | /fenbendazole.html | Legacy |
| 13 | /butaphosphon.html | Legacy |
| 14 | /oxyclozanide.html | Legacy |
| 15 | /rafoxanide.html | Legacy |
| 16 | /closantel-amino-compound.html | Legacy |
| 17 | /diiodosalicylic-acid.html | Legacy |
| 18 | /closantel-base.html | Legacy |
| 19 | /closantel-sodium.html | Legacy |
| 20 | /niclosamide.html | Legacy |
| 21 | /triclabendazole.html | Legacy |

**Discovery source:** Mega-dropdown in `products.html` / `product-id-3.html` contains all 19 slug links.

---

## Layout Variants (Product Detail Pages)

### Modern (7 products)
- Container-based with `.top-section`
- `.description` div with product paragraph
- `.product-info` with `.left-table` and `.right-table`
- `.specifications` section with `.specifications-title` and table
- Chemical structure image in `.chemical-structure` div
- Products: Halquinol, Enrofloxacin, Niclosamide Piperazine Salt, Oxfendazole, Toltrazuril, Albendazole, Nitroxynil

### Legacy (12 products)
- `.services-section-four` with `.sec-title`
- `<h2>` product name, `<p><strong>` metadata fields
- Structural formula image in `<div align="center"><img>...</div>`
- `.pretty-table` for specifications
- No description paragraph
- Products: Praziquantel, Clorsulon, Fenbendazole, Butaphosphon, Oxyclozanide, Rafoxanide, Closantel Amino Compound, Diiodosalicylic Acid, Closantel Base, Closantel Sodium, Niclosamide, Triclabendazole

---

## Critical Findings

### 1. Careers Page Compromise (SECURITY)
- `careers.html` serves **Indonesian gambling content** (unrelated to Siflon)
- **Do not migrate any careers content**
- New careers section must be built from scratch with security hardening
- Legacy careers page should return 410 Gone or redirect to new /careers

### 2. Generic Page Titles
- All 19 product pages: `<title>Welcome to Siflon Drugs</title>`
- No product-specific `<title>` — SEO/accessibility gap

### 3. Image Path Bug
- `slug-nitroxynil.html` references `Images/Toltrazuril.png` (wrong product, case mismatch)
- Correct path should be `images/Nitroxynil.png` (inferred)

### 4. Category Data Uncertainty
| Product | Page Category | Flag |
|---------|---------------|------|
| Enrofloxacin | Anthelmintic | Chemical class = fluoroquinolone antibiotic |
| Diiodosalicylic Acid | Anthelmintic | Page-sourced only; do not infer |

### 5. Missing Description Paragraphs
- 12 legacy-layout products have **no description paragraph**
- 7 modern-layout products have descriptions

### 6. Molecular Formula Rendering Issues
Several legacy-layout products show garbled molecular formulas (likely character encoding / copy-paste artifacts):
- Oxyclozanide: `C13H6C15NO3` (should be `C₁₃H₆Cl₅NO₃`)
- Rafoxanide: `C19H11C12I2NO3` (should be `C₁₉H₁₁Cl₂I₂NO₃`)
- Closantel Amino Compound: `C15H12C12N2`
- Diiodosalicylic Acid: `C7H4I2O3` (appears correct)
- Closantel Base: `C22H14C12I2N2O2`
- Closantel Sodium: `C22H13C12I2N2NaO2`
- Niclosamide: `C13H8C12N2O4`
- Triclabendazole: `C14H9Cl3N2OS` (appears correct)

**Recorded verbatim from source; do not correct.**

---

## Navigation & Footer (Consistent Across All Pages)

### Main Navigation
- HOME → index.html
- ABOUT US → about-us.html
- PRODUCTS → products.html (dropdown with 19 slug links)
- QUALITY → quality.html
- EXPORTS → our-exports.html
- CAREERS → careers.html ⚠️ COMPROMISED
- CONTACT US → contact.html

### Footer Links (All Pages)
- Site Presentation → site-presentation.html (target=_blank)
- Download Brochure → pdf/Drugs.pdf (target=_blank)

### Support Box (All Pages)
- "For Sales Enquiry Call" + phone icon
- Number: **+91-9652636363**

---

## Analytics & Tracking
- Google Analytics: UA-130720582-1 (gtag.js)
- No JSON-LD structured data detected
- No Open Graph / Twitter Card meta tags detected
- No robots.txt / sitemap.xml discovered in audit

---

## Content Gaps for New Site (from Legacy)

| Area | Legacy Status | New Site Need |
|------|---------------|---------------|
| Product specifications | Partial (spec tables only, no TDS/MSDS/COA) | Full TDS/MSDS/COA per product (P1, P3) |
| Chemical structures | Images only (PNG) | SMILES/Molfile for interactive viewer (P2) |
| Regulatory status | Not present | Per-product DMF/CEP status (P4) |
| Category taxonomy | Inconsistent (2 layouts, uncertain labels) | Unified 5-category system (P7) |
| Manufacturing details | Text only, no photos | Facility photos, timeline dates (M1, M2) |
| Certifications | WHO mentioned, no ISO details | ISO certs, WHO-GMP cert details (Q1, Q2) |
| Leadership | Founder name missing | Complete leadership bios (I5) |
| Export countries | 32 listed, region errors | Corrected regions, confirm count (I3, I4) |
| Careers | Compromised | Fresh content, secure form (H1, H3) |
| Contact info | Partial (no corporate HQ address) | Complete corporate address, emails (C1, C2, C3) |

---

## Redirect Map Required (for Cutover)

| Legacy URL | New URL | Type |
|------------|---------|------|
| /products.html?id=3..21 | /products/[slug] | 301 |
| /halquinol.html | /products/halquinol | 301 |
| /enrofloxacin.html | /products/enrofloxacin | 301 |
| /niclosamide-piperazine-salt.html | /products/niclosamide-piperazine-salt | 301 |
| /oxfendazole.html | /products/oxfendazole | 301 |
| /toltrazuril.html | /products/toltrazuril | 301 |
| /albendazole.html | /products/albendazole | 301 |
| /nitroxynil.html | /products/nitroxynil | 301 |
| /praziquantel.html | /products/praziquantel | 301 |
| /clorsulon.html | /products/clorsulon | 301 |
| /fenbendazole.html | /products/fenbendazole | 301 |
| /butaphosphon.html | /products/butaphosphon | 301 |
| /oxyclozanide.html | /products/oxyclozanide | 301 |
| /rafoxanide.html | /products/rafoxanide | 301 |
| /closantel-amino-compound.html | /products/closantel-amino-compound | 301 |
| /diiodosalicylic-acid.html | /products/diiodosalicylic-acid | 301 |
| /closantel-base.html | /products/closantel-base | 301 |
| /closantel-sodium.html | /products/closantel-sodium | 301 |
| /niclosamide.html | /products/niclosamide | 301 |
| /triclabendazole.html | /products/triclabendazole | 301 |
| /.html pages | /clean-urls | 301 |
| /careers.html | /careers (410 or redirect) | 410/301 |

**Slug confirmation required from P7 (category confirmation) before finalizing.**

---

## Evidence Files (Preserved in `docs/research/probe/raw/`)

- `contact.html` — 12,551 bytes
- `product-id-3.html` through `product-id-21.html` — 15,450 bytes each (19 files, identical)
- `slug-halquinol.html` — 13,748 bytes
- `slug-enrofloxacin.html` — 13,854 bytes
- `slug-niclosamide-piperazine-salt.html` — 13,993 bytes
- `slug-oxfendazole.html` — 13,887 bytes
- `slug-toltrazuril.html` — 13,947 bytes
- `slug-albendazole.html` — 13,571 bytes
- `slug-nitroxynil.html` — 13,462 bytes
- `slug-praziquantel.html` — 11,289 bytes
- `slug-clorsulon.html` — 11,353 bytes
- `slug-fenbendazole.html` — 11,278 bytes
- `slug-butaphosphon.html` — 11,222 bytes
- `slug-oxyclozanide.html` — 11,761 bytes
- `slug-rafoxanide.html` — 11,659 bytes
- `slug-closantel-amino-compound.html` — 11,334 bytes
- `slug-diiodosalicylic-acid.html` — 11,437 bytes
- `slug-closantel-base.html` — 11,664 bytes
- `slug-closantel-sodium.html` — 11,646 bytes
- `slug-niclosamide.html` — 11,678 bytes
- `slug-triclabendazole.html` — 11,516 bytes

**Total: 40 files, ~480 KB** — all preserved unmodified.