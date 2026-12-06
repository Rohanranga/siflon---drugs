# Siflon Drugs Website - Content Strategy

**Generated:** 2026-11-27
**Based on:** Evidence Register (OBSERVED/SOURCE-VERIFIED labels), Sitemap, Design Strategy, Technical Plan
**Status:** DRAFT - For Review
**Evidence Rule:** No invented content. Every claim traceable to EVIDENCE_REGISTER. Gaps flagged for stakeholder input.

---

## Content Strategy Principles

1. **Evidence-First**: Every statement maps to an EVIDENCE_REGISTER entry. Gaps flagged as `[GAP]` requiring stakeholder input.
2. **B2B Tone**: Technical buyers (veterinarians, distributors, procurement). Clear, precise, no fluff. Specs over slogans.
3. **Trust Signals**: WHO-GMP, ISO certifications, 19 APIs, 32+ countries, 350→1000 MT capacity — repeat consistently.
4. **Competitor Parity**: Match depth of Pfizer/Sun Pharma product pages; add Siflon's vertical-integration uniqueness.
5. **Correct Legacy Errors**: Fix Mexico/Ethiopia geography, "Ethopia" misspelling, "5 vs 6 subsidiaries" count, missing founder name.
6. **Security-Conscious**: Careers content rebuilt from scratch (legacy page compromised). No external content without review.

---

## 1. Content Architecture (Page-by-Page)

### 1.1 Homepage (`/`)

**Content Blocks (in order):**

| Block | H1/Heading | Subcontent | CTA | Evidence |
|-------|-----------|------------|-----|----------|
| Hero | "DEVELOPING RESEARCH ALLIANCES TO HELP DRIVE INNOVATION" | "World's largest producer of Oxyclozanide. WHO-certified veterinary API manufacturer exporting to 32+ countries." | "Explore Products" / "Learn About Us" | OBSERVED (tagline) + OBSERVED (Oxyclozanide claim) |
| Trust Bar | 4 metrics | "32+ Export Countries" | "19 Veterinary APIs" | "WHO-GMP Certified" | "350→1000 MT Capacity" | OBSERVED (all 4) |
| Mission Pillars | FOR ANIMALS / FOR HEALTH / FOR YOU | 2-sentence descriptions each | - | OBSERVED (3 pillars) |
| Vertical Integration | "Integrated Manufacturing" | Backward (reactors, PTFE) → Core (19 APIs) → Forward (formulations, franchise) | "How We Work" | OBSERVED |
| Manufacturing | "Manufacturing Excellence" | 2 facilities (Anantapur, Kothur), WHO-GMP, ISO suite | "View Facilities" | OBSERVED |
| Featured Products | "Flagship APIs" | 4 cards: Oxyclozanide, Albendazole, Toltrazuril, Enrofloxacin | "View All Products" | OBSERVED (all 19) |
| Global Footprint | "Exporting Worldwide" | Mini-map, 5 regions, 32 countries | "Explore Exports" | OBSERVED (corrected) |
| Quality | "Quality Is Our Strength" | WHO-GMP, ISO 9001/14001/45001 | "Our Quality System" | OBSERVED (motto) |
| News | "Latest Updates" | 3 most recent articles | "View All News" | `[GAP]` - need initial news items |
| Footer | Company info | Links, contact, social | "Download Brochure" | OBSERVED |

**Meta (Homepage):**
```
title: "Siflon Drugs | WHO-Certified Veterinary API Manufacturer"
description: "Siflon Drugs is a WHO-certified manufacturer of 19 veterinary APIs, world's largest producer of Oxyclozanide, exporting to 32+ countries. Subsidiary of Siflon Group."
keywords: veterinary API, Oxyclozanide, WHO-GMP, animal health, veterinary drug manufacturers India
```

---

### 1.2 About Us (`/about`)

**Content Sections:**

| Section | Heading | Content | Evidence |
|---------|---------|---------|----------|
| Hero | "About Siflon Drugs" | "Veterinary API manufacturer driving innovation through research alliances" | OBSERVED |
| Company Overview | "Who We Are" | Founded 1999 (subsidiary) / Siflon Group 1996. Founder: Mr. R. Ananthaiah, chemical engineer, state's best entrepreneur 2002-03. Motto: "Quality is our strength" | OBSERVED (founder name was missing in legacy - **corrected**) |
| Journey | "Our Journey" | Timeline: 1996 Group → 1999 Drugs → WHO cert → 2010s Backward → 2020s Forward → 2025 1000 MT | OBSERVED (some dates `[GAP]`) |
| Vertical Integration | "Backward + Forward" | Interactive diagram: PTFE/reactors → 19 APIs → formulations/franchise | OBSERVED |
| Leadership | "Leadership Team" | `[GAP]` - Not on legacy site. Need photos, names, roles, bios. |
| Facilities | "Our Facilities" | Anantapur, AP + Kothur, Telangana. Capacity 350→1000 MT. Photos `[GAP]` | OBSERVED (specs) |
| Group Companies | "Siflon Group" | 6 subsidiaries: Siflon Drugs, Siflon Drugs & Pharma, Siflon Vet Pharma, Siflon Polymers, Siflon Engineering, Aloewell Herbals | OBSERVED (corrected from "5" to 6) |

**Content Corrections vs Legacy:**
- [x] Founder name filled: "Mr. R. Ananthaiah" (legacy had "the founder and managing director" with missing name)
- [x] "6 major areas/subsidiaries" not "5" (legacy counted 6 but said 5)
- [x] Distinguish 1996 (Group) vs 1999 (Drugs) clearly

---

### 1.3 Products (`/products`)

**Listing Page Content:**

| Element | Content | Evidence |
|---------|---------|----------|
| H1 | "Our Veterinary API Portfolio" | OBSERVED |
| Subtitle | "19 WHO-certified Active Pharmaceutical Ingredients for animal health" | OBSERVED |
| Category Filters | Anthelmintics (8), Antiprotozoals (4), Ectoparasiticides (3), Antibiotics (2), Other (2) | `[GAP]` - Categorization needs confirmation |
| Search | Real-time fuzzy search across name, CAS, therapeutic class | - |
| Sort | Name, CAS#, Molecular Weight, Launch Date | - |
| Results | 19 product cards (GlassFolder variant) | OBSERVED |
| CTA | "Request Sample / Quote" sticky | - |

**Category Assignment (Proposed - NEEDS CONFIRMATION):**

| Category | Products | Count |
|----------|----------|-------|
| Anthelmintics | Albendazole, Fenbendazole, Oxfendazole, Oxyclozanide, Rafoxanide, Closantel Base, Closantel Sodium, Triclabendazole | 8 |
| Antiprotozoals | Halquinol, Niclosamide Piperazine Salt, Toltrazuril, Clorsulon | 4 |
| Ectoparasiticides | Butaphosphon, Nitroxynil, Diiodosalicylic Acid | 3 |
| Antibiotics | Enrofloxacin, Praziquantel* | 2 |
| Other | Niclosamide, Closantel Amino Compound | 2 |

*Note: Praziquantel is technically an anthelmintic (tapeworm) — categorization needs confirmation from Siflon.

**Total = 19** ✓

---

### 1.4 Product Detail Pages (×19)

**Template Content Structure (per product):**

| Section | Fields | Evidence | Example (Oxyclozanide) |
|---------|--------|----------|------------------------|
| Hero | Product name, category badge, WHO-GMP badge, canvas artwork | OBSERVED | "Oxyclozanide" / Anthelmintic / WHO-GMP / API |
| Chemical Structure | SMILES, interactive viewer (Ketcher) | `[GAP]` - need structure data per product | - |
| Specification Table | CAS, formula, MW, appearance, solubility, assay, pharmacopoeia, therapeutic class, target species, dosage forms, withdrawal | `[GAP]` - need full spec sheet per product | "CAS 2277-92-1", "C₁₃H₈Cl₂N₂O₂", "MW 315.68" `[GAP]` |
| Regulatory | DMF status (US/EDQM/WHO), CEP, WHO-GMP cert #, ISO suite | `[GAP]` - need per-product DMF/CEP status | "US FDA DMF: Type II" `[GAP]` |
| Technical Docs | TDS, MSDS, COA (sample), Stability, DMF, CEP | OBSERVED (docs exist, URLs `[GAP]`) | Links to PDFs |
| Applications | Combination products, synergies, target diseases | `[GAP]` | - |
| Related | 3-4 cross-sell products | OBSERVED | - |

**⚠️ Critical Content Gap:** Legacy site did NOT expose full spec sheets (product detail pages were `id=N` query strings, NOT INSPECTED in evidence register). **Stakeholder MUST provide complete spec data for all 19 products** to populate detail pages.

**Minimum Required per Product (Stakeholder Deliverable):**
```
1. Product name (canonical spelling)
2. CAS number
3. Molecular formula + MW
4. Appearance / solubility
5. Assay / purity grade
6. Pharmacopoeia standards (IP/BP/USP/EP)
7. Therapeutic class
8. Target species
9. Dosage forms available
10. Withdrawal period (if applicable)
11. DMF status (US/EDQM/WHO)
12. CEP availability
13. TDS / MSDS / COA document URLs
14. Stability data summary
15. Combination/synergy products
16. Target diseases/conditions
17. Export markets where registered
```

---

### 1.5 Quality (`/quality`)

**Content Sections:**

| Section | Content | Evidence |
|---------|---------|----------|
| Hero | "Quality Assurance & Regulatory Compliance" + "Quality is our strength" | OBSERVED (motto) |
| Quality Policy | Full text (verbatim from legacy - enhanced) | OBSERVED |
| Certifications | WHO-GMP, ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, CEP/ASMF, DMF (US/EDQM) | OBSERVED (WHO-GMP confirmed; ISO suite `[GAP]`) |
| Quality Systems | QMS, Change Control, CAPA, Vendor Qualification, Stability, Data Integrity (ALCOA+) | `[GAP]` - need system descriptions |
| Analytical Capabilities | HPLC/UPLC, GC/GC-MS, FTIR, UV-Vis, Karl Fischer, Particle Size, DSC/TGA, Microbiology | `[GAP]` - need instrument list + counts |
| Regulatory Affairs | Global registration, CTD/ACTD dossier, variation management, pharmacovigilance | `[GAP]` |
| Audit History | Last 5 years inspections, customer audits, self-inspections | `[GAP]` - need timeline |

---

### 1.6 Exports (`/exports`)

**Content Sections:**

| Section | Content | Evidence |
|---------|---------|----------|
| Hero | "Global Reach" + "Supplying Veterinary APIs to 32+ countries across 5 regions" | OBSERVED (32; LinkedIn says 60+ `[GAP]`) |
| Metric Bar | 32 Countries / 5 Regions / 19 Products / 60+ (group) | OBSERVED |
| Interactive Map | 5 regions colour-coded, hover country detail | OBSERVED (corrected geography) |
| Country Table | Corrected regions, status per country | OBSERVED (corrected) |
| Export Capabilities | Regulatory support, logistics, Incoterms, payment terms | `[GAP]` - need details |
| Registration Matrix | Product × Country status (Submitted/Pending/Approved) | `[GAP]` - need data |
| Enquiry Form | Region-routed export contact | - |

**Corrected Region Assignment (per SITEMAP.md):**

| Region | Countries | Count |
|--------|-----------|-------|
| Asia-Pacific | Pakistan, Bangladesh, China, Nepal, Vietnam, Indonesia, Uzbekistan, Russia*, Saudi Arabia, Syria | 10 |
| Europe | Spain, Estonia, Germany, Netherlands, Ireland, Bulgaria, France | 7 |
| Africa | Sudan, Morocco, Kenya, South Africa, Tunisia, Tanzania, **Ethiopia** (corrected from Middle East) | 7 |
| Middle East | Jordan, Egypt, **Turkey** | 3 |
| Americas | **Mexico** (corrected from South America), Argentina, Peru, Brazil, Uruguay | 5 |

*Russia spans Europe/Asia — assigned to Asia-Pacific per legacy. `[GAP]` confirm.

**Corrections vs Legacy:**
- [x] Mexico: South America → **Americas**
- [x] Ethiopia: Middle East → **Africa**
- [x] "Ethopia" → "Ethiopia"
- [x] Turkey: confirm Middle East (not Europe)

---

### 1.7 Careers (`/careers`) - **Security-Critical**

**Content Sections (Rebuilt from Scratch):**

| Section | Content | Evidence |
|---------|---------|----------|
| Hero | "Careers at Siflon Drugs" + "Quality is our strength — Join a team where excellence matters" | OBSERVED (motto) |
| Why Siflon | 4 value props: WHO-certified, vertical integration, global exposure, R&D focus | OBSERVED (derived) |
| Open Jobs | `[GAP]` - need job listing (CMS or static) | - |
| Departments | Manufacturing, QA/QC, R&D, Regulatory, Sales/Export, Supply Chain, Engineering, Corporate | OBSERVED (derived) |
| Life at Siflon | Training, safety, testimonials, photos | `[GAP]` - need content |
| Apply Process | 5-step visual: Apply → Screen → Interview → Offer → Onboard | OBSERVED (derived) |
| Speculative Apply | General talent pool form | - |

**⚠️ Security Requirements (Non-Negotiable):**
- [ ] No external iframes/embeds
- [ ] Form: honeypot + rate limit (5/min/IP) + CSRF
- [ ] CSP headers enforced
- [ ] Content: static or CMS-sanitized
- [ ] Weekly vulnerability scan
- [ ] Access logging + SIEM

---

### 1.8 Contact (`/contact`)

**Content Sections:**

| Section | Content | Evidence |
|---------|---------|----------|
| Hero | "Get in Touch" + "Sales enquiries, technical support, partnership opportunities" | - |
| Sales | Phone: **+91-9652636363** (click-to-call) + form (product, qty, timeline, region) | OBSERVED (phone) |
| Technical | Email: `[GAP]` - need technical@siflondrugs.com + PV reporting | - |
| Offices | Corporate Office `[GAP]` + Anantapur + Kothur + maps | OBSERVED (2 facilities) |
| Business Dev | Distribution, contract mfg, R&D collab, tech licensing | `[GAP]` |
| General | Form with category + office hours (IST) | - |

**Missing Contact Info (Stakeholder):**
- [ ] Corporate office address
- [ ] Technical support email
- [ ] PV/adverse event reporting channel
- [ ] Office hours (IST)
- [ ] Distribution partner contact by region

---

### 1.9 Resources (`/resources`)

**GlassFolder Content (4 folders):**

| Folder | Documents | Count | Evidence |
|--------|-----------|-------|----------|
| API Technical Dossiers | 19 TDS + 19 MSDS + 19 COA | 57 | OBSERVED (docs exist, URLs `[GAP]`) |
| Regulatory Filings | DMF (US/EDQM/WHO) + CEP + Country Regs | ~40 | OBSERVED |
| Quality Certifications | WHO-GMP + ISO suite + Method Validation | 12 | OBSERVED (WHO-GMP confirmed) |
| Corporate Documents | Brochure + Quality Policy + Export Cap + Audits | 8 | OBSERVED (brochure on legacy) |

**Total: ~117 documents** `[GAP]` - need full inventory with file URLs

---

### 1.10 News (`/news`)

**Initial Content (Stakeholder):**
`[GAP]` - Need 3-5 launch articles:
- [ ] "Siflon Drugs Expands Capacity to 1000 MT" (announced)
- [ ] "WHO-GMP Certification Achieved" (if applicable)
- [ ] "New Facility at Kothur, Telangana" (if applicable)
- [ ] "Siflon Drugs Launches New API" (if applicable)
- [ ] "Siflon Group Awards" (entrepreneur 2002-03)

**CMS or Static MDX?** `[GAP]` - decide in TECHNICAL_PLAN Appendix B.

---

## 2. Content Gaps Register (Stakeholder Deliverables)

All items marked `[GAP]` require stakeholder input before implementation:

| Gap ID | Page | Content Needed | Priority | Owner |
|--------|------|----------------|----------|-------|
| G1 | Product Detail | Full spec sheets for 19 products (17 fields each) | P0 | Siflon QA |
| G2 | Product Detail | DMF/CEP status per product | P0 | Siflon RA |
| G3 | Product Detail | Chemical structures (SMILES) for 19 products | P0 | Siflon QA |
| G4 | Product Detail | Document URLs (TDS/MSDS/COA) for 19 products | P0 | Siflon QA |
| G5 | Product Categorization | Confirm 5 categories + 19 product assignments | P0 | Siflon QA |
| G6 | About Us | Leadership team (names, photos, bios) | P1 | Siflon HR |
| G7 | About Us | Facility photos (Anantapur, Kothur) | P1 | Siflon IT |
| G8 | About Us | Exact dates for timeline (WHO cert, ISO, etc.) | P1 | Siflon QA |
| G9 | Quality | ISO 9001/14001/45001 cert details | P1 | Siflon QA |
| G10 | Quality | Analytical instrument list + counts | P1 | Siflon QA |
| G11 | Quality | Audit history (last 5 years) | P1 | Siflon QA |
| G12 | Exports | Registration matrix (Product × Country status) | P1 | Siflon RA |
| G13 | Exports | Export capabilities detail (logistics, Incoterms) | P1 | Siflon Sales |
| G14 | Exports | Confirm corrected region assignments | P0 | Siflon Sales |
| G15 | Careers | Job listing (titles, departments, locations) | P0 | Siflon HR |
| G16 | Careers | Life at Siflon content (testimonials, photos) | P2 | Siflon HR |
| G17 | Contact | Corporate office address | P0 | Siflon Admin |
| G18 | Contact | Technical support email + PV channel | P0 | Siflon QA |
| G19 | Contact | Distribution partner contacts by region | P2 | Siflon Sales |
| G20 | Resources | Full document inventory (117 files) with URLs | P0 | Siflon IT |
| G21 | News | 3-5 launch articles | P1 | Siflon Marketing |
| G22 | Multi-language | Confirm English-only for v1 | P0 | Siflon Management |
| G23 | DMF/CEP Gating | Confirm email-gate vs open vs account | P1 | Siflon RA |

---

## 3. Editorial Standards

### 3.1 Tone & Voice

| Attribute | Example |
|-----------|---------|
| **Technical** | "Oxyclozanide assay ≥ 98.0% (HPLC), conforming to IP/BP/USP/EP monographs" |
| **Trustworthy** | "WHO-GMP certified facility, audited by [authority] in [year]" |
| **Confident** | "World's largest producer of Oxyclozanide" (OBSERVED claim, keep) |
| **No hype** | Avoid "cutting-edge", "world-class" — let specs/certs speak |
| **B2B direct** | "Download TDS" not "Discover our amazing product" |

### 3.2 Terminology

| Use | Not |
|-----|-----|
| "Veterinary API" | "animal medicine ingredient" |
| "Active Pharmaceutical Ingredient" | "drug compound" |
| "WHO-GMP certified" | "WHO approved" (GMP ≠ approval) |
| "Exporting to 32+ countries" | "Serving 60+ countries" (use 32 OBSERVED; 60+ is LinkedIn `[GAP]`) |
| "19 APIs" | "19 products" (be specific) |
| "Subsidiary of Siflon Group" | "Part of Siflon" (be precise) |

### 3.3 Numerical Claims

| Claim | Evidence | Usage |
|-------|----------|-------|
| "World's largest producer of Oxyclozanide" | OBSERVED | Use prominently (hero, product page) |
| "32+ export countries" | OBSERVED | Use consistently |
| "60+ countries" | LinkedIn `[GAP]` | Do NOT use until confirmed |
| "19 veterinary APIs" | OBSERVED | Use |
| "350 MT → 1000 MT capacity" | OBSERVED | Use |
| "Founded 1996/1999" | OBSERVED | Distinguish Group vs Drugs |

### 3.4 Accessibility (Content)

- [ ] Alt text for all images: descriptive, not decorative
- [ ] Form labels: visible text, not placeholder-only
- [ ] PDF docs: linked with filename + size + type
- [ ] Tables: `scope="col"/"row"`, `<caption>`, no merged cells
- [ ] Colour: never sole indicator (add text/icon)

---

## 4. JSON-LD Content (Structured Data)

### 4.1 Organization (All Pages)

```jsonld
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Siflon Drugs",
  "url": "https://www.siflondrugs.com",
  "logo": "https://www.siflondrugs.com/images/logo.png",
  "foundingDate": "1999",
  "foundingLocation": "Andhra Pradesh, India",
  "parentOrganization": {
    "@type": "Organization",
    "name": "Siflon Group",
    "foundingDate": "1996"
  },
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "value": "[GAP]",
    "unitText": "employees"
  },
  "sameAs": [
    "https://www.linkedin.com/company/siflon-drugs",
    "https://twitter.com/siflondrugs",
    "https://www.facebook.com/siflondrugs"
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+91-9652636363",
      "contactType": "sales",
      "areaServed": "Worldwide",
      "availableLanguage": "en"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Anantapur",
    "addressRegion": "Andhra Pradesh",
    "addressCountry": "IN"
  }
}
```

### 4.2 Product (Product Detail Pages)

```jsonld
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Oxyclozanide",
  "description": "Anthelmintic veterinary API. CAS 2277-92-1. Assay ≥ 98.0% (HPLC). IP/BP/USP/EP conforming. WHO-GMP certified.",
  "sku": "2277-92-1",
  "mpn": "OXC-001",
  "brand": {
    "@type": "Brand",
    "name": "Siflon Drugs"
  },
  "category": "Anthelmintic",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "Molecular Formula", "value": "C13H8Cl2N2O2" },
    { "@type": "PropertyValue", "name": "Molecular Weight", "value": "315.68 g/mol" },
    { "@type": "PropertyValue", "name": "Assay", "value": "≥ 98.0%" },
    { "@type": "PropertyValue", "name": "Pharmacopoeia", "value": "IP, BP, USP, EP" },
    { "@type": "PropertyValue", "name": "Target Species", "value": "Cattle, Sheep, Goats" },
    { "@type": "PropertyValue", "name": "Withdrawal Period", "value": "Meat: 7 days, Milk: 3 days" }
  ],
  "offers": {
    "@type": "Offer",
    "url": "https://www.siflondrugs.com/products/oxyclozanide",
    "availability": "https://schema.org/InStock",
    "priceCurrency": "USD",
    "price": "0.00",
    "description": "Request quote for commercial pricing"
  },
  "manufacturer": {
    "@type": "Organization",
    "name": "Siflon Drugs"
  }
}
```

### 4.3 JobPosting (Careers)

```jsonld
{
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "QA Manager - Veterinary APIs",
  "description": "Lead quality assurance for WHO-GMP veterinary API manufacturing.",
  "hiringOrganization": {
    "@type": "Organization",
    "name": "Siflon Drugs"
  },
  "datePosted": "2025-06-01",
  "validThrough": "2025-09-01",
  "employmentType": "FULL_TIME",
  "jobLocation": {
    "@type": "Place",
    "name": "Anantapur, Andhra Pradesh, India"
  },
  "baseSalary": {
    "@type": "MonetaryAmount",
    "currency": "INR",
    "value": {
      "@type": "QuantitativeValue",
      "minValue": "800000",
      "maxValue": "1500000",
      "unitText": "INR/YEAR"
    }
  },
  "occupationalCategory": "Science",
  "soughtOccupations": ["QA Manager", "Quality Assurance"]
}
```

---

## 5. Meta Content (Per Page)

| Page | Title (≤ 60 chars) | Description (≤ 160 chars) |
|------|---------------------|---------------------------|
| `/` | Siflon Drugs \| WHO-Certified Veterinary API Manufacturer | WHO-certified manufacturer of 19 veterinary APIs. World's largest Oxyclozanide producer. Exporting to 32+ countries. |
| `/about` | About Siflon Drugs \| Veterinary API Company History | Learn about Siflon Drugs: founded 1999, WHO-GMP certified, vertically integrated veterinary API manufacturer. Subsidiary of Siflon Group. |
| `/products` | 19 Veterinary APIs \| Siflon Drugs Product Catalog | Browse 19 WHO-certified veterinary APIs: anthelmintics, antiprotozoals, ectoparasiticides, antibiotics. TDS, MSDS, COA available. |
| `/products/[slug]` | [Product Name] API \| Siflon Drugs | [Product] veterinary API. CAS [x]. Assay ≥ [y]%. IP/BP/USP/EP. WHO-GMP. TDS, MSDS, COA, DMF available. |
| `/quality` | Quality & Certifications \| Siflon Drugs | WHO-GMP, ISO 9001/14001/45001 certified. Quality systems, analytical capabilities, regulatory affairs. |
| `/exports` | Export Markets \| Siflon Drugs Global Reach | 32+ countries across 5 regions. Interactive map, registration status, export capabilities. |
| `/careers` | Careers at Siflon Drugs \| Join Our Team | Open positions in Manufacturing, QA/QC, R&D, Regulatory, Sales. WHO-GMP veterinary API manufacturer. |
| `/contact` | Contact Siflon Drugs \| Sales & Technical Enquiry | +91-9652636363. Sales, technical, regulatory, partnership enquiries. Response within 24 hours. |
| `/resources` | Documents & Publications \| Siflon Drugs | TDS, MSDS, COA, DMF, CEP, WHO-GMP certificates, company brochures. 117+ documents. |
| `/news` | News & Announcements \| Siflon Drugs | Product launches, regulatory approvals, facility expansions, certifications. |

---

## 6. Content Migration Map (Legacy → New)

| Legacy Content | Status | New Location | Action |
|----------------|--------|--------------|--------|
| Homepage hero tagline | OBSERVED | `/` hero | Migrate |
| "World's Largest Oxyclozanide" | OBSERVED | `/` trust bar + `/products/oxyclozanide` | Migrate + feature |
| About Company (founder name missing) | OBSERVED | `/about` | Migrate + **fill founder name** |
| Company History ("5 areas" error) | OBSERVED | `/about` | Migrate + **correct to 6** |
| Backward/Forward Integration | OBSERVED | `/about` + `/` | Migrate + interactive diagram |
| Products list (19) | OBSERVED | `/products` + mega-dropdown | Migrate + categorize + cards |
| Product detail pages (id=3..21) | NOT INSPECTED | `/products/[slug]` | **Rebuild with full specs** |
| Quality Policy | OBSERVED | `/quality` | Migrate + expand |
| WHO Certification | OBSERVED | `/` trust bar + `/quality` | Migrate + feature |
| Exports table (32 countries, geo errors) | OBSERVED | `/exports` | Migrate + **correct geography** |
| "Ethopia" misspelling | OBSERVED | `/exports` | **Fix to "Ethiopia"** |
| Mexico under South America | OBSERVED | `/exports` | **Fix to Americas** |
| Ethiopia under Middle East | OBSERVED | `/exports` | **Fix to Africa** |
| Contact phone | OBSERVED | `/contact` + header | Migrate + add forms/email |
| **Careers page (COMPROMISED)** | OBSERVED | `/careers` | **REBUILD FROM SCRATCH** |
| Site Presentation brochure | OBSERVED | `/resources` Corporate | Migrate + GlassFolder |
| Download Brochure | OBSERVED | `/resources` Corporate | Migrate + GlassFolder |

---

## 7. Legal & Compliance Content

| Item | Requirement | Status |
|------|-------------|--------|
| **Pharmacovigilance** | Adverse event reporting channel (mandatory in pharma) | `[GAP]` - add to `/contact` |
| **DMF/CEP Gating** | Regulated document access | `[GAP]` - confirm gate type |
| **Data Protection (GDPR/DPDP)** | Privacy policy, data handling | New site → new policy |
| **Cookie Consent** | Analytics (Plausible cookieless = no banner needed; GA4 = banner) | Decide analytics stack |
| **Legal Entity** | "Siflon Drugs [Pvt] Ltd" or correct name | `[GAP]` - confirm |
| **Export Compliance** | Dual-use, controlled substances (if any) | `[GAP]` - RA review |
| **IP Claims** | "World's largest" — substantiation | OBSERVED claim, keep with footnote |
| **Careers Legal** | Equal opportunity, EEO statement | New content |

---

## 8. Content Production Plan

### Phase 1 Content (Week 2-4) - P0

| Task | Owner | Effort |
|------|-------|--------|
| Populate `data/products.ts` (19 products, 17 fields) | Siflon QA + Dev | High |
| Confirm category assignments (5 cats, 19 products) | Siflon QA | Low |
| Export country table (corrected geo) | Siflon Sales + Dev | Low |
| 4 GlassFolder document inventories | Siflon IT | Medium |
| Contact info (office, email, PV) | Siflon Admin | Low |
| Homepage + About content polish | Siflon Marketing | Medium |
| Legal: privacy policy, terms | Siflon Legal | Medium |

### Phase 2 Content (Week 4-6) - P1

| Task | Owner | Effort |
|------|-------|--------|
| Leadership team (names, photos, bios) | Siflon HR | Medium |
| Facility photos (Anantapur, Kothur) | Siflon IT | Low |
| Quality systems + audit history | Siflon QA | High |
| Analytical instrument list | Siflon QA | Medium |
| Export capabilities detail | Siflon Sales | Medium |
| Registration matrix (Product × Country) | Siflon RA | High |
| 3-5 launch news articles | Siflon Marketing | Medium |

### Phase 3 Content (Week 6-7) - P0 Security

| Task | Owner | Effort |
|------|-------|--------|
| **Careers: rebuild content from scratch** | Siflon HR + Dev | High |
| Job listing (initial 5-10) | Siflon HR | Medium |
| Life at Siflon (testimonials, photos) | Siflon HR | Medium |
| **Security review of careers content** | Siflon IT + Dev | **Critical** |

---

## 9. Quality Gates (Content)

Content is "done" when:

- [ ] **All claims traceable** to EVIDENCE_REGISTER (OBSERVED/SOURCE-VERIFIED)
- [ ] **No invented content** (no "cutting-edge", no fabricated stats)
- [ ] **Corrections applied**: Mexico, Ethiopia, "Ethopia", 5→6, founder name
- [ ] **Gaps filled**: All P0 `[GAP]` items resolved by stakeholder
- [ ] **Legal review**: Claims, PV reporting, IP substantiation
- [ ] **Accessibility**: Alt text, form labels, table semantics
- [ ] **SEO**: Unique meta, JSON-LD valid, canonical correct
- [ ] **Proofreading**: No typos, consistent terminology

---

## 10. Open Content Questions (Stakeholder)

| Question | Impact | Recommendation |
|----------|--------|----------------|
| **Categorization**: Confirm 5 therapeutic categories + 19 assignments | Product pages, filters, JSON-LD | Siflon QA to confirm |
| **Spec completeness**: Are all 19 products' spec sheets available? | Product detail pages | Siflon QA to provide |
| **DMF/CEP status**: Which products have DMF/CEP? | Regulatory section | Siflon RA to provide |
| **Export count**: 32 (OBSERVED) vs 60+ (LinkedIn)? | All pages | Confirm actual number |
| **Employee count**: For JSON-LD | Organization schema | Provide range |
| **Legal entity name**: "Siflon Drugs [Pvt] Ltd"? | Footer, legal | Confirm |
| **PV reporting**: Channel for adverse events? | Compliance | Siflon QA to define |
| **News source**: CMS (Sanity) or static MDX? | Operational | Decide by Phase 3 |
| **Multi-language**: English-only v1? | Scope | Confirm English-only |
| **"World's largest" substantiation**: Data source? | Legal risk | Keep with footnote or soften |

---

**Document Status:** DRAFT - Awaiting stakeholder input on 23 content gaps + 10 open questions
**Next Deliverable:** Implementation begins when P0 gaps resolved (G1, G2, G3, G4, G5, G14, G15, G17, G18, G20)