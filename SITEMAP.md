# Siflon Drugs Website - Sitemap & Information Architecture

**Generated:** 2026-11-27
**Based on:** Evidence Register, Legacy Site Audit, Competitor Research, Phase2 Design System
**Status:** DRAFT - For Review

---

## Design Principles

1. **Preserve Legacy Strengths**: 19-API mega-dropdown, WHO certification trust signal, "World's Largest Oxyclozanide" claim, vertical integration story
2. **Fix Legacy Gaps**: Security (careers), content errors, missing SEO/schema, accessibility, mobile experience
3. **Match Phase2 Design System**: GlassFolder cards, canvas artwork, frosted glass, hover/lean/fan animations
4. **Competitor Best Practices**: Product detail pages with specs/TDS/MSDS, structured data, multi-language, advanced search/filter
5. **B2B Veterinary Focus**: Technical buyers (veterinarians, distributors, procurement) need specs, compliance docs, enquiry flows

---

## Proposed Sitemap

### Level 1: Primary Navigation (7 slots → Optimized)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ SIFLON DRUGS                                                                 │
├─────────┬───────────┬────────────┬──────────┬─────────┬──────────┬──────────┤
│  HOME   │ ABOUT US  │  PRODUCTS  │ QUALITY  │ EXPORTS │ CAREERS  │ CONTACT  │
└─────────┴───────────┴────────────┴──────────┴─────────┴──────────┴──────────┘
```

**Optimization Notes:**
- Keep 7-slot structure (proven, scannable)
- Products mega-dropdown → Enhanced with categories + search
- Add "Resources" as sub-item under Products or standalone (per phase2 resources pattern)
- Careers: Must be rebuilt securely (critical finding)

---

### Level 2: Page Structure

#### 1. HOME (`/`)
```
Hero: "DEVELOPING RESEARCH ALLIANCES TO HELP DRIVE INNOVATION"
  ├─ CTA: "Explore Products" → /products
  └─ CTA: "Learn More" → /about

Trust Signals Bar (above fold):
  ├─ "WORLD'S LARGEST PRODUCER OF OXYCLOZANIDE" 
  ├─ "WHO-CERTIFIED MANUFACTURING"
  ├─ "350 MT → 1000 MT CAPACITY EXPANSION"
  └─ "EXPORTING TO 32+ COUNTRIES"

Sections (in order):
  1. FOR ANIMALS / FOR HEALTH / FOR YOU (mission pillars)
  2. Vertical Integration Story (Backward + Forward)
  3. Manufacturing Excellence (facilities, capacity, certifications)
  4. Global Export Footprint (interactive map → /exports)
  5. Featured Products (3-4 hero APIs with GlassFolder cards)
  6. Quality Commitment (motto: "Quality is our strength" → /quality)
  7. News/Updates (latest 3 → /news)
  8. Footer: Site Presentation, Download Brochure, Contact, Social
```

#### 2. ABOUT US (`/about`)
```
Breadcrumb: Home > About Us

H1: "About Siflon Drugs"

Sections:
  1. Company Overview
     ├─ Founded 1999 (subsidiary) / Siflon Group 1996
     ├─ Founder: Mr. R. Ananthaiah (chemical engineer, entrepreneur 2002-03)
     ├─ Mission: "Quality is our strength"
     └─ Vision: Research alliances driving innovation

  2. Our Journey (Timeline)
     ├─ 1996: Siflon Group founded (PTFE components)
     ├─ 1999: Siflon Drugs started (veterinary APIs)
     ├─ 2000s: WHO certification achieved
     ├─ 2010s: Backward integration (reactors, PTFE)
     ├─ 2020s: Forward integration (formulations, franchise)
     └─ 2025+: 1000 MT expansion underway

  3. Vertical Integration (Interactive diagram)
     ├─ Backward: Reactor mfg → PTFE lined components
     ├─ Core: Veterinary API manufacturing (19 products)
     └─ Forward: Formulations → Franchise outlets (Siflon Vet Pharma)

  4. Leadership Team (NEW - not on legacy site)
  5. Facilities Gallery (Anantapur, Kothur - photos + specs)
  6. Group Companies (6 subsidiaries - link to Siflon Group site)
```

#### 3. PRODUCTS (`/products`) - **Core Section**
```
Breadcrumb: Home > Products

H1: "Our Veterinary API Portfolio"
Subtitle: "19 WHO-certified Active Pharmaceutical Ingredients for animal health"

├─ Mega-Dropdown (from header) - Enhanced:
│   ├─ Category: Anthelmintics (8 products)
│   │   ├─ Albendazole
│   │   ├─ Fenbendazole
│   │   ├─ Oxfendazole
│   │   ├─ Oxfendazole... (etc.)
│   ├─ Category: Antiprotozoals (4 products)
│   ├─ Category: Ectoparasiticides (3 products)
│   ├─ Category: Antibiotics (2 products)
│   └─ Category: Other (2 products)
│   └─ "View All Products" → /products

├─ Product Grid (GlassFolder cards - 4 per row desktop)
│   Each card: Product name, category badge, artwork, 3 key specs, CTA
│   Hover: Lean + fan animation → reveals TDS/MSDS/COA links
│   Click: → /products/[slug]

├─ Filter/Sort Sidebar (NEW - competitor best practice)
│   ├─ Category filter (multi-select)
│   ├─ Therapeutic class filter
│   ├─ Certification filter (WHO-GMP, ISO, etc.)
│   ├─ Sort: Name, CAS#, Molecular Weight, Launch Date
│   └─ Search: Real-time fuzzy search

└─ "Request Sample / Quote" sticky CTA (B2B lead capture)
```

#### 3a. PRODUCT DETAIL (`/products/[slug]`) - **19 Pages**
```
Breadcrumb: Home > Products > [Product Name]

H1: "[Product Name]" (e.g., "Oxyclozanide")
Badge: "Anthelmintic" | "WHO-GMP" | "API Grade"

Left Column (70%):
  ├─ Hero: Canvas artwork (phase2 style - compound-specific colors)
  ├─ Chemical Structure Viewer (NEW - interactive SVG/Canvas)
  ├─ Key Specifications Table:
  │   ├─ CAS Number
  │   ├─ Molecular Formula / Weight
  │   ├─ Appearance / Solubility
  │   ├─ Assay / Purity Grade
  │   ├─ Pharmacopoeia Standard (IP/BP/USP/EP)
  │   ├─ Therapeutic Class
  │   ├─ Target Species
  │   └─ Dosage Forms Available
  ├─ Regulatory & Compliance:
  │   ├─ Drug Master File (DMF) status
  │   ├─ CEP / ASMF availability
  │   ├─ WHO-GMP Certificate
  │   ├─ ISO 9001 / 14001
  │   └─ Export licenses (country-specific)
  ├─ Technical Documents (GlassFolder - clickable):
  │   ├─ TDS (Technical Data Sheet)
  │   ├─ MSDS (Material Safety Data Sheet)
  │   ├─ COA (Certificate of Analysis) - sample
  │   ├─ Stability Data Summary
  │   └─ Regulatory Dossier Index
  └─ Applications & Synergies (combination products)

Right Column (30% - Sticky):
  ├─ Quick Enquiry Form (Product pre-filled)
  ├─ "Request DMF Access" CTA
  ├─ "Download TDS/MSDS" buttons
  ├─ Related Products (3-4 cross-sells)
  ├─ Manufacturing Info: Anantapur/Kothur, Batch capacity
  └─ Export Markets: Countries where registered

JSON-LD Schema: Product, Drug, Organization, Offer
```

#### 4. QUALITY (`/quality`)
```
Breadcrumb: Home > Quality

H1: "Quality Assurance & Regulatory Compliance"

Sections:
  1. Quality Policy (verbatim from legacy - enhanced)
     ├─ Customer Focus
     ├─ Leadership
     ├─ Process Approach
     └─ Continuous Improvement

  2. Certifications & Approvals (Grid - GlassFolder cards)
     ├─ WHO-GMP Certificate (view/download)
     ├─ ISO 9001:2015
     ├─ ISO 14001:2015
     ├─ ISO 45001:2018
     ├─ CEP / ASMF (per product)
     ├─ Drug Master Files (US FDA, EDQM, others)
     └─ National approvals (CDSCO, etc.)

  3. Quality Systems
     ├─ Quality Management System (QMS) overview
     ├─ Change Control & Deviation Management
     ├─ CAPA Process
     ├─ Vendor Qualification & Audit Program
     ├─ Stability Program (ICH guidelines)
     └─ Data Integrity (ALCOA+)

  4. Analytical Capabilities
     ├─ HPLC/UPLC (method development, validation)
     ├─ GC/GC-MS (residual solvents, impurities)
     ├─ FTIR, UV-Vis, Karl Fischer
     ├─ Particle Size, DSC/TGA
     └─ Microbiology Lab

  5. Regulatory Affairs
     ├─ Global Registration Strategy
     ├─ Dossier Preparation (CTD/ACTD)
     ├─ Variation & Renewal Management
     └─ Pharmacovigilance

  6. Audit & Inspection History (Timeline)
     ├─ Regulatory inspections (last 5 years)
     ├─ Customer audits
     ├─ Self-inspections
     └─ Corrective action tracker
```

#### 5. EXPORTS (`/exports`)
```
Breadcrumb: Home > Exports

H1: "Global Reach - Supplying Veterinary APIs Worldwide"
Subtitle: "32+ countries across 5 regions | 60+ countries (group claim)"

Sections:
  1. Interactive World Map (NEW - phase2 canvas/GSAP)
     ├─ Color-coded by region
     ├─ Hover: Country name + products registered
     ├─ Click: → Country detail modal
     └─ Filter by: Region, Product, Registration Status

  2. Export Destinations Table (Corrected from legacy)
     Regions (geographically accurate):
     ├─ Asia-Pacific (10): Pakistan, Bangladesh, China, Nepal, Vietnam, Indonesia, Uzbekistan, Russia*, Saudi Arabia, Syria
     ├─ Europe (7): Spain, Estonia, Germany, Netherlands, Ireland, Bulgaria, France
     ├─ Africa (7): Sudan, Morocco, Kenya, South Africa, Tunisia, Tanzania, Ethiopia*
     ├─ Middle East (3): Jordan, Egypt, Turkey
     └─ Americas (6): Mexico*, Argentina, Peru, Brazil, Uruguay, [USA/Canada - NEW]
     * = Corrected categorization

  3. Export Capabilities
     ├─ Regulatory Support (dossier, translation, legalization)
     ├─ Logistics: Cold chain, Air/Sea freight, Documentation
     ├─ Incoterms: EXW, FOB, CIF, DDP
     ├─ Payment: LC, TT, DA/DP
     └─ Distributor Network (by region)

  4. Country Registration Status (NEW - searchable)
     ├─ Product × Country matrix
     ├─ Dossier status: Submitted / Under Review / Approved
     ├─ Renewal dates
     └─ Local agent contacts

  5. Export Enquiry Form (Region-specific routing)
```

#### 6. CAREERS (`/careers`) - **REBUILD SECURELY**
```
Breadcrumb: Home > Careers

⚠️ CRITICAL: Legacy page COMPROMISED (Indonesian gambling content)
Must rebuild from scratch with security review.

H1: "Careers at Siflon Drugs"
Subtitle: "Quality is our strength - Join a team where excellence matters"

Sections:
  1. Why Siflon Drugs
     ├─ WHO-certified manufacturing excellence
     ├─ Vertical integration (unique learning)
     ├─ Global export exposure (32+ countries)
     ├─ R&D and innovation focus
     └─ Employee development & training

  2. Current Openings (NEW - CMS-driven)
     ├─ Filter: Department, Location, Type (Full-time/Contract/Intern)
     ├─ Job cards: Title, Location, Department, Posted Date, "Apply"
     └─ Each → /careers/[job-slug]

  3. Departments
     ├─ Manufacturing & Operations (Anantapur, Kothur)
     ├─ Quality Assurance & Control
     ├─ R&D / Process Development
     ├─ Regulatory Affairs
     ├─ Sales & Export Marketing
     ├─ Supply Chain & Procurement
     ├─ Engineering & Maintenance
     └─ Corporate Functions (HR, Finance, IT)

  4. Life at Siflon (NEW)
     ├─ Training & Development programs
     ├─ Safety & Wellness
     ├─ Employee Testimonials (video)
     └─ Campus/Plant photos

  5. Application Process
     ├─ Step 1: Online Application
     ├─ Step 2: Technical Screening
     ├─ Step 3: Panel Interview
     ├─ Step 4: Offer & Onboarding
     └─ FAQ

  6. Apply Speculatively (General talent pool form)

Security Requirements:
  ├─ No external iframes/embeds without review
  ├─ Form spam protection (honeypot + rate limit)
  ├─ Content Security Policy headers
  ├─ Regular vulnerability scanning
  └─ Access logging & monitoring
```

#### 7. CONTACT (`/contact`)
```
Breadcrumb: Home > Contact

H1: "Get in Touch"
Subtitle: "Sales enquiries, technical support, partnership opportunities"

Sections:
  1. Sales Enquiry (Primary CTA)
     ├─ Phone: +91-9652636363 (prominent, click-to-call)
     ├─ Form: Product interest, Quantity, Timeline, Region, Message
     ├─ Auto-route: Domestic vs Export vs Technical
     └─ SLA: "Response within 24 hours"

  2. Technical Support
     ├─ Dedicated email: technical@siflondrugs.com (NEW)
     ├─ Product-specific: TDS/MSDS/DMF requests
     ├─ Regulatory query form
     └─ Complaint/Adverse event reporting (pharmacovigilance)

  3. Global Offices & Facilities
     ├─ Corporate Office (address - NEW, not on legacy)
     ├─ Manufacturing: Anantapur, Andhra Pradesh
     ├─ Manufacturing: Kothur, Telangana
     └─ Map embeds + directions

  4. Business Development / Partnerships
     ├─ Distribution partnerships
     ├─ Contract manufacturing
     ├─ R&D collaborations
     └─ Technology licensing

  5. General Enquiries
     ├─ Form with category dropdown
     ├─ Office hours (IST)
     └─ Response commitment

  6. Download Center Link → /resources
```

#### 8. RESOURCES (`/resources`) - **Phase2 Pattern**
```
Breadcrumb: Home > Resources

H1: "Documents & Publications"
Subtitle: "Technical documents, certifications, and regulatory files for Siflon Drugs products."

GlassFolder Grid (4 folders - Drugs-specific):
  ├─ Folder 1: "API Technical Dossiers" (ember/dark)
  │   ├─ Product TDS (19 files)
  │   ├─ Product MSDS (19 files)
  │   └─ COA Samples (19 files)
  ├─ Folder 2: "Regulatory Filings" (ember/dark)
  │   ├─ Drug Master Files (US FDA, EDQM, WHO)
  │   ├─ CEP Certificates
  │   └─ Country Registration Certificates
  ├─ Folder 3: "Quality Certifications" (amber/light)
  │   ├─ WHO-GMP Certificate
  │   ├─ ISO 9001/14001/45001
  │   └─ Analytical Method Validation Reports
  └─ Folder 4: "Corporate Documents" (dusk/dark)
      ├─ Company Brochure
      ├─ Quality Policy
      ├─ Export Capabilities Brochure
      └─ Facility Audit Reports (redacted)

Each file: Click → PDF download / new tab
Hover: Lean + fan preview (phase2 animation)
```

#### 9. NEWS (`/news`) - **NEW**
```
Breadcrumb: Home > News

H1: "News & Announcements"

Categories:
  ├─ Product Launches
  ├─ Regulatory Approvals
  ├─ Facility Expansions
  ├─ Certifications & Audits
  ├─ Exhibitions & Conferences
  ├─ Corporate Announcements
  └─ Sustainability

Each Article:
  ├─ Hero image + category badge
  ├─ Date, Author, Read time
  ├─ Full content (rich text)
  ├─ Related articles (3)
  ├─ Share (LinkedIn, Twitter, Email)
  └─ JSON-LD: NewsArticle, Organization
```

---

## URL Structure Summary

| Route | Type | Priority | Notes |
|-------|------|----------|-------|
| `/` | Static | P0 | Homepage |
| `/about` | Static | P0 | About Us |
| `/products` | Static | P0 | Product listing + filters |
| `/products/[slug]` | Dynamic (19) | P0 | Product detail pages |
| `/quality` | Static | P0 | Quality & Certifications |
| `/exports` | Static | P0 | Export map + table |
| `/careers` | Static | P0 | **Security-critical rebuild** |
| `/careers/[job-slug]` | Dynamic | P1 | Job detail pages |
| `/contact` | Static | P0 | Contact forms + info |
| `/resources` | Static | P0 | GlassFolder document library |
| `/news` | Static | P1 | News listing |
| `/news/[slug]` | Dynamic | P1 | Article detail |
| `/sitemap.xml` | Generated | P0 | Auto-generated |
| `/robots.txt` | Static | P0 | SEO |

**Total Pages:** ~33 static + 19 product + ~10 career + ~20 news = ~82 pages

---

## Navigation Enhancements (vs Legacy)

| Legacy | New | Rationale |
|--------|-----|-----------|
| 7-slot, Products mega-dropdown only | 7-slot + Products mega-dropdown with categories + search | Competitor parity, better UX for 19 products |
| No Resources in nav | Resources accessible via Products dropdown + footer | Phase2 pattern, B2B document access |
| Careers compromised | Careers rebuilt securely | Critical security fix |
| No News | News section added | Competitor standard, SEO, trust |
| No Product Detail pages linked | Full /products/[slug] with specs, docs, enquiry | Core B2B conversion path |
| Static export table | Interactive map + searchable matrix | Competitor best practice, data-rich |
| No JSON-LD schema | Full schema on all pages | SEO/GEO requirement |
| No accessibility | WCAG 2.1 AA target | Compliance, inclusivity |

---

## Content Migration Map (Legacy → New)

| Legacy Content | New Location | Status | Enhancement |
|----------------|--------------|--------|-------------|
| Homepage hero | `/` hero | Migrate | Add trust signals bar |
| "World's Largest Oxyclozanide" | `/` trust bar + `/products/oxyclozanide` | Migrate | Featured product card |
| About Company | `/about` section 1 | Migrate | Fix missing founder name |
| Backward/Forward Integration | `/about` section 3 | Migrate | Interactive diagram |
| Quality & Commitment | `/quality` section 1 | Migrate | Expand with systems |
| Infrastructure | `/about` section 5 | Migrate | Gallery + specs |
| Company History | `/about` section 2 | Migrate | Timeline + fix "5 vs 6" |
| Products list (19) | `/products` grid + mega-dropdown | Migrate | Categories, filters, cards |
| Quality Policy page | `/quality` section 1 | Migrate | Add certifications grid |
| Exports table (32 countries) | `/exports` map + table | Migrate | Fix geography errors, add map |
| Contact phone | `/contact` + header | Migrate | Add forms, email, offices |
| Careers page | `/careers` | **REPLACE** | Secure rebuild, CMS-driven |
| Site Presentation brochure | `/resources` Corporate folder | Migrate | GlassFolder card |
| Download Brochure | `/resources` Corporate folder | Migrate | GlassFolder card |

---

## Phase2 Design System Integration

| Component | Pages | Implementation |
|-----------|-------|----------------|
| GlassFolder | `/resources`, `/products` (cards), `/quality` (certs) | Direct port from phase2 |
| Canvas Artwork | `/products/[slug]` hero, `/exports` map, `/about` timeline | Per-product color recipes |
| Frosted Glass | All cards, modals, dropdowns | Tailwind v4 `backdrop-blur` |
| Hover/Lean/Fan | All interactive cards | CSS custom properties |
| Dot Grid Background | `/`, `/about`, `/quality`, `/resources` | Subtle texture |
| Mono Labels | All section eyebrows | `font-mono text-[11px] tracking-[0.2em] uppercase` |
| GSAP/Lenis Scroll | `/about` timeline, `/exports` map, long pages | Smooth reveal animations |

---

## JSON-LD Schema Strategy

| Page Type | Schema Types | Key Properties |
|-----------|-------------|----------------|
| Homepage | Organization, WebSite, WebPage | name, url, logo, sameAs, contactPoint |
| Product Listing | ItemList, Product | itemListElement → Product |
| Product Detail | Product, Drug, Offer | name, description, sku, mpn, brand, offers, additionalProperty[] |
| Quality | Organization, WebPage | certifications, hasCredential |
| Exports | Organization, Service | areaServed, availableChannel |
| Careers | Organization, JobPosting (per job) | hiringOrganization, jobLocation, baseSalary |
| News | NewsArticle, BlogPosting | headline, datePublished, author, publisher |
| Resources | WebPage, DataCatalog | dataset → DataDownload |

---

## Implementation Phasing

### Phase 0: Foundation (Week 1-2)
- [ ] Next.js 15 + TypeScript + Tailwind v4 setup
- [ ] Phase2 design system components (GlassFolder, canvas art, animations)
- [ ] Layout: Header (mega-dropdown), Footer, Skip link
- [ ] SEO foundation: Metadata API, JSON-LD components, Sitemap/Robots

### Phase 1: Core Pages (Week 2-4)
- [ ] Homepage with trust signals + featured products
- [ ] Products listing + mega-dropdown + filters
- [ ] 19 Product detail pages (template + content population)
- [ ] Quality page with certifications grid
- [ ] Resources page (GlassFolder - 4 folders)

### Phase 2: Advanced Features (Week 4-6)
- [ ] Exports interactive map (GSAP/Canvas)
- [ ] About Us with timeline + integration diagram
- [ ] Contact forms with routing + validation
- [ ] News section (CMS or static MDX)

### Phase 3: Careers & Polish (Week 6-7)
- [ ] **Careers rebuild (security review mandatory)**
- [ ] Job posting system
- [ ] Accessibility audit (axe-core) + fixes
- [ ] Lighthouse CI + Core Web Vitals optimization
- [ ] Cross-browser testing

### Phase 4: Launch Prep (Week 7-8)
- [ ] Content review + legal approval
- [ ] Security scan + penetration test (careers focus)
- [ ] Staging deployment + UAT
- [ ] Production deployment + DNS switch
- [ ] Post-launch monitoring (30 days)

---

## Open Questions for Stakeholder Review

1. **Product Categorization**: Confirm therapeutic categories for 19 APIs (Anthelmintics, Antiprotozoals, etc.)
2. **Certification Documents**: Which certificates are public vs. gated (require login/NDA)?
3. **Export Data**: Confirm corrected country categorizations; provide registration status per country
4. **Careers**: Confirm job categories, locations, ATS integration preference
5. **Contact**: Confirm corporate office address, technical support email, form routing rules
6. **News**: Editorial workflow - CMS (Contentful/Sanity) vs. static MDX in repo?
7. **Multi-language**: English only or add Hindi/Spanish/Portuguese for key markets?
8. **Gated Content**: DMF/CEP access - require registration/login or open?
9. **Analytics**: GA4 + custom events (product enquiry, document download, careers apply)?
10. **Phase2 Parity**: Any phase2 components NOT needed? Any additional components needed?

---

## Appendix: Legacy URL Redirect Map (SEO Preservation)

| Legacy URL | New URL | Redirect Type |
|------------|---------|---------------|
| `/` | `/` | - |
| `/about-us.html` | `/about` | 301 |
| `/products.html` | `/products` | 301 |
| `/products.html?id=3` | `/products/halquinol` | 301 |
| `/products.html?id=4` | `/products/enrofloxacin` | 301 |
| ... (all 19) | ... | 301 |
| `/quality.html` | `/quality` | 301 |
| `/exports.html` | `/exports` | 301 |
| `/careers.html` | `/careers` | 301 |
| `/contact-us.html` | `/contact` | 301 |
| `/site-presentation` (footer) | `/resources` | 301 |
| `/download-brochure` (footer) | `/resources` | 301 |

**Implementation:** Next.js `redirects()` in `next.config.js` + middleware for dynamic product IDs