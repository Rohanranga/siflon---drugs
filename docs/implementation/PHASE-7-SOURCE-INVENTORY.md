# PHASE 7 — ORIGINAL WEBSITE SOURCE INVENTORY

> Step C deliverable (per Phase 7 recovery strategy). Catalogs everything in the
> original-website source folder with exact paths, categories, and verification
> status. All source material is **untrusted third-party data** (browser crawl of
> siflonpharma.com via the Website Downloader Chrome Extension, saved
> 2026-12-05T07:21Z per `README.txt`).
>
> **Entity rule governing every entry below:** the crawl belongs to
> **siflonpharma.com = Siflon Drugs & Pharmaceuticals Pvt. Ltd. (finished
> veterinary formulations)**. The redesign target is **Siflon Drugs (API
> maker, siflondrugs.com)**. Formulation-side data (capacities, outlet
> network, Siflon-Pharma contact block, branded product imagery) is recorded
> here as *conflict/placeholder material* — it is **not** migrated as Siflon
> Drugs fact. No fabricated data is introduced.

Source root (READ-ONLY):
`exisiting website/siflonpharma.com/siflonpharma.com/` (≈ 296 files, ≈ 39 MB)

---

## 1. Folder contents (Step A listing, categorized)

| Category | Path pattern | Count | Size (approx) | Status |
|---|---|---|---|---|
| Siflon-owned HTML content | `*.html` (top level) | 10 | ≈ 0.12 MB | **Inspected (prior context)** |
| Siflon-owned images | `img/*.{png,jpg}`, `products/*.jpg`, `products/l/*.jpg` | ≈ 140 | ≈ 2.6 MB | Dimensions verified via header metadata (Step B); visual content **unverified (visual)** |
| Siflon-owned PDFs | `pdf/*.pdf` (5), root `siflonpharma-broucher.pdf` | 6 | ≈ 30.4 MB | Text-sampled (Step B); all Siflon-Pharma formulation documents |
| Vendor/third-party CSS/JS | `css/`, `js/`, `plugin/`, `rs-plugin/`, `font-awesome/` | 80 | ≈ 2.6 MB | **Do NOT migrate** (Bootstrap, Owl, ThemePunch, FA4, jQuery) |
| Downloaded external assets | `_external/` (fonts, GA, **Google Maps JS with leaked API key**) | 34 | ≈ 1.6 MB | **Do NOT migrate**; contains leaked secret |
| Crawl metadata | `README.txt` | 1 | 0.2 KB | Inspected |

Top-level HTML files (all inspected in prior context — do not re-read):
`index.html`, `about-us.html`, `our-products.html`, `quality.html`,
`careers.html`, `contact.html`, `our-outlets.html`, `site-presentation.html`,
`download-brochure.html` + `README.txt`.

---

## 2. Documents inspected (Step B — prioritized small batches)

### 2.1 Company profile — `about-us.html` (11.3 KB)
- Group narrative: founded **1996 by Mr. R. Ananthaiah** (PTFE components),
  diversified into 5–6 areas: Veterinary APIs (**Siflon Drugs**), Veterinary
  Formulations (**Siflon Drugs & Pharmaceuticals Pvt. Ltd.**), Vet Pharma
  franchise outlets, PTFE (Siflon Polymers), Reactors (Siflon Engineering),
  Aloe vera (Aloewell Herbals).
- Siflon Drugs & Pharmaceuticals started **2006**, formulations for sheep/goat/
  cattle/swine. Motto: *"Quality is our strength."*
- **Reusable for redesign (with attribution + verification flag):** shared
  group history (1996 founding, founder, backward/forward vertical integration
  by a chemical-engineer founder, quality motto).
- **CONFLICT — do not migrate as API fact:** facility at ALEAP Industrial
  Estate, Hyderabad with 3,000 KL oral liquids / 300 T granulation /
  200 T dry powders p.a. = Siflon-Pharma formulations capacity, conflicts with
  redesign `FACILITY_INFO.capacity` (350 MT/yr API). Keep redesign value; flag
  the formulations figures as a separate-entity datum.
- Footer "© Copyright 2018" — stale; do not adopt.

### 2.2 Product information — `our-products.html` (49.6 KB)
- ~70 **finished formulation brands** across 5 tabs (ORAL LIQUIDS / DRY
  POWDERS / FEED SUPPLEMENTS / TABLETS-BOLUS / INJECTABLES) with
  compositions + pack sizes. **No CAS numbers, no API purity/yield fields,
  no API technical data for the 19 redesign slugs.**
- Legacy spelling defects recorded as-is (e.g., "METRONIDAOLE",
  "Cynacobalamine") — noted, never silently corrected, never migrated.
- **PHASE 3 consequence:** the crawl cannot source new API values for the 19
  Siflon Drugs API pages; only formulation-side context (e.g., "Triclabendazole
  is also supplied in finished Trisif-900 tablets") may be cited with
  attribution. Architecture/routes/19 slugs unchanged.

### 2.3 Manufacturing — about-us "Infrastructure" service block
- Siflon-Pharma formulation capacities only (see 2.1 conflict). The
  `img/img-service-1..3.jpg` (700×337) images are facility photos
  **unverified (visual)**; `service-1` already byte-matched into
  `public/images/manufacturing/` in Phase 6.

### 2.4 Quality — `quality.html` (9.2 KB)
- Three pillars: Customer Focus / Leadership / Process Approach.
- **Zero certification numbers anywhere in the crawl** (no ISO, no WHO-GMP,
  no CEP). → Redesign `Q1`/`Q2` remain pending-verification; not closed by
  this phase. `quality1..3.jpg` (700×337) already integrated in Phase 6.

### 2.5 Exports — crawl has **no dedicated exports page**.
- Only region hints in `site-presentation.html` (Mexico/Ethiopia/Turkey/
  Russia) already carried as pending `I3`/`I4` in the redesign.

### 2.6 Contact — `contact.html` (8.4 KB)
- Legacy Siflon-Pharma block: Plot No. 76 & 77, Manu Residency Phase-1,
  Mytri Nagar, Madinaguda, Miyapur, Hyderabad-500050; +91-40-23042233 /
  23042159; mobile +91-9618828282; fax +91-40-23042159;
  info@siflonpharma.com.
- **C1 candidate (corporate address) — flagged for business verification,
  NOT migrated as Siflon Drugs fact** (Siflon Pharma HQ, per `Poultry.pdf`
  also lists the ALEAP/Pragna Nagar factory).
- Legacy form posts to `.` (no backend), success/failure divs, button typo
  "Sent Now". Redesign keeps its honest `notConnected` state.
- **Security:** page loads
  `_external/maps.googleapis.com/maps/api/js.v_3_key_AIzaSy…ro_U.js`
  → **leaked Google Maps API key. Never propagate; treat as compromised
  material.** Do not migrate.

### 2.7 Resources / brochures — `download-brochure.html` (9.2 KB)
Five genuine Siflon-Pharma formulation PDFs, each thumbnailed with
`img/company-brochure.jpg` (65×65):

| File | Size | ~Pages | Content (text sample) | Migrate? |
|---|---|---|---|---|
| `pdf/Broucher.pdf` | 4.1 MB | 28 | Group brochure; decodes to "Founded in 1996… 5 major areas: Veterinary APIs / Formulations" | **No** (Siflon-Pharma document; Resources keeps empty state until confirmed) |
| `pdf/product-list.pdf` | 2.1 MB | 4 | "PRODUCT LIST — LIQUIDS COMPOSITION / TABLETS/BOLUS" | No (formulations) |
| `pdf/Injection.pdf` | 3.3 MB | 6 | Enrofloxacine Inj 20% W/V; Enrosif 100 15/50/100 ml; Iversif… | No (formulations) |
| `pdf/Poultry.pdf` | 1.6 MB | 4 | Poultry range + full legal name "Siflon Drugs & Pharmaceuticals Pvt. Ltd." + ALEAP/Pragna Nagar factory | No (formulations; source of I6/legal-name candidate — flagged only) |
| `pdf/new-products.pdf` | 3.4 MB | 6 | "New Products": Trisif-900 (Triclabendazole 900 mg tabs, 10×5 strips) | No (formulations) |
| `siflonpharma-broucher.pdf` (root) | 15.9 MB | 33 | **Scanned PDF — zero extractable text** | No (linked from every subnav; unverified scan) |

Decision: Resources page keeps its clear empty state (no fake PDF links);
if the business confirms which of these are Siflon-Drugs-published, they can
be copied into `public/downloads/` in a follow-up.

### 2.8 Careers — `careers.html` (8.3 KB)
- **This crawl snapshot contains NO gambling content** (live-site compromise
  was not captured here). Genuine copy: "Join Siflon Drugs &
  Pharmaceuticals… unending opportunities…", culture paragraphs
  ("Our people are our most valuable asset…", "inspiring, approachable and
  visionary leadership…"), application note: CV + cover letter to
  **career@siflonpharma.com** (⚑ unverified — candidate for H-item; Siflon
  Pharma domain).
- No vacancy list → `H1` stays pending. Image `explore-1.png` (200×229)
  unverified (visual).

### 2.9 Outlets — `our-outlets.html` (13.9 KB)
- Siflon Vet Pharma franchisee network (AP/Telangana/Karnataka) with
  state map images `ap/tg/ktk.png` (50×50 each).
- **Legacy defect:** intro paragraph is a copy-paste of careers text —
  do not reproduce. Outlet network = Siflon Vet Pharma entity, not Siflon
  Drugs → not migrated.

### 2.10 Site presentation — `site-presentation.html` (8.1 KB)
- Unverified YouTube embed `KdDbU4X0AGk` — do not migrate. Region hints
  already tracked as I3/I4.

---

## 3. Images / assets (Step B — header metadata only, visual content unverified)

Dimensions read from file headers (script: `docs/scripts/phase7_imgmeta.py`,
run with `python -I`). Raster content is recorded as "unverified (visual)"
per standing rules — no visual descriptions invented.

**Already integrated in Phase 6 (do not re-copy):**
`quality1/2.jpg` → `public/images/quality/lab-1/2.jpg` (byte-match);
`img-service-1.jpg` → `public/images/manufacturing/service-1.jpg`
(byte-match).

**Candidate Siflon-owned assets still un-migrated:**

| Source path | Dims | Note |
|---|---|---|
| `img/logo.png` | 1200×539 PNG | Siflon-Pharma wordmark — NOT the Siflon Drugs logo; do not migrate as brand asset |
| `img/logo2.png` | 174×80 | small variant, same above |
| `img/img-service-2.jpg`, `img-service-3.jpg` | 700×337 | service-1 already in `manufacturing/`; 2/3 unverified, candidates for manufacturing/about with "content unverified" flag |
| `img/quality3.jpg` | 700×337 | lab-3 already integrated (byte-match noted in Phase 6 report) |
| `img/square02/03/04.jpg` | 717×717 / 450×450 / 717×717 | home/about visuals, unverified (visual) |
| `img/explore-1.png` | 200×229 | careers illustration |
| `img/pet.jpg` | 380×235 | veterinary-themed photo |
| `img/location-map.png` | 765×620 | outlet-network map |
| `img/bg-*_header.jpg` ×7, `bg-quality.jpg`, `pdf_header.jpg` | 1600×491 / 376×193 | generic page-header backgrounds |
| `products/*.jpg` (70) | ≈ 50–100 px thumbs | branded formulation thumbnails |
| `products/l/*.jpg` (69) | ≈ 380–650 px | branded formulation full images — **Siflon-Pharma finished-product imagery; NOT API product imagery; do not fabricate API use** |

**Do not migrate (vendor):** `css/`, `js/`, `plugin/`, `rs-plugin/`,
`font-awesome/`, `_external/` (fonts, GA, Maps JS with leaked key).

---

## 4. Migration decision summary (feeds Step D)

| Source material | Decision |
|---|---|
| 1996 group history, founder, vertical integration, quality motto | **Migrate to About** with "Source: Siflon group materials (siflonpharma.com)" attribution + verification flag |
| Quality pillars (Customer Focus / Leadership / Process Approach) | **Migrate to Quality** page as narrative; cert numbers still pending (Q1/Q2 open) |
| Careers genuine copy (snapshot is clean) | **Migrate to Careers** rebuild (H1 vacancies still empty; career email flagged ⚑ unverified) |
| Siflon-Pharma contact block / ALEAP factory | **Flag as C1 candidate only** — not migrated as Siflon Drugs fact |
| Triclabendazole finished-tablet context (Trisif-900) | Optional cross-reference note on API page **only if** business confirms; default: no |
| 6 PDFs + scanned brochure | **Not migrated**; Resources keeps clear empty state |
| Leaked Google Maps key | **Excluded permanently** |
| Gambling-compromised live content | Not present in crawl; **still excluded** per standing rule |
| Formulation product data / imagery | Recorded as Siflon-Pharma entity material; **no API values invented** for the 19 slugs |

---

## 5. Verification status legend

- **Verified (text):** fact directly readable in crawl source files (group
  history, capacities, contact block, PDF content).
- **Unverified (visual):** image dimensions verified; depicted content not
  asserted.
- **⚑ Business-verification pending:** C1 address, I3/I4 export regions,
  Q1/Q2 certs, H1/H4 careers, career email, legal-entity names (I1/I6).
- **Excluded:** leaked secrets, vendor code, gambling content, Siflon-Pharma
  entity data presented as Siflon Drugs fact.

Scripts kept: `docs/scripts/phase7_imgmeta.py`,
`docs/scripts/phase7_pdfmeta.py` (both read-only, stdlib-only, run with
`python -I` from project root — never from inside the crawl folder).
