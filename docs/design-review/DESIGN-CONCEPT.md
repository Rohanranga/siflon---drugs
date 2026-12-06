# Design Concept for Siflon Drugs Website

**Document:** DESIGN-CONCEPT.md  
**Generated:** 2026-12-03  
**Status:** Design Proposal — Requires stakeholder validation on brand voice and positioning

---

## Brand Positioning Statement

**Target Audience:** International veterinary pharmaceutical distributors, veterinarians, and farm managers (B2B)

**Positioning:** Clinical precision engineering applied to veterinary pharmaceuticals — delivering antiparasitic and antibiotic solutions with WHO-GMP certified manufacturing quality.

**Core Value Proposition:** Siflon Drugs provides scientifically validated veterinary medications manufactured under strict WHO-GMP standards, enabling animal health professionals to deliver evidence-based parasite control.

---

## Design Philosophy

### Clinical Precision Meets Industrial Confidence

This website embodies the intersection of two worlds:

1. **Scientific Rigor** — Evident in clean data presentation, precise typography, structured product specifications, and evidence-based claims (where verified)
2. **Manufacturing Excellence** — Reflected in the industrial color palette, structured layouts, and emphasis on production capacity (350 → 1000 MT expansion)

The visual language must communicate:
- **Trustworthiness** through conservative, professional aesthetics
- **Technical authority** through data-dense but scannable layouts  
- **Global reach** through multilingual-ready architecture (English-first, expandable to Hindi, Spanish, Arabic)

---

## Competitive Evidence: Design Patterns from Pharma Websites

| Pattern | Cipla | Pfizer | Reliance | Sun Pharma | Recommended |
|---------|-------|--------|----------|------------|-------------|
| Navigation items | 10 (includes CSR) | 5 (deep sub-sites) | 7 (divisions) | 8 | **8 items max** — exclude social/Careers from top nav |
| Statistics presentation | 4-item band below hero | 6 audience-segmented sites | NSE/BSE ticker | Year tabs (28 tabs) | **4-6 key metrics** in hero proximity |
| Cookie consent | None | Yes (Accept/Decline) | None | None | **None** — Plausible only (stakeholder T0 confirmed) |
| Footer columns | 11 | 13 | 6 (credit ratings visible) | 6 | **6-8 columns** for comprehensive links |
| Hero approach | Static image | Values-led H1 | Portal-style | Cloudflare-gated | **Values-led H1** with supporting visual |
| Mobile pattern | Collapsible nav | Segmented tabs | Mega-menu collapse | Pagination | Progressive disclosure on mobile |

---

## 6 Design Principles

### 1. Data-Driven Scannability

**Evidence:** Sun Pharma's year tabs (28 items) and Pfizer's segmented sub-sites demonstrate user behavior in pharma: professionals need quick access to specific data.

**Application:**
- Product spec tables with sticky headers on scroll
- Left-sidebar navigation for product details (70/30 split)
- Collapsible FAQ accordions on quality/manufacturing pages

### 2. Trust-First Color Language

**Evidence:** All four competitors use muted industry palettes (blues, teals, grays) rather than bright marketing colors.

**Application:**
- Primary palette: Deep blues and teals (#0B1D2A, #1E4A5E, #00B4A6)
- Category colors: Desaturated pastels (verified in DESIGN_STRATEGY.md)
- No gradients or neon accents — consistent with WHO-GMP positioning

### 3. Regulatory Disclosure Readiness

**Evidence:** Pfizer's cookie banner and Sun Pharma's SEBI circular block show requirement for legal disclosures in pharma.

**Application:**
- Footer section reserved for legal entity name (I1 pending stakeholder input)
- Schema.org JSON-LD ready for certifications (Q1/Q2 pending)
- No cookie banner required (T0: Plausible only confirmed)

### 4. Performance-Conscious Motion

**Evidence:** Reliance's live ticker vs Cipla's static approach shows trade-off between engagement and performance.

**Application:**
- Micro-interactions: 300ms lean, 400ms fan (design tokens verified)
- Parallax: 200ms with reduced-motion: reduce media query
- Initial load: Static SVG maps (T2 default) until client requests interactivity

### 5. Content-Authoritative Typography

**Evidence:** Pfizer's "Putting People at the Center" demonstrates values-led messaging in pharma.

**Application:**
- Display font: Space Grotesk (clean, clinical sans-serif)
- Body font: Inter (high legibility at small sizes for spec tables)
- Mono font: JetBrains Mono for molecular formulas and technical specs
- All fonts system-safe with fallbacks

### 6. Security-Hardened Employment Pages

**Evidence:** Legacy careers.html compromises (T9) — Indonesian gambling content injected.

**Application:**
- Complete rebuild from scratch
- Honeypot + rate-limit (5/min/IP) + CSRF per TECHNICAL_PLAN.md
- Form action: Cloudflare Durable Objects (T7 confirmed)
- No legacy content migrated

---

## Mood Board: Visual Direction

### Colour Palette

| Role | Hex | Usage |
|------|-----|-------|
| Primary Dark | `#0B1D2A` | Headers, nav background |
| Primary Mid | `#143044` | Card backgrounds, section headers |
| Primary Light | `#1E4A5E` | Input backgrounds, muted UI |
| Accent Teal | `#00B4A6` | Links, CTAs, category highlights |
| Accent Teal Dark | `#008F85` | Hover states, icons |
| Text Primary | `#0F172A` | Body copy |
| Text Muted | `#64748B` | Secondary labels, mono |
| Background | `#F8FAFC` | Page background |

### Texture Direction

1. **Frosted Glass Cards** (GlassFolder system): blur 16-32px, opacity 0.6-0.8
2. **Canvas Artwork**: Category-specific abstract patterns (no literal drug imagery)
3. **Clean White Space**: 56-96px gutters on desktop

### Imagery Style

- **Product photography**: Clean white background, clinical lighting
- **Facility photos**: Modern industrial (pending M2 collection)
- **Team photos**: Professional headshots against neutral backdrop
- **Infographics**: Simple line icons for molecular structures, facility layouts

---

## Layout Foundations

### Breakpoint Strategy

| Device | Width | Columns |gutter| Content Max |
|--------|-------|---------|------|-------------|
| Mobile Landscape | 768px | 4 | 16px | 736px |
| Tablet | 1024px | 8 | 24px | 992px |
| Desktop | 1280px+ | 12 | 32px | 1216px |

### Grid System

- Base grid: 8px increment (Tailwind spacing scale)
- Content containers: `max-w-screen-xl` with `mx-auto` + `px-4 md:px-6`
- Product grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` with 24px gap
- Cards: Min 280px width for mobile stacking

---

## Component Behavior Principles

### Hover States

- Subtle elevation: `translate-y-[-2px]` with 300ms ease-out
- Shadow increase: `shadow-md` → `shadow-xl`
- Text color shift: `text-text-primary` → `text-accent-teal`

### Focus States

- Outline: `2px solid var(--accent-teal)` with 2px offset
- Visible on all interactive elements
- Visible in reduced motion mode

### Mobile Interaction

- Touch targets: Min 44x44px
- Tap areas for cards with `active:scale-95` 150ms transition
- Hamburger menu with slide-in overlay

---

## Stakeholder Conflicts & Pending Decisions

| Topic | Status | Impact on Design |
|-------|--------|------------------|
| Product Categories (P7) | PENDING | Dropdown labels, tag colors, URL slugs |
| Legal Entity Name (I1) | PENDING | Footer copyright, JSON-LD schema |
| Facility Photos (M2) | PENDING | "Our Manufacturing" section imagery |
| Oxyclozanide Claim (Q6) | PENDING | Can use "world's largest" if substantiated |
| Export Countries Count (I3) | PENDING | Trust bar stat: 32 or 60+ |

**Design Resolution:** Use placeholder text `[LEGAL_ENTITY]` and `[EXPORT_COUNTRY_COUNT]` where required, with clear documentation for stakeholder replacement. Proceed with default category structure pending P7 approval.

---

## Content Hierarchy Patterns

### Homepage

1. Hero (H1 + subhead + primary CTA)
2. Mission/Purpose band (2-3 columns)
3. "From Farm to Field" vertical integration visual
4. Manufacturing spotlight (pending M2 photos)
5. Quality commitment with certification logos (pending Q1/Q2)
6. Featured products (Oxyclozanide first per P8)
7. Global footprint map (pending I3/I4)
8. News/Insights teaser (optional T10)
9. Footer (6 columns)

### Product Detail

1. Product hero (image + title + category badge)
2. Quick view tab (assay, CAS, MW, shelf life)
3. Detailed specs (sticky sidebar)
4. Chemical structure (Ketcher if P2 ready, else static SVG)
5. Regulatory status (pending P4 data)
6. Download section (TDS, MSDS, COA)

---

## Next Review Requirements

- [ ] PM approval on brand voice and positioning
- [ ] QA approval on category taxonomy (P7 conflict)
- [ ] Legal approval on claim substantiation (Q6)
- [ ] HR approval on careers rebuild (H1, H4, H3 confirmation)

---

**Document Owner:** Design Lead  
**Version:** 1.0  
**Distribution:** Project Stakeholders, Tech Lead, Engineering Team