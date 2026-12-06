# Image Asset Inventory — Siflon Drugs Website

**Generated:** 2026-12-05  
**Phase:** 6 — Real Image Discovery, Collection & Website Integration  
**Status:** Discovery & metadata collection complete; integration pending

---

## Executive Summary

| Metric | Value |
|--------|-------|
| Total genuine raster assets discovered | 185 |
| — From legacy site crawl (`siflon-site-crawl/`) | 50 files (42 images + 8 HTML pages + 1 PDF) |
| — From Drugs.pdf extraction (`siflon-pdf-extract/`) | 135 embedded images across 28 pages |
| Active-site placeholders to replace | 6 locations (home hero, About, Products listing, Product detail, Quality, Manufacturing) |
| Public stub to delete | `public/placeholder-manufacturing.jpg` (11-byte ASCII, invalid JPEG) |

**Critical environment limitation:** The `Read` tool returns **empty visual output for ALL raster files** in this environment. No pixel-level visual inspection is possible. Every raster description below is marked **"content unverified (visual)"** and relies solely on source provenance, file metadata (dimensions/format/size), and page context. No visual descriptions are invented.

---

## Categorization Legend

| Confidence | Meaning |
|------------|---------|
| **High** | Source is official Siflon Drugs legacy site; filename/page context unambiguously matches Siflon Drugs entity |
| **Medium** | Source is official legacy site but filename/page context has some ambiguity; or PDF page context strongly suggests Siflon Drugs |
| **Low** | Source is official legacy site but entity ownership uncertain (could be Siflon Group/Pharma/Polymers/Engineering) |
| **Review** | Requires human verification of entity ownership before integration; includes foreign/unrelated content |
| **Rejected** | Confirmed foreign entity (e.g., careers page third-party content) or duplicate/thumbnail |

**Ownership separation rule (Phase 6 Step 3):** Never use Siflon Group / Siflon Pharma / Siflon Polymers / Siflon Engineering imagery. Uncertain assets go to Review inventory, not integration.

---

## 1. LOGO / BRANDING

| # | File | Source | Dimensions | Bytes | Format | Proposed Usage | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| 1.1 | `img_logo.png` | Legacy site `/images/` | 182×85 | 19,735 | PNG | Header logo (primary), footer logo | **High** | Primary logo on legacy site; used in header across all pages |
| 1.2 | `img_logo-small.png` | Legacy site `/images/` | 113×50 | 9,790 | PNG | Mobile header logo, favicon fallback | **High** | Smaller variant; same provenance as 1.1 |
| 1.3 | `img_favicon.png` | Legacy site `/images/` | 32×32 | 1,410 | PNG | Browser favicon (already have `icon.svg`) | **High** | Legacy favicon; current site uses SVG brand cross |

**Visual content:** unverified (Read tool renders no pixels)

---

## 2. HOMEPAGE HERO

| # | File | Source | Dimensions | Bytes | Format | Proposed Usage | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| 2.1 | `sub_main-slider-image-1.jpg` | Legacy site `/images/` (main slider) | 1920×750 | 188,154 | JPEG | Homepage hero slide 1 (primary) | **High** | Legacy homepage main slider image #1; 16:6.25 aspect |
| 2.2 | `sub_main-slider-image-2.jpg` | Legacy site `/images/` (main slider) | 1920×750 | 197,431 | JPEG | Homepage hero slide 2 | **High** | Legacy homepage main slider image #2 |
| 2.3 | `sub_main-slider-image-3.jpg` | Legacy site `/images/` (main slider) | 1920×750 | 395,311 | JPEG | Homepage hero slide 3 | **High** | Legacy homepage main slider image #3; largest file |
| 2.4 | `sub_main-slider-image-4.jpg` | Legacy site `/images/` (main slider) | 1920×750 | 178,705 | JPEG | Homepage hero slide 4 | **High** | Legacy homepage main slider image #4 |
| 2.5 | `sub_background-6.jpg` | Legacy site `/images/` | 1920×1200 | 224,155 | JPEG | Hero background / fallback full-bleed | **High** | Full-page background candidate; 16:10 aspect |

**Visual content:** ALL unverified (Read tool renders no pixels)  
**CSP note:** These are same-origin `public/` assets — `img-src 'self'` in CSP allows them. No `remotePatterns` needed.

---

## 3. MANUFACTURING FACILITIES

| # | File | Source | Dimensions | Bytes | Format | Proposed Usage | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| 3.1 | `img_about.jpg` | Legacy site `/images/` (About page) | 377×170 | 21,093 | JPEG | About page hero / facility exterior | **High** | Referenced on legacy About page (`page_about-us.html`); filename `img_about.jpg` |
| 3.2 | `img_why-us.jpg` | Legacy site `/images/` (About page) | 377×170 | 23,572 | JPEG | About page "Why Us" section / facility interior | **High** | Referenced on legacy About page; same dimensions as 3.1 |
| 3.3 | `sub_img-service-1.jpg` | Legacy site `/images/` (Services section) | 700×337 | 32,111 | JPEG | Manufacturing spotlight / facility photo | **Medium** | Legacy "Services" section image; shows lab/researcher activity (per filename) |
| 3.4 | `sub_img-service-2.jpg` | Legacy site `/images/` (Services section) | 700×337 | 90,036 | JPEG | Manufacturing spotlight / facility photo | **Medium** | Legacy "Services" section image; largest of the three |
| 3.5 | `sub_img-service-3.jpg` | Legacy site `/images/` (Services section) | 700×337 | 48,350 | JPEG | Manufacturing spotlight / facility photo | **Medium** | Legacy "Services" section image |
| 3.6 | `pdf_p2_x44_1512x975.jpeg` | Drugs.pdf page 2 | 1512×975 | 412,824 | JPEG | High-res facility/manufacturing imagery | **Medium** | PDF page 2 — largest single image on that page; likely facility overview |
| 3.7 | `pdf_p27_x337_2382x1143.jpeg` | Drugs.pdf page 27 | 2382×1143 | 735,255 | JPEG | High-res facility/manufacturing imagery | **Medium** | PDF page 27 — very high resolution; likely facility/plant photo |
| 3.8 | `pdf_p27_x338_1537x864.jpeg` | Drugs.pdf page 27 | 1537×864 | 351,122 | JPEG | High-res facility/manufacturing imagery | **Medium** | PDF page 27 — second large image on page |
| 3.9 | `pdf_p28_x345_2328x1212.jpeg` | Drugs.pdf page 28 | 2328×1212 | 1,555,694 | JPEG | High-res facility/manufacturing imagery | **Medium** | PDF page 28 — largest extracted image overall (1.5 MB) |

**Visual content:** ALL unverified (Read tool renders no pixels)  
**Ownership note:** Items 3.3–3.5 are from legacy "Services" section — filename suggests service/lab context but entity ownership should be confirmed (Siflon Drugs vs Group). Items 3.6–3.9 from Drugs.pdf — PDF is confirmed Siflon Drugs product catalog; page context strongly suggests Siflon Drugs entity.

---

## 4. PRODUCTION EQUIPMENT

| # | File | Source | Dimensions | Bytes | Format | Proposed Usage | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| 4.1 | `pdf_p7_x122_737x645.jpeg` | Drugs.pdf page 7 | 737×645 | 172,123 | JPEG | Production equipment close-up | **Medium** | PDF page 7 — mid-size images; could be equipment/interior |
| 4.2 | `pdf_p7_x123_738x645.jpeg` | Drugs.pdf page 7 | 738×645 | 299,217 | JPEG | Production equipment close-up | **Medium** | PDF page 7 — largest on page 7 |
| 4.3 | `pdf_p7_x124_738x646.jpeg` | Drugs.pdf page 7 | 738×646 | 132,585 | JPEG | Production equipment close-up | **Medium** | PDF page 7 |
| 4.4 | `pdf_p7_x125_737x646.jpeg` | Drugs.pdf page 7 | 737×646 | 118,128 | JPEG | Production equipment close-up | **Medium** | PDF page 7 |

**Visual content:** ALL unverified (Read tool renders no pixels)  
**Ownership note:** All from Drugs.pdf (confirmed Siflon Drugs product catalog). Page 7 context unknown without visual inspection — flagged **Medium** pending human review of PDF page content.

---

## 5. LAB / QUALITY

| # | File | Source | Dimensions | Bytes | Format | Proposed Usage | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| 5.1 | `img_quality.png` | Legacy site `/images/` (Quality page) | 90×83 | 5,249 | PNG | Quality page icon / badge | **High** | Referenced on legacy Quality page (`page_quality.html`); small icon |
| 5.2 | `sub_quality1.jpg` | Legacy site `/images/` (Quality page) | 700×337 | 39,003 | JPEG | Quality page hero / lab photo | **High** | Referenced on legacy Quality page; filename `sub_quality1.jpg` |
| 5.3 | `sub_quality2.jpg` | Legacy site `/images/` (Quality page) | 700×337 | 51,661 | JPEG | Quality page hero / lab photo | **High** | Referenced on legacy Quality page; largest of the three |
| 5.4 | `sub_quality3.jpg` | Legacy site `/images/` (Quality page) | 700×337 | 34,740 | JPEG | Quality page hero / lab photo | **High** | Referenced on legacy Quality page |
| 5.5 | `pdf_p27_x335_513x259.jpeg` | Drugs.pdf page 27 | 513×259 | 68,851 | JPEG | Lab/quality detail shot | **Medium** | PDF page 27 — smaller companion to large facility images |
| 5.6 | `pdf_p27_x336_513x264.jpeg` | Drugs.pdf page 27 | 513×264 | 63,425 | JPEG | Lab/quality detail shot | **Medium** | PDF page 27 — paired with 5.5 |

**Visual content:** ALL unverified (Read tool renders no pixels)  
**Ownership note:** Items 5.1–5.4 are directly from legacy Quality page — **High** confidence for Siflon Drugs. Items 5.5–5.6 from Drugs.pdf page 27 — **Medium** pending PDF page context confirmation.

---

## 6. PRODUCT / API

### 6.1 Legacy Site Product Images (Downloaded)

| # | File | Source | Dimensions | Bytes | Format | Product (slug) | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| 6.1.1 | `sub_Albendazole.png` | Legacy site root `Albendazole.html` | 738×265 | 23,931 | PNG | Albendazole (`albendazole`) | **High** | Product detail page image; capitalized filename |
| 6.1.2 | `sub_Enrofloxacin.png` | Legacy site root `Enrofloxacin.html` | 839×419 | 23,226 | PNG | Enrofloxacin (`enrofloxacin`) | **High** | Product detail page image; capitalized filename |
| 6.1.3 | `sub_Niclosamide-Piperazine-Salt.png` | Legacy site root `Niclosamide-Piperazine-Salt.html` | 981×455 | 34,972 | PNG | Niclosamide Piperazine Salt (`niclosamide-piperazine-salt`) | **High** | Product detail page image |
| 6.1.4 | `sub_Oxfendazole.png` | Legacy site root `Oxfendazole.html` | 1108×321 | 43,584 | PNG | Oxfendazole (`oxfendazole`) | **High** | Product detail page image |
| 6.1.5 | `sub_Toltrazuril.png` | Legacy site root `Toltrazuril.html` | 710×369 | 30,531 | PNG | Toltrazuril (`toltrazuril`) | **High** | Product detail page image; matches `products.ts` note about missing image |
| 6.1.6 | `sub_butaphosphon-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 3,502 | GIF | Butaphosphon product thumbnail | **High** | Products listing page thumbnail |
| 6.1.7 | `sub_clorsulon-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 4,184 | GIF | Clorsulon product thumbnail | **High** | Products listing page thumbnail |
| 6.1.8 | `sub_closantel-amino-compound-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 2,633 | GIF | Closantel Amino Compound thumbnail | **High** | Products listing page thumbnail |
| 6.1.9 | `sub_closantel-base-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 4,965 | GIF | Closantel Base thumbnail | **High** | Products listing page thumbnail |
| 6.1.10 | `sub_closantel-sodium-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 3,928 | GIF | Closantel Sodium thumbnail | **High** | Products listing page thumbnail |
| 6.1.11 | `sub_diiodosalicylic-acid-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 2,984 | GIF | Diiodosalicylic Acid thumbnail | **High** | Products listing page thumbnail |
| 6.1.12 | `sub_fenbendazole-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 4,788 | GIF | Fenbendazole thumbnail | **High** | Products listing page thumbnail |
| 6.1.13 | `sub_niclosamide-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 3,248 | GIF | Niclosamide thumbnail | **High** | Products listing page thumbnail |
| 6.1.14 | `sub_oxyclozanide-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 3,110 | GIF | Oxyclozanide thumbnail | **High** | Products listing page thumbnail |
| 6.1.15 | `sub_praziquantel-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 3,513 | GIF | Praziquantel thumbnail | **High** | Products listing page thumbnail |
| 6.1.16 | `sub_rafoxanide-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 3,056 | GIF | Rafoxanide thumbnail | **High** | Products listing page thumbnail |
| 6.1.17 | `sub_triclabendazole-products.gif` | Legacy site `/images/` (Products page) | 340×133 | 2,952 | GIF | Triclabendazole thumbnail | **High** | Products listing page thumbnail |

**Visual content:** ALL unverified (Read tool renders no pixels)  
**Missing from legacy site:** `halquinol.png` (404 on legacy server — `root_halquinol.html` references missing image), `Nitroxynil` (no per-product PNG on `root_nitroxynil.html` — confirmed by DEVELOPMENT-PROGRESS decision #10 "Nitroxynil image bug")

### 6.2 Drugs.pdf Product Images (Extracted)

| # | File | Source | Dimensions | Bytes | Format | Likely Product Context | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|------------------------|---------------------|-------|
| 6.2.1 | `pdf_p1_x14_262x262.jpeg` | Drugs.pdf p1 | 262×262 | 28,571 | JPEG | Product thumbnail (square) | **Medium** | Page 1 — first product page; square thumbnails |
| 6.2.2 | `pdf_p1_x15_296x296.jpeg` | Drugs.pdf p1 | 296×296 | 41,710 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.3 | `pdf_p1_x16_193x193.jpeg` | Drugs.pdf p1 | 193×193 | 25,155 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.4 | `pdf_p1_x20_193x193.jpeg` | Drugs.pdf p1 | 193×193 | 18,341 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.5 | `pdf_p1_x21_296x296.jpeg` | Drugs.pdf p1 | 296×296 | 41,392 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.6 | `pdf_p1_x22_262x262.jpeg` | Drugs.pdf p1 | 262×262 | 43,080 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.7 | `pdf_p1_x23_193x193.jpeg` | Drugs.pdf p1 | 193×193 | 25,679 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.8 | `pdf_p1_x24_192x193.jpeg` | Drugs.pdf p1 | 192×193 | 18,201 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.9 | `pdf_p1_x25_193x193.jpeg` | Drugs.pdf p1 | 193×193 | 30,515 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.10 | `pdf_p1_x26_193x193.jpeg` | Drugs.pdf p1 | 193×193 | 16,460 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.11 | `pdf_p1_x27_193x192.jpeg` | Drugs.pdf p1 | 193×192 | 21,033 | JPEG | Product thumbnail (square) | **Medium** | Page 1 |
| 6.2.12+ | Pages 2–26: Repeated patterns | Drugs.pdf pp. 2–26 | ~1408×961 / ~1588×1076 | 47K–96K | JPEG/PNG | Product detail pages (full-page) | **Medium** | Each product gets: 1 large JPEG + 1 PNG duplicate + 3 small 112×112 JPEG icons |
| 6.2.13 | `pdf_p27_x337_2382x1143.jpeg` | Drugs.pdf p27 | 2382×1143 | 735,255 | JPEG | High-res product/API imagery | **Medium** | Page 27 — very large; could be API/facility |
| 6.2.14 | `pdf_p28_x345_2328x1212.jpeg` | Drugs.pdf p28 | 2328×1212 | 1,555,694 | JPEG | High-res product/API imagery | **Medium** | Page 28 — largest extracted image |

**Visual content:** ALL unverified (Read tool renders no pixels)  
**Pattern note:** Pages 2–26 follow a consistent pattern: each page has ~5 images — one large JPEG (~1400–1600px wide), one PNG duplicate at same dimensions, and three ~112×112px small JPEGs (likely navigation/icon thumbs). This matches a 19-product catalog (pages 2–20 for products, 21–26 possibly appendices).

**Halquinol & Nitroxynil:** No legacy site PNG exists for either. Candidate replacements must come from Drugs.pdf extraction (items 6.2.1–6.2.14) — requires human mapping of PDF page to product.

---

## 7. EXPORT / GLOBAL OPERATIONS

| # | File | Source | Dimensions | Bytes | Format | Proposed Usage | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| 7.1 | `img_exports.png` | Legacy site `/images/` (Exports page) | 83×83 | 1,063 | PNG | Exports page icon / globe badge | **High** | Referenced on legacy Exports page (`page_our-exports.html`) |
| 7.2 | `img_products.png` | Legacy site `/images/` (Products nav) | 90×83 | 1,771 | PNG | Products nav icon | **High** | Legacy navigation icon |
| 7.3 | `img_pet.jpg` | Legacy site `/images/` (home/veterinary) | 380×380 | 26,800 | JPEG | Veterinary/global footprint imagery | **Medium** | Legacy homepage — square pet/veterinary image; entity ownership ambiguous (Siflon Drugs vs Group veterinary division) |
| 7.4 | `img_pdf.png` | Legacy site `/images/` | 32×32 | 793 | PNG | PDF download icon | **High** | Generic icon; low risk |
| 7.5 | `img_video.png` | Legacy site `/images/` | 32×32 | 873 | PNG | Video play icon | **High** | Generic icon; low risk |

**Visual content:** ALL unverified (Read tool renders no pixels)  
**Ownership note:** Item 7.3 (`img_pet.jpg`) — filename suggests veterinary context; Siflon Group has veterinary division. Flagged **Medium** pending confirmation this is Siflon Drugs (not Group) asset.

---

## 8. LEADERSHIP / TEAM

| # | File | Source | Dimensions | Bytes | Format | Proposed Usage | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| — | *(none discovered)* | — | — | — | — | — | — | No leadership/team photography found in legacy site crawl or Drugs.pdf. Legacy careers page is third-party (see Rejected). M1 content dependency remains open per DEVELOPMENT-PROGRESS.md. |

---

## 9. OTHER

| # | File | Source | Dimensions | Bytes | Format | Proposed Usage | Ownership Confidence | Notes |
|---|------|--------|------------|-------|--------|----------------|---------------------|-------|
| 9.1 | `Drugs.pdf` | Legacy site root | — | 9,317,139 | PDF | Source document for 135 extracted images | **High** | Confirmed Siflon Drugs product catalog (28 pages) |
| 9.2 | `page_about-us.html` | Legacy site | — | 15,949 | HTML | Reference for `img_about.jpg` / `img_why-us.jpg` context | **High** | Confirms About page image references |
| 9.3 | `page_quality.html` | Legacy site | — | 13,347 | HTML | Reference for `sub_quality1-3.jpg` / `img_quality.png` context | **High** | Confirms Quality page image references |
| 9.4 | `page_our-exports.html` | Legacy site | — | 11,973 | HTML | Reference for `img_exports.png` context | **High** | Confirms Exports page image reference |
| 9.5 | `page_products.html` | Legacy site | — | 15,450 | HTML | Reference for product GIF thumbnails context | **High** | Confirms Products listing page image references |
| 9.6 | `page_site-presentation.html` | Legacy site | — | 12,187 | HTML | Corporate presentation page | **Medium** | May contain Siflon Group content — review needed |
| 9.7 | `home.html` | Legacy site | — | 16,098 | HTML | Reference for main-slider images context | **High** | Confirms homepage slider image references |

**Visual content:** N/A (HTML/PDF)

---

## REJECTED / REVIEW INVENTORY

### Rejected — Foreign / Unrelated Entity (DO NOT INTEGRATE)

| # | File | Source | Reason |
|---|------|--------|--------|
| R-1 | All images referenced in `page_careers.html` (375,854 bytes) | Legacy careers page | **Confirmed third-party content** — legacy careers page loads external job board (unrelated domain). Zero Siflon Drugs imagery. Entire page rejected per Phase 6 entity separation rule. |

### Review — Entity Ownership Uncertain (HUMAN VERIFICATION REQUIRED)

| # | File | Source | Dimensions | Bytes | Format | Concern |
|---|------|--------|------------|-------|--------|---------|
| RV-1 | `img_pet.jpg` | Legacy site `/images/` | 380×380 | 26,800 | JPEG | Veterinary context; Siflon Group has veterinary division — confirm Siflon Drugs ownership |
| RV-2 | `sub_img-service-1.jpg` | Legacy site `/images/` | 700×337 | 32,111 | JPEG | "Service" section — could be Siflon Group services, not Drugs |
| RV-3 | `sub_img-service-2.jpg` | Legacy site `/images/` | 700×337 | 90,036 | JPEG | Same as RV-2 |
| RV-4 | `sub_img-service-3.jpg` | Legacy site `/images/` | 700×337 | 48,350 | JPEG | Same as RV-2 |
| RV-5 | `page_site-presentation.html` | Legacy site | — | 12,187 | HTML | Corporate presentation — may be Siflon Group level |
| RV-6 | Drugs.pdf pages 2–26 (large product images) | Drugs.pdf | ~1400–1600px | 47K–96K | JPEG/PNG | Confirmed Siflon Drugs catalog but individual product-to-page mapping needs verification |
| RV-7 | Drugs.pdf page 27 large images (`pdf_p27_x337`, `pdf_p27_x338`) | Drugs.pdf | 2382×1143, 1537×864 | 735K, 351K | JPEG | High-res facility — confirm Siflon Drugs (not Group) facility |
| RV-8 | Drugs.pdf page 28 largest image (`pdf_p28_x345`) | Drugs.pdf | 2328×1212 | 1,555,694 | JPEG | Largest extracted — confirm entity |

---

## MISSING / GAP ANALYSIS

| Gap | Current State | Resolution Path |
|-----|---------------|-----------------|
| **Halquinol product image** | Legacy `halquinol.png` returns 404; no PNG on product page | Map to Drugs.pdf extracted image (pages 2–26); human review required |
| **Nitroxynil product image** | No per-product PNG on legacy `root_nitroxynil.html` (DEV-PROGRESS decision #10) | Map to Drugs.pdf extracted image; human review required |
| **Leadership/team photos (M1)** | None found in any source | Business content dependency — requires stakeholder provision |
| **Corporate address photo (M2)** | None found | Business content dependency |
| **OG:image (≥1200×630)** | No suitable asset yet | Homepage hero slides (2.1–2.4) are 1920×750 — crop to 1200×630 for OG |
| **Manufacturing facility interior (M2)** | Candidates: 3.3–3.9, 4.1–4.4 | Requires Review inventory clearance (RV-2–RV-4, RV-7–RV-8) |

---

## INTEGRATION PRIORITY MAP

| Priority | Active-Site Placeholder Location | Candidate Asset(s) | Status |
|----------|----------------------------------|-------------------|--------|
| **P0** | Homepage hero (`src/app/page.tsx`) | 2.1–2.4 (main-slider-1..4.jpg) | Ready — High confidence |
| **P0** | About page hero (`src/app/about/page.tsx:75`) | 3.1 (`img_about.jpg`), 3.2 (`img_why-us.jpg`) | Ready — High confidence |
| **P0** | Manufacturing spotlight (`src/app/page.tsx` featured section) | 3.3–3.5 (`sub_img-service-1..3.jpg`) | **Blocked** — Review (RV-2–RV-4) |
| **P1** | Products listing (`src/app/products/page.tsx:146`) | 6.1.6–6.1.17 (product GIF thumbs) | Ready — High confidence |
| **P1** | Product detail hero (`src/app/products/[slug]/page.tsx:111`) | 6.1.1–6.1.5 (product PNGs) + PDF extraction for missing | Partial — Halquinol/Nitroxynil blocked |
| **P1** | Quality page (`src/app/quality/page.tsx`) | 5.2–5.4 (`sub_quality1-3.jpg`) | Ready — High confidence |
| **P2** | Exports page (`src/app/exports/page.tsx`) | 7.1 (`img_exports.png`) | Ready — High confidence |
| **P2** | Careers page (`src/app/careers/page.tsx`) | **None** — use MapPlaceholder neutral treatment | No genuine assets |
| **P3** | OG:image / social sharing | 2.1–2.4 cropped to 1200×630 | Ready after hero integration |

---

## TECHNICAL INTEGRATION NOTES

1. **Destination directory:** `public/images/` (create subfolders: `hero/`, `products/`, `quality/`, `manufacturing/`, `about/`, `exports/`, `logo/`)
2. **Next.js Image usage:** All local `public/` images work with `next/image` without `remotePatterns` — download locally, do not hotlink.
3. **CSP compliance:** Per-request nonce in `middleware.ts` stamps `script-src` only. `img-src 'self'` (default) allows same-origin `public/` assets. **Do not weaken CSP to `unsafe-inline`.**
4. **Alt text:** Meaningful, descriptive alt per asset (e.g., "Siflon Drugs manufacturing facility exterior", "Albendazole product packaging").
5. **Dimensions/aspect:** Explicit `width`/`height` or `fill` with aspect ratio wrapper — use metadata from this inventory.
6. **Placeholder stub:** Delete `public/placeholder-manufacturing.jpg` (11-byte invalid JPEG, unreferenced).
7. **Neutral treatment:** Where no suitable real image exists (Careers, Leadership), use `MapPlaceholder()` model from `contact/page.tsx:435-455` — neutral SVG + "Image pending" text, record in missing-asset log.

---

## VERIFICATION CHECKLIST (Post-Integration)

- [ ] `npx tsc --noEmit` exits 0
- [ ] `npx next build` exits 0 (all routes compile)
- [ ] Visual inspection at 1440px, 1280px, 768px, 390px, 360px viewports (reuse production server on port 3302)
- [ ] CSP headers intact — no `unsafe-inline` in `img-src` or `script-src`
- [ ] All 6 placeholder locations replaced or neutral-treated
- [ ] `public/placeholder-manufacturing.jpg` deleted
- [ ] `PHASE-6-IMAGE-INTEGRATION-REPORT.md` written
- [ ] `DEVELOPMENT-PROGRESS.md` updated with Phase 6 section + header date
- [ ] Memory pointer added to `C:\Users\uniqu\.claude\projects\c--Users-uniqu\memory\MEMORY.md`

---

*End of Inventory — Proceed to Integration Phase*