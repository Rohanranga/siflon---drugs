# Homepage Wireframe Specification

**Document:** HOMEPAGE-WIREFRAME.md  
**Generated:** 2026-12-03  
**Status:** Design Specification — Ready for Engineering

---

## Desktop Layout (1280px+)

```
┌─────────────────────────────────────────────────────────────────────┐
│  Header: Logo (left) | Nav (center) | CTA button (right)         │
├─────────────────────────────────────────────────────────────────────┤
│  HERO: H1 | Subhead | Primary CTA | Secondary CTA                 │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Background: Canvas artwork (category-specific)              │  │
│  └───────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────────┤
│  MISSION BAND: 3-column text + icon                               │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐                            │
│  │ Icon    │  │ Icon    │  │ Icon    │                            │
│  │ H3      │  │ H3      │  │ H3      │                            │
│  │ Body    │  │ Body    │  │ Body    │                            │
│  └─────────┘  └─────────┘  └─────────┘                            │
├─────────────────────────────────────────────────────────────────────┤
│  VERTICAL INTEGRATION: Image + caption                            │
│  ┌─────────┐  ┌─────────────────────────────────────────────────┐  │
│  │ Visual  │  │ Text block                                        │  │
│  │ (Image) │  │ H2                                                  │  │
│  └─────────┘  │ Body + bullet points                           │  │
│               └─────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────────┤
│  MANUFACTURING SPOTLIGHT: Image gallery + overlay                │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Background: Frosted glass                                  │  │
│  │  Text: "WHO-GMP Certified Manufacturing" + stats            │  │
│  └───────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────────┤
│  FEATURED PRODUCTS: 4-column grid                                 │
│  ┌───────┐  ┌───────┐  ┌───────┐  ┌───────┐                        │
│  │ Card  │  │ Card  │  │ Card  │  │ Card  │                        │
│  │ Img   │  │ Img   │  │ Img   │  │ Img   │                        │
│  │ Title │  │ Title │  │ Title │  │ Title │                        │
│  │ Tag   │  │ Tag   │  │ Tag   │  │ Tag   │                        │
│  └───────┘  └───────┘  └───────┘  └───────┘                        │
├─────────────────────────────────────────────────────────────────────┤
│  GLOBAL FOOTPRINT: Interactive map                               │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Static SVG map with region colour-coding                   │  │
│  │  Legend: 32 countries (pending I3 confirmation)               │  │
│  └───────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────────┤
│  LATEST NEWS: Optional section (T10 pending)                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  If provided: 3 latest news cards                             │  │
│  │  If not provided: Remove section entirely                     │  │
│  └───────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────────┤
│  Footer: 6 columns                                                │
│  ┌──────────┬──────────┬──────────┬──────────┬──────────┬──────────┐│
│  │ Company  │ Products │ Quality  │ About    │ Contact  │ Legal    ││
│  └──────────┴──────────┴──────────┴──────────┴──────────┴──────────┘│
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │  Copyright © [LEGAL_ENTITY] 1999-2026. All rights reserved.    ││
│  └─────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────┘
```

---

## Tablet Layout (768px - 1023px)

### Structural Changes

| Element | Desktop | Tablet |
|---------|---------|--------|
| Nav | Full horizontal | 5 items shown, overflow collapses to hamburger |
| Hero | Full-width | Reduced vertical padding |
| Mission | 3 columns | 2 columns stacked |
| Products | 4 columns | 2 columns |
| Footer | 6 columns | 2 columns, 3 rows |

### Column Behavior

```
┌──────────────────────────────────┐
│  Mission: 50% | 50%             │
├──────────────────────────────────┤
│  Products: 50% | 50% | 50% | 50%│
└──────────────────────────────────┘
```

---

## Mobile Layout (0 - 767px)

### Structural Changes

| Element | Tablet | Mobile |
|---------|--------|--------|
| Nav | Horizontal collapse | Full hamburger menu |
| Hero | Reduced padding | Minimal padding |
| Mission | 2 columns | 1 column |
| Products | 2 columns | 1 column |
| Footer | 2 cols × 3 rows | 1 column |
| Sticky elements | None | Cart icon (future) |

### Mobile-Specific Behaviors

- **Hamburger menu:** Slide-in overlay, 300ms lean animation
- **Product cards:** Full-width, tap target 44x44px
- **Contact button:** Fixed bottom-right FAB (sticky)
- **Back to top:** Visible after 50% scroll

---

## Section-by-Section Specifications

### 1. Header

**Verified from competitor analysis:**
- Cipla: 10 nav items, sticky on scroll
- Pfizer: 5 nav items, segmented sub-sites
- Sun Pharma: Cloudflare-gated homepage

**Specification:**
- Height: 64px (desktop), 56px (mobile)
- Logo: 32px height (desktop), 24px (mobile)
- Nav: Centered, 5 primary items: Home, About, Products, Quality, Contact
- CTA: "Contact Sales" button, right-aligned
- Sticky: Yes (`sticky top-0 z-50`)
- Background: `bg-white/95` with backdrop-blur

### 2. Hero Section

**Evidence from FINAL-STAKEHOLDER-DECISIONS.md:**
- "Values-led H1" pattern from Pfizer: "Putting People at the Center of AI"

**Specification:**
- Height: `min-h-screen` (desktop), 60vh (mobile)
- Content:
  - **H1 (2.5rem):** "Veterinary Pharmaceuticals, Scientifically Delivered"
  - **Body (1.125rem):** "WHO-GMP certified manufacturing for parasite control and infection prevention"
  - **Primary CTA:** "View Our Products" → `/products`
  - **Secondary CTA:** "Contact Our Team" → `/contact`
- Background: Canvas artwork (category-specific) with frosted overlay
- Overlay: `glass-2` layer (blur 24px, opacity 0.8)

**Conflict Note:** H1 wording pending PM approval. Current proposal emphasizes "Scientifically Delivered" to differentiate from generic pharma messaging.

### 3. Mission Band

**Evidence from competitor benchmark (DESIGN_STRATEGY.md):**
- Cipla: Statistics band immediately post-hero
- Pfizer: Values-led messaging
- Sun Pharma: Value pillar pattern

**Specification:**
- Layout: 3 columns on desktop, 2 on tablet, 1 on mobile
- Background: `bg-primary-mid`
- Columns:
  1. **Icon** (24x24px, accent-teal)
     - H3: "Scientific Rigor"
     - Body: "Validated formulations based on peer-reviewed research"
  2. **Icon**
     - H3: "WHO-GMP Quality"
     - Body: "Manufacturing standards certified by WHO"
  3. **Icon**
     - H3: "Global Reach"
     - Body: "[EXPORT_COUNTRY_COUNT]+ countries served" *(pending I3)*

**Placeholder:** `[EXPORT_COUNTRY_COUNT]` to be replaced when I3 is confirmed.

### 4. Vertical Integration Visual

**Evidence from STAKEHOLDER-APPROVAL-TRACKER.md:**
- M1: Timeline dates need confirmation (WHO, ISO, Kothur, expansion)
- M3: Capacity 350 → 1000 MT planned

**Specification:**
- Layout: Image (left 40%) + text (right 60%) on desktop, stacked mobile
- Image: Facility photo or schematic (pending M2 collection)
- Text:
  - H2: "From Farm to Field"
  - Bullet points (JetBrains Mono for technical terms):
    - *"Raw compound sourcing → Reactor synthesis → Formulation → Quality control → Distribution"*
  - CTA: "Learn About Manufacturing" → `/about#manufacturing`

**Conflict Note:** Visual content pending M2. Use placeholder image with overlay text: "Facility Photos Collection" (to be replaced when M2 is provided).

### 5. Manufacturing Spotlight

**Evidence from CONTENT-EVIDENCE-REGISTER.md:**
- Facility photos: MISSING (audit)
- WHO certification: Mentioned on About Us only
- Capacity expansion: Planned to 1000 MT

**Specification:**
- Layout: Full-width section with frosted overlay
- Overlay: `glass-1` (blur 16px, rgba(20,48,68,0.6))
- Background: Gallery carousel placeholder (pending M2)
- Content:
  - H2: "WHO-GMP Certified Manufacturing"
  - Stats:
    - "350 MT/yr current → 1000 MT/yr planned"
    - "2 Facilities: Anantapur, Kothur"
    - "ISO 9001, 14001, 45001" *(pending Q1 confirmation)*
    - "WHO-GMP Certificate #______" *(pending Q2 details)*

### 6. Featured Products

**Evidence from FINAL-STAKEHOLDER-DECISIONS.md P8:**
- Flagship: Oxyclozanide first (default approved)
- Ordering: Then by category, then alphabetically

**Specification:**
- Section Title: "Featured Products"
- Grid: 4 columns desktop, 2 tablet, 1 mobile
- Card specifications:
  - Image: 280x280px aspect ratio
  - Title: Product name
  - Tag: Category badge (color-coded, pending P7)
  - CTA: "View Details" → `/products/[slug]`

**Card Order (pending P7 confirmation):**
1. Oxyclozanide (flagship)
2. Halquinol
3. Enrofloxacin
4. Albendazole

### 7. Global Footprint

**Evidence from CONTENT-EVIDENCE-REGISTER.md I3/I4:**
- Countries listed: 32
- LinkedIn claim: 60+
- Region assignments: Multiple errors pending correction

**Specification:**
- Title: "Exporting to 32+ Countries"
- Map: Static SVG with colour-coded regions
- Regions:
  - Americas (Mexico pending correction)
  - Africa (Ethiopia pending correction)
  - Asia (Turkey, Russia pending confirmation)
  - Europe (implied from map)
- Legend: Color indicates category prevalence per region

**Conflict Note:** Map shows 32 countries (OBSERVED from legacy). Update to 60+ only after I3 stakeholder confirmation.

### 8. Latest News

**Evidence from FINAL-STAKEHOLDER-DECISIONS.md T10:**
- Default: omit if not supplied by launch
- Option: 3-5 seed articles (capacity, WHO-GMP, facility)

**Specification:**
- Title: "Latest News & Insights"
- If articles provided: 3 cards in 3-column grid
- If no articles: Section hidden entirely
- Card layout identical to Featured Products cards

### 9. Footer

**Evidence from competitor benchmark (DESIGN_STRATEGY.md):**
- Cipla: 11 columns
- Pfizer: 13 columns
- Reliance: 6 columns with credit ratings
- Sun Pharma: 6 columns, SEBI notice block

**Specification:**
- 6 columns on desktop, 2 per row on mobile:

| Column | Links |
|--------|-------|
| Company | About Us, Our Story, Values, Careers |
| Products | All 19 products dropdown |
| Quality | Certifications, GMP, Quality Policy |
| About | Manufacturing, Global Presence, Leadership |
| Contact | Contact Form, Address, Phone |
| Legal | Privacy, Terms, Disclaimer, Copyright |

**Legal Block (bottom full-width):**
- Copyright: `© [LEGAL_ENTITY] 1999-2026. All rights reserved.`
- VAT ID placeholder: `[VAT_ID]` *(pending I1)*
- SEBI notice placeholder: `[REGULATORY_NOTICE]` *(if applicable)*

---

## Content Hierarchy (Heading Tags)

### Desktop Order

```
H1: Veterinary Pharmaceuticals, Scientifically Delivered
H2: Our Mission
  H3: Scientific Rigor
  H3: WHO-GMP Quality  
  H3: Global Reach
H2: From Farm to Field
H2: WHO-GMP Certified Manufacturing
H2: Featured Products
H2: Exporting to 32+ Countries
H2: Latest News & Insights
H2: Contact Us
```

---

## Mobile Behavior Notes

### Sticky Elements

| Element | Behavior |
|---------|----------|
| Header | Sticky with backdrop-blur |
| Contact CTA | Fixed bottom-right FAB |
| Back to Top | Appears after 50% scroll |

### Collapsible Sections

- **Product dropdown** in nav: Expand on tap (touch-friendly)
- **FAQ-style** manufacturing details: Collapsible on mobile
- **News cards**: Tap for full article preview

### Animation Budget

| Interaction | Animation | Duration |
|-------------|-----------|----------|
| Hamburger open | Slide-in left | 300ms |
| Card hover | Lean + shadow | 300ms |
| Section reveal | Parallax fade | 200ms |
| Nav active | Tab glow | 200ms |

---

## Stakeholder Conflicts & Pending Content

| Content Item | Status | Placeholder Strategy |
|--------------|--------|---------------------|
| Legal Entity Name (I1) | PENDING | Use `[LEGAL_ENTITY]` in footer |
| Export Countries (I3) | PENDING | Show 32 (OBSERVED from legacy) |
| Facility Photos (M2) | PENDING | Use placeholder image |
| ISO Certs (Q1) | PENDING | Use badges with "TBC" |
| WHO-GMP Cert (Q2) | PENDING | Use certificate number placeholder |
| Oxyclozanide Claim (Q6) | PENDING | Omit "world's largest" qualifier |
| Category Colours (P7) | PENDING | Use neutral teal until approved |

---

## Component States Required

### Header Button States

```
Default: bg-accent-teal text-white
Hover: bg-accent-teal-dark
Active: scale-95
Focus: Ring 2px solid #00B4A6
```

### CTA States

```
Default: bg-primary-dark text-white border border-gray-300
Hover: bg-primary-mid
Active: scale-95
```

---

**Document Owner:** Design Lead  
**Version:** 1.0  
**Distribution:** Engineering Team, Stakeholders