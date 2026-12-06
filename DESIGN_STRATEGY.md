# Siflon Drugs Website - Design Strategy

**Generated:** 2026-11-27
**Based on:** Evidence Register, Competitor PDFs (Cipla, Dr. Reddy's, Pfizer, Reliance, Sun Pharma), Siflon Phase2 Design System, Legacy Site Audit
**Status:** DRAFT - For Review

---

## Design Strategy Overview

This document synthesizes design patterns from **5 competitor analyses** and the **Siflon Phase2 Design System** to define a cohesive, B2B-veterinary-focused design language for the new Siflon Drugs website. The strategy balances:

| Input | Weight | Key Contribution |
|-------|--------|------------------|
| Phase2 Design System | 40% | GlassFolder cards, canvas artwork, frosted glass, hover/lean/fan animations, mono labels |
| Pfizer (Pharma Leader) | 20% | Product detail depth, structured data, compliance docs, global navigation |
| Sun Pharma (Indian Pharma Peer) | 15% | Regional relevance, export focus, certification display, multi-site architecture |
| Cipla (Indian Pharma Peer) | 10% | Product finder UX, therapeutic categorization, regulatory transparency |
| Reliance (Industrial Conglomerate) | 10% | Vertical integration storytelling, multi-business navigation, scale communication |
| Dr. Reddy's (API Peer) | 5% | API product pages, DMF access patterns, technical documentation |

**Core Design Philosophy:** *"Clinical precision meets industrial confidence"* — Clean, trustworthy, data-dense where needed, animated where delightful.

---

## 1. Visual Identity System

### 1.1 Colour Palette

**Primary Brand Colours (from Siflon Group/Phase2):**

| Role | Hex | Usage | Phase2 Reference |
|------|-----|-------|------------------|
| Primary Dark | `#0B1D2A` | Headers, footers, primary CTAs | `bg-slate-950` equivalent |
| Primary Mid | `#143044` | Card backgrounds, nav bar | `bg-slate-900` equivalent |
| Primary Light | `#1E4A5E` | Hover states, borders | `bg-slate-800` equivalent |
| Accent Teal | `#00B4A6` | Primary actions, links, highlights | Custom - Phase2 accent |
| Accent Teal Dark | `#008F85` | Hover/active states | Custom |

**Product Category Colours (Canvas Artwork Recipes - Phase2 Pattern):**

| Category | Base Hue | Canvas Recipe | Products |
|----------|----------|---------------|----------|
| Anthelmintics | Emerald/Verdant | `hue: 145, sat: 0.6, light: 0.45` | Albendazole, Fenbendazole, Oxfendazole, Oxyclozanide, Rafoxanide, Closantel Base/Sodium, Triclabendazole, Niclosamide |
| Antiprotozoals | Amber/Gold | `hue: 42, sat: 0.7, light: 0.5` | Halquinol, Niclosamide Piperazine Salt, Toltrazuril, Clorsulon |
| Ectoparasiticides | Ember/Orange | `hue: 22, sat: 0.75, light: 0.48` | Butaphosphon, Nitroxynil, Diiodosalicylic Acid |
| Antibiotics | Deep Blue | `hue: 220, sat: 0.65, light: 0.4` | Enrofloxacin, Praziquantel |
| Other | Dusk Purple | `hue: 265, sat: 0.55, light: 0.42` | Closantel Amino Compound |

**Semantic Colours:**

| Role | Light Mode | Dark Mode (Primary) | Usage |
|------|------------|---------------------|-------|
| Success | `#059669` | `#10B981` | Certifications, approved status |
| Warning | `#D97706` | `#F59E0B` | Pending registrations, alerts |
| Error | `#DC2626` | `#EF4444` | Form validation, failed audits |
| Info | `#0284C7` | `#38BDF8` | Links, secondary actions |
| Surface | `#FFFFFF` | `#0B1D2A` | Card backgrounds, modals |
| Surface Elevated | `#F8FAFC` | `#143044` | Dropdowns, tooltips |
| Border | `#E2E8F0` | `#1E4A5E` | Dividers, input borders |
| Text Primary | `#0F172A` | `#F1F5F9` | Headings, body |
| Text Secondary | `#475569` | `#94A3B8` | Captions, meta |
| Text Muted | `#94A3B8` | `#64748B` | Placeholders, disabled |

### 1.2 Typography

**Font Stack (Phase2 + Web-Safe Fallbacks):**

```css
--font-display: 'Space Grotesk', 'Inter', system-ui, sans-serif;  /* Headlines, hero */
--font-body: 'Inter', system-ui, -apple-system, sans-serif;       /* Body, UI */
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;            /* Labels, codes, data */
--font-numbers: 'Tabular Numbers', 'Inter', monospace;            /* Tables, specs */
```

**Type Scale (Fluid, clamp-based):**

| Token | Mobile | Desktop | Line Height | Letter Spacing | Usage |
|-------|--------|---------|-------------|----------------|-------|
| `--text-display-xl` | `clamp(2.5rem, 5vw, 4.5rem)` | `clamp(3rem, 6vw, 5.5rem)` | 1.05 | -0.02em | Hero H1 |
| `--text-display-lg` | `clamp(2rem, 4vw, 3rem)` | `clamp(2.25rem, 4.5vw, 3.5rem)` | 1.1 | -0.01em | Page H1 |
| `--text-display-md` | `clamp(1.5rem, 3vw, 2.25rem)` | `clamp(1.75rem, 3.5vw, 2.5rem)` | 1.15 | 0 | Section H2 |
| `--text-display-sm` | `clamp(1.25rem, 2.5vw, 1.75rem)` | `clamp(1.375rem, 2.75vw, 1.875rem)` | 1.2 | 0 | Card H3 |
| `--text-body-lg` | `1.125rem` | `1.125rem` | 1.6 | 0 | Lead paragraph |
| `--text-body` | `1rem` | `1rem` | 1.6 | 0 | Body copy |
| `--text-body-sm` | `0.875rem` | `0.875rem` | 1.5 | 0 | Secondary text |
| `--text-caption` | `0.75rem` | `0.75rem` | 1.4 | 0.02em | Meta, labels |
| `--text-mono` | `0.75rem` | `0.75rem` | 1.4 | 0.2em | **Uppercase labels** (Phase2 signature) |
| `--text-code` | `0.8125rem` | `0.8125rem` | 1.5 | 0 | Code, CAS#, specs |

**Phase2 Mono Label Pattern (MANDATORY):**
```css
.mono-label {
  @apply font-mono text-[11px] tracking-[0.2em] uppercase text-text-muted;
}
```
Applied to: Section eyebrows, category badges, folder labels, navigation sub-labels.

### 1.3 Spacing System

**Base Unit:** `4px` (Tailwind default)
**Scale:** `0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`

**Layout Tokens:**
| Token | Value | Usage |
|-------|-------|-------|
| `--space-section` | `clamp(4rem, 8vw, 8rem)` | Vertical section padding |
| `--space-container` | `clamp(1rem, 3vw, 2rem)` | Horizontal container padding |
| `--space-card` | `1.5rem` | Card internal padding |
| `--space-card-gap` | `1.5rem` | Grid gap between cards |
| `--space-component` | `2rem` | Between components in section |

### 1.4 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-none` | `0` | Tables, full-bleed |
| `--radius-sm` | `4px` | Buttons, inputs, badges |
| `--radius-md` | `8px` | Cards (default) |
| `--radius-lg` | `12px` | Modals, dropdowns, GlassFolder |
| `--radius-xl` | `16px` | Hero containers |
| `--radius-full` | `9999px` | Pills, avatars |

### 1.5 Shadows & Glass Effects

**Phase2 Frosted Glass System (Core Identity):**

```css
/* Glass Layer 1 - Subtle (cards, nav) */
.glass-1 {
  background: rgba(20, 48, 68, 0.6);        /* rgba(14, 30, 44, 0.6) dark */
  backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 
    0 1px 3px rgba(0, 0, 0, 0.12),
    0 1px 2px rgba(0, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

/* Glass Layer 2 - Elevated (modals, dropdowns) */
.glass-2 {
  background: rgba(20, 48, 68, 0.8);
  backdrop-filter: blur(24px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    0 4px 24px rgba(0, 0, 0, 0.24),
    0 2px 8px rgba(0, 0, 0, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

/* Glass Layer 3 - Hero/Feature (prominent) */
.glass-3 {
  background: linear-gradient(135deg, 
    rgba(20, 48, 68, 0.9) 0%, 
    rgba(14, 30, 44, 0.7) 100%);
  backdrop-filter: blur(32px) saturate(220%);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow:
    0 8px 48px rgba(0, 0, 0, 0.32),
    0 4px 16px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
```

**Standard Shadows (Non-glass):**
| Token | Value |
|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` |
| `--shadow-md` | `0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)` |
| `--shadow-lg` | `0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)` |
| `--shadow-xl` | `0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)` |

---

## 2. Component Design System

### 2.1 GlassFolder Card (Phase2 Core Component)

**Specification (Ported from Phase2 - `components/ui/glass-folder-cards.tsx`):**

```
┌─────────────────────────────────────────────────────────────────┐
│ GLASSFOLDER CARD                                                 │
├─────────────────────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  CANVAS ARTWORK (16:10 aspect)                            │  │
│  │  - Per-category colour recipe                              │  │
│  │  - Animated noise/dot grid overlay                         │  │
│  │  - Subtle parallax on hover                                │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  FOLDER TAB (top edge)                                    │  │
│  │  - Category label (mono-label)                             │  │
│  │  - Document count badge                                    │  │
│  │  - Accent colour indicator (3px line)                      │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  CONTENT AREA (glass-1)                                    │  │
│  │  - Title (display-sm)                                      │  │
│  │  - Description (body-sm)                                   │  │
│  │  - File list (max 4 visible, "+N more")                    │  │
│  │    Each file: icon, name, type, size, href → PDF           │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  FAN PREVIEW (on hover - Phase2 signature)                │  │
│  │  - 3-4 file cards fan out at 15° intervals                │  │
│  │  - Staggered animation (50ms delay each)                  │  │
│  │  - Each shows: thumbnail, name, CTA                        │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

**Animation Specifications:**

| Animation | Trigger | Duration | Easing | Details |
|-----------|---------|----------|--------|---------|
| `lean` | Hover card | 300ms | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | `rotateX(3deg) rotateY(-3deg) translateY(-8px)` |
| `fan` | Hover card (after lean) | 400ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Stagger 50ms, `rotateZ(±15deg)` |
| `canvas-parallax` | Mouse move | 200ms | `ease-out` | `translate(±2%, ±2%)` |
| `tab-glow` | Hover | 200ms | `ease-out` | Accent line width 3px → 8px |
| `file-reveal` | Fan open | 300ms | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Scale 0.9→1, fade in |

**Accessibility:**
- `prefers-reduced-motion`: Disable lean/fan/parallax, keep instant state change
- Keyboard: Focus ring on card, Enter/Space opens first file
- Screen reader: `aria-label` with folder name + file count

**Siflon Drugs Implementation (4 Folders):**

| Folder | Category | Accent | Canvas Recipe | Documents |
|--------|----------|--------|---------------|-----------|
| 1 | API Technical Dossiers | Ember (`#D97706`) | `hue: 22, sat: 0.75, light: 0.48` | 19 TDS, 19 MSDS, 19 COA = 57 |
| 2 | Regulatory Filings | Deep Blue (`#0284C7`) | `hue: 220, sat: 0.65, light: 0.4` | DMF (US/EDQM/WHO), CEP, Country Reg = ~40 |
| 3 | Quality Certifications | Emerald (`#059669`) | `hue: 145, sat: 0.6, light: 0.45` | WHO-GMP, ISO 9001/14001/45001, Methods = 12 |
| 4 | Corporate Documents | Dusk (`#7C3AED`) | `hue: 265, sat: 0.55, light: 0.42` | Brochure, Quality Policy, Export Cap, Audits = 8 |

---

### 2.2 Product Card (Listing Grid)

```
┌─────────────────────────────────────────────────────────────────┐
│ PRODUCT CARD (GlassFolder variant - clickable)                  │
├─────────────────────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  CANVAS ARTWORK (4:3) - Product-specific recipe           │  │
│  │  - Category colour + molecular motif                       │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  CONTENT (glass-1, p-4)                                    │  │
│  │  ┌─────────────────────────────────────────────────────┐   │  │
│  │  │ [Category Badge]  [WHO-GMP Badge]  [API Grade]      │   │  │
│  │  └─────────────────────────────────────────────────────┘   │  │
│  │  <h3 class="text-display-sm">Oxyclozanide</h3>             │  │
│  │  <p class="text-body-sm text-text-secondary">               │  │
│  │    Anthelmintic • CAS 2277-92-1 • MW 315.68                 │  │
│  │  </p>                                                        │  │
│  │  ┌─────────────────────────────────────────────────────┐   │  │
│  │  │ Assay: ≥98%    |    IP/BP/USP    |    Cattle/Sheep  │   │  │
│  │  └─────────────────────────────────────────────────────┘   │  │
│  │  <button class="btn-ghost mono-label">View Details →</button│  │
│  └───────────────────────────────────────────────────────────┘  │
│  HOVER: Lean + Fan → reveals TDS / MSDS / COA quick links      │
└─────────────────────────────────────────────────────────────────┘
```

**Grid:** 4-col desktop (≥1280px), 2-col tablet (≥768px), 1-col mobile

---

### 2.3 Header & Mega-Dropdown

**Header Structure:**

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ HEADER (glass-1, fixed, z-50)                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│  LOGO          NAV (7 slots)                    PHONE          CTA          │
│  ┌─────┐    Home  About  Products ▼  Quality  Exports  Careers  Contact   │
│  │Siflon│                                                                   │
│  │Drugs │  ▼ PRODUCTS MEGA-DROPDOWN (glass-2, 4-column)                   │
│  └─────┘  ┌──────────┬──────────┬──────────┬──────────┐                  │
│           │Anthelm.  │Antiproto.│Ectoparas.│Antibiot. │  +91-9652636363  │
│           │(8)       │(4)       │(3)       │(2)       │  [Enquire Now]   │
│           ├──────────┴──────────┴──────────┴──────────┤                  │
│           │  [View All Products →]  [Request Sample]   │                  │
│           └────────────────────────────────────────────┘                  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Mega-Dropdown Spec:**
- Width: `min(90vw, 1200px)`
- 4 columns: Category + product list (links to `/products/[slug]`)
- Category header: mono-label + count badge
- Product link: name + CAS# tooltip on hover
- Footer: "View All" + "Request Sample" CTAs
- Animation: Fade + slide down (200ms), stagger items (30ms)
- Close: Click outside, Esc, hover intent (100ms delay)

---

### 2.4 Product Detail Page Components

#### 2.4.1 Specification Table

```
┌─────────────────────────────────────────────────────────────────┐
│ SPECIFICATION TABLE (responsive, horizontal scroll on mobile)   │
├──────────────────┬──────────────────────────────────────────────┤
│ Property         │ Value                                        │
├──────────────────┼──────────────────────────────────────────────┤
│ CAS Number       │ 2277-92-1                                    │
│ Molecular Formula│ C₁₃H₈Cl₂N₂O₂                                 │
│ Molecular Weight │ 315.68 g/mol                                 │
│ Appearance       │ Yellow crystalline powder                    │
│ Solubility       │ Practically insoluble in water; soluble in   │
│                  │ DMSO, methanol, alkaline solutions           │
│ Assay (HPLC)     │ ≥ 98.0%                                      │
│ Water Content    │ ≤ 0.5% (Karl Fischer)                        │
│ Residue on Ign.  │ ≤ 0.1%                                       │
│ Heavy Metals     │ ≤ 20 ppm                                     │
│ Pharmacopoeia    │ IP, BP, USP, EP                              │
│ Therapeutic Class│ Anthelmintic (Salicylanilide)                │
│ Target Species   │ Cattle, Sheep, Goats                         │
│ Dosage Forms     │ Oral suspension, Bolus, Premix               │
│ Withdrawal Period│ Meat: 7 days | Milk: 3 days (cattle)         │
├──────────────────┼──────────────────────────────────────────────┤
│ DMF Status       │ US FDA: ✅ Type II  |  EDQM: ✅ CEP 2023    │
│ WHO-GMP          │ ✅ Certificate #IN/WHO/GMP/2024/00123        │
│ ISO 9001         │ ✅ Certified since 2010                      │
│ ISO 14001        │ ✅ Certified since 2015                      │
│ ISO 45001        │ ✅ Certified since 2020                      │
└──────────────────┴──────────────────────────────────────────────┘
```

#### 2.4.2 Document Access Panel (GlassFolder - Right Column Sticky)

```
┌─────────────────────────────────────────────────────────────────┐
│ DOCUMENT ACCESS (glass-2, sticky top-24)                        │
├─────────────────────────────────────────────────────────────────┤
│  <h4 class="mono-label">Technical Documents</h4>                │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ 📄  TDS - Technical Data Sheet        [Download]  2.1 MB │   │
│  │ 📄  MSDS - Material Safety Data Sheet [Download]  1.8 MB │   │
│  │ 📄  COA - Certificate of Analysis     [Sample]    450 KB │   │
│  │ 📄  Stability Summary                  [Download]  890 KB │   │
│  │ 🔒  DMF Access Request                          [Request] │   │
│  │ 🔒  CEP Certificate                              [View]    │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
│  <div class="divider"></div>                                     │
│                                                                  │
│  <h4 class="mono-label">Quick Enquiry</h4>                      │
│  <form class="enquiry-form">                                     │
│    <input type="hidden" name="product" value="Oxyclozanide" />  │
│    <select name="enquiryType" required>                          │
│      <option value="">Select enquiry type</option>               │
│      <option value="commercial">Commercial Quote</option>        │
│      <option value="technical">Technical Support</option>        │
│      <option value="regulatory">Regulatory/DMF</option>          │
│      <option value="sample">Sample Request</option>              │
│    </select>                                                     │
│    <input name="quantity" placeholder="Annual Qty (kg)" />      │
│    <input name="market" placeholder="Target Market" />          │
│    <textarea name="message" placeholder="Details..."></textarea> │
│    <button type="submit" class="btn-primary w-full">            │
│      Submit Enquiry                                              │
│    </button>                                                     │
│  </form>                                                         │
└─────────────────────────────────────────────────────────────────┘
```

---

### 2.5 Export Interactive Map

**Phase2 Canvas/GSAP Pattern Applied to Exports:**

```
┌─────────────────────────────────────────────────────────────────┐
│ EXPORT MAP (Full-width canvas, 600px height)                    │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  WORLD MAP (Canvas/WebGL - custom projection)            │   │
│  │  • Countries coloured by region (5 region palette)       │   │
│  │  • Registered countries: filled + pulse animation        │   │
│  │  • Pending: outline + dashed pulse                       │   │
│  │  • Hover: Tooltip with country, products, status         │   │
│  │  • Click: Modal with registration details                │   │
│  │  • Legend: Region colours + status icons                 │   │
│  │  • Filter pills: All / Asia / Europe / Africa / ME / AM  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
│  SEARCHABLE MATRIX BELOW (Table + Filters)                      │
│  ┌─────────┬──────────┬────────┬─────────┬─────────┬─────────┐  │
│  │ Country │ Region   │ Status │ Products│ Reg.Date│ Renewal │  │
│  ├─────────┼──────────┼────────┼─────────┼─────────┼─────────┤  │
│  │ Pakistan│ Asia     │ ✅ Reg │ 12      │ 2018    │ 2028    │  │
│  │ Spain   │ Europe   │ ✅ Reg │ 8       │ 2019    │ 2029    │  │
│  │ ...     │ ...      │ ...    │ ...     │ ...     │ ...     │  │
│  └─────────┴──────────┴────────┴─────────┴─────────┴─────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

**Technical:** Canvas 2D or WebGL (Three.js/Deck.gl) for performance. Data from JSON. GSAP for entrance animations.

---

### 2.6 Footer

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ FOOTER (glass-1, pt-16 pb-8)                                                │
├─────────────┬─────────────┬─────────────┬─────────────┬─────────────────────┤
│  COMPANY    │  PRODUCTS   │  QUALITY    │  EXPORTS    │  CONNECT            │
│  ────────    │  ────────   │  ────────   │  ────────   │  ────────          │
│  About Us   │  All APIs   │  Certific.  │  Destinations│  LinkedIn          │
│  Journey    │  Anthelm.   │  Audits     │  Registration│  Twitter/X         │
│  Leadership │  Antiproto. │  Systems    │  Capabilities│  YouTube           │
│  Facilities │  Ectoparas. │  Analytics  │  Enquiry     │  Email             │
│  Group Cos  │  Antibiot.  │  Regulatory │  Distributors│  +91-9652636363    │
│             │             │             │             │                     │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  © 2025 Siflon Drugs. All rights reserved. | Privacy | Terms      │   │
│  │  Subsidiary of Siflon Group (est. 1996) | Site by [Agency]        │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────┴─────────────┴─────────────┴─────────────┴─────────────────────┘
```

---

## 3. Page-Level Design Patterns

### 3.1 Homepage (`/`)

```
SECTIONS (in order):
1. HERO (100vh min, canvas background)
   - H1: "DEVELOPING RESEARCH ALLIANCES TO HELP DRIVE INNOVATION"
   - Subtitle: "World's largest producer of Oxyclozanide. WHO-certified 
     veterinary API manufacturer exporting to 32+ countries."
   - CTA Primary: "Explore Products" → /products
   - CTA Secondary: "Learn About Us" → /about
   - Trust bar (sticky on scroll): 4 metrics with icons

2. MISSION PILLARS (3-column, glass cards)
   - FOR ANIMALS | FOR HEALTH | FOR YOU
   - Icon + mono-label + description

3. VERTICAL INTEGRATION (Interactive horizontal scroll)
   - BACKWARD → CORE → FORWARD
   - Animated connectors, hover detail panels

4. MANUFACTURING EXCELLENCE (2-col: stats + gallery)
   - 350 MT → 1000 MT, WHO-GMP, ISO 9001/14001/45001
   - Facility photos (Anantapur, Kothur)

5. FEATURED PRODUCTS (4 GlassFolder cards)
   - Oxyclozanide (Hero), Albendazole, Toltrazuril, Enrofloxacin
   - Each links to product detail

6. GLOBAL FOOTPRINT (Mini map + "Explore Exports" CTA)

7. QUALITY COMMITMENT (Motto + certifications row)

8. LATEST NEWS (3 cards + "View All")

9. FOOTER
```

### 3.2 About Us (`/about`)

```
SECTIONS:
1. HERO: "About Siflon Drugs" + founding timeline badge
2. COMPANY OVERVIEW (2-col: text + founder photo)
3. JOURNEY TIMELINE (GSAP scroll-triggered)
   - 1996 Group | 1999 Drugs | 2000 WHO | 2010 Backward | 2020 Forward | 2025 1000MT
4. VERTICAL INTEGRATION DIAGRAM (Interactive SVG/Canvas)
   - Click each layer → detail modal
5. LEADERSHIP (Grid - NEW content needed)
6. FACILITIES GALLERY (Masonry, lightbox)
7. GROUP COMPANIES (6 cards linking to Siflon Group site)
```

### 3.3 Products Listing (`/products`)

```
LAYOUT: Sidebar (280px) + Grid (1fr)

SIDEBAR (sticky):
- Search input (debounced 300ms)
- Category multi-select (Anthelmintics, Antiprotozoals, etc.)
- Therapeutic class filter
- Certification filter (WHO-GMP, ISO, CEP, DMF)
- Sort dropdown (Name, CAS, MW, Launch)
- "Request Sample" sticky CTA at bottom

GRID:
- 4-col desktop, 2-col tablet, 1-col mobile
- Product Cards (GlassFolder variant)
- Infinite scroll or pagination (20/page)
- Empty state: "No products match filters"

HEADER AREA:
- H1 + subtitle
- View toggle: Grid / List / Table
- Results count
```

### 3.4 Product Detail (`/products/[slug]`)

```
LAYOUT: 70/30 Split (Left: Content, Right: Sticky Panel)

LEFT COLUMN (max-w-4xl):
1. HERO: Canvas artwork + breadcrumb + badges
2. CHEMICAL STRUCTURE VIEWER (Interactive - Ketcher/SMILES Drawer)
3. SPECIFICATION TABLE (Full width, collapsible sections)
4. REGULATORY & COMPLIANCE (Grid of certifications)
5. TECHNICAL DOCUMENTS (GlassFolder - 6 documents)
6. APPLICATIONS & SYNERGIES (Combination products)
7. RELATED PRODUCTS (3-card carousel)

RIGHT COLUMN (Sticky, w-80):
1. QUICK ENQUIRY FORM (Product pre-filled)
2. DOCUMENT ACCESS PANEL (TDS, MSDS, COA, DMF, CEP)
3. MANUFACTURING INFO (Site, Capacity, Lead time)
4. EXPORT MARKETS (Countries where registered)
5. SHARE / PRINT / DOWNLOAD SPECS
```

### 3.5 Quality (`/quality`)

```
SECTIONS:
1. HERO: "Quality Assurance & Regulatory Compliance"
2. QUALITY POLICY (Full text, formatted)
3. CERTIFICATIONS GRID (6 GlassFolder cards)
   - Each: Certificate preview, validity, download
4. QUALITY SYSTEMS (Accordion: QMS, Change Control, CAPA, Vendor, Stability, Data Integrity)
5. ANALYTICAL CAPABILITIES (Table: Instrument, Count, Capability, Standards)
6. REGULATORY AFFAIRS (Process flow diagram)
7. AUDIT HISTORY (Timeline - last 5 years)
```

### 3.6 Exports (`/exports`)

```
SECTIONS:
1. HERO: "Global Reach" + metric bar (32 countries, 5 regions, 19 products)
2. INTERACTIVE MAP (Full-width canvas)
3. EXPORT DESTINATIONS TABLE (Corrected geography, sortable, searchable)
4. EXPORT CAPABILITIES (4-column: Regulatory, Logistics, Terms, Payment)
5. COUNTRY REGISTRATION MATRIX (Searchable Product × Country)
6. EXPORT ENQUIRY FORM (Region-routed)
```

### 3.7 Careers (`/careers`) - **Security-Hardened**

```
SECTIONS:
1. HERO: "Careers at Siflon Drugs" + "Quality is our strength"
2. WHY SIFLON (4 value cards)
3. CURRENT OPENINGS (CMS-driven, filterable)
   - Job Card: Title, Location, Dept, Type, Date, [Apply]
   - Pagination/Load more
4. DEPARTMENTS (8 cards with role counts)
5. LIFE AT SIFLON (Testimonials carousel, photos)
6. APPLICATION PROCESS (5-step visual)
7. SPECULATIVE APPLICATION (Form)
```

**Security Requirements (Non-Negotiable):**
- No external iframes without security review
- Form: Honeypot + rate limit (5/min/IP) + CSRF token
- CSP Headers: `script-src 'self'; frame-ancestors 'none';`
- Content: Static or CMS-sanitized only
- Regular vulnerability scans (weekly)
- Access logging to SIEM

### 3.8 Contact (`/contact`)

```
SECTIONS:
1. HERO: "Get in Touch"
2. SALES ENQUIRY (Primary - prominent phone, routed form)
3. TECHNICAL SUPPORT (Dedicated email, document requests, PV reporting)
4. GLOBAL OFFICES (3 cards: Corporate, Anantapur, Kothur - maps)
5. BUSINESS DEVELOPMENT (Partnership types + form)
6. GENERAL ENQUIRY (Category dropdown)
```

### 3.9 Resources (`/resources`) - **Phase2 Pattern**

```
HERO: "Documents & Publications" + subtitle

GLASSFOLDER GRID (2x2 desktop, 1x4 mobile):
┌─────────────────────┬─────────────────────┐
│ API Technical       │ Regulatory Filings  │
│ Dossiers (ember)    │ (deep blue)         │
│ 57 documents        │ ~40 documents       │
├─────────────────────┼─────────────────────┤
│ Quality Certs       │ Corporate Docs      │
│ (emerald)           │ (dusk)              │
│ 12 documents        │ 8 documents         │
└─────────────────────┴─────────────────────┘
```

---

## 4. Motion & Interaction Design

### 4.1 Animation Principles (Phase2-Inspired)

| Principle | Implementation |
|-----------|----------------|
| **Purposeful** | Every animation communicates state change or hierarchy |
| **Performant** | Transform/opacity only; `will-change` on animated elements; GPU layers |
| **Respectful** | `prefers-reduced-motion` disables all non-essential motion |
| **Staggered** | 30-50ms stagger for lists/grids (max 300ms total cascade) |
| **Interruptible** | CSS transitions over JS animations where possible |

### 4.2 Key Animations Inventory

| Animation | Component | Trigger | Duration | Reduced Motion |
|-----------|-----------|---------|----------|----------------|
| Page enter | All pages | Load | 400ms | Instant |
| Section reveal | All sections | Scroll (IntersectionObserver) | 600ms | Instant |
| Stagger children | Grids, lists | Parent reveal | 50ms/item | None |
| GlassFolder lean | GlassFolder | Hover | 300ms | Disabled |
| GlassFolder fan | GlassFolder | Hover (delayed) | 400ms | Disabled |
| Canvas parallax | Canvas artwork | Mousemove | 200ms | Disabled |
| Mega-dropdown | Header | Hover/Focus | 200ms | Instant |
| Button press | Buttons | Active | 100ms | Instant |
| Form validation | Forms | Blur/Submit | 200ms | Instant |
| Modal open | Modals | Click | 250ms | 100ms |
| Toast/alert | Notifications | Trigger | 300ms | Instant |
| Map pulse | Export map | Loop (registered) | 2000ms | Disabled |
| Number count-up | Hero metrics | Scroll into view | 1500ms | Instant final value |

### 4.3 Scroll Experience (Lenis + GSAP)

```javascript
// Lenis smooth scroll (Phase2 pattern)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
});

// GSAP ScrollTrigger for reveal animations
gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.from(el, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      once: true,
    },
  });
});
```

---

## 5. Responsive Breakpoints

| Breakpoint | Token | Width | Columns | Key Changes |
|------------|-------|-------|---------|-------------|
| Mobile | `sm` | ≥640px | 4 | Base styles |
| Tablet | `md` | ≥768px | 8 | 2-col grids, sidebar collapsible |
| Desktop | `lg` | ≥1024px | 12 | Full sidebar, 3-4 col grids |
| Large Desktop | `xl` | ≥1280px | 12 | Max container 1280px |
| Ultra-wide | `2xl` | ≥1536px | 12 | Max container 1440px |

**Container Max-Widths:**
- Content pages: `1200px` (75rem)
- Product detail: `1400px` (87.5rem) for 70/30 split
- Full-width sections: `100vw` (map, hero)

---

## 6. Accessibility (WCAG 2.1 AA Target)

### 6.1 Checklist

| Criterion | Implementation |
|-----------|----------------|
| **1.1.1 Non-text Content** | All images: `alt` text; Canvas: `aria-label` + text fallback; Icons: `aria-hidden` + text |
| **1.3.1 Info & Relationships** | Semantic HTML5; Heading hierarchy (h1→h6); `label` for inputs; `fieldset`/`legend` |
| **1.4.3 Contrast (Minimum)** | All text ≥ 4.5:1; Large text ≥ 3:1; UI components ≥ 3:1; Tested in both themes |
| **1.4.4 Resize Text** | Rem-based sizing; No horizontal scroll at 200% zoom; Container queries |
| **2.1.1 Keyboard** | All interactive: focusable, operable; Skip link; Focus order logical |
| **2.1.2 No Keyboard Trap** | Modals: trap focus, Esc closes; Dropdowns: Esc closes |
| **2.4.3 Focus Order** | Visual = DOM order; `tabindex` only where needed |
| **2.4.7 Focus Visible** | `:focus-visible` ring: `2px solid var(--accent-teal)`, `offset: 2px` |
| **2.5.3 Label in Name** | Button/Link text = accessible name; `aria-label` where icon-only |
| **3.2.1 On Focus** | No auto-submit/nav on focus; Predictable |
| **3.3.2 Labels/Instructions** | All inputs: visible label + `aria-describedby` for help/error |

### 6.2 Focus Ring System

```css
:focus-visible {
  outline: none;
  ring: 2px;
  ring-color: var(--accent-teal);
  ring-offset: 2px;
  ring-offset-color: var(--surface);
}

/* Dark mode adjustment */
@media (prefers-color-scheme: dark) {
  :focus-visible {
    ring-offset-color: var(--primary-dark);
  }
}
```

### 6.3 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 7. SEO & GEO Technical Schema

### 7.1 JSON-LD by Page Type

| Page | Schema Types | Key Properties |
|------|-------------|----------------|
| Homepage | `Organization`, `WebSite`, `WebPage` | `name`, `url`, `logo`, `sameAs[]`, `contactPoint`, `foundingDate`, `foundingLocation`, `numberOfEmployees` |
| Product Listing | `ItemList`, `Product` (×19) | `itemListElement` → `ListItem` → `Product` |
| Product Detail | `Product`, `Drug`, `Offer` | `name`, `description`, `sku` (CAS), `mpn`, `brand`, `category`, `additionalProperty[]` (specs), `offers` (enquiry), `manufacturer` |
| Quality | `Organization`, `WebPage`, `Certification` | `hasCredential`, `certification`, `audit` |
| Exports | `Organization`, `Service`, `GeoCoordinates` | `areaServed[]`, `availableChannel`, `serviceArea` |
| Careers | `Organization`, `JobPosting` (per job) | `hiringOrganization`, `jobLocation`, `baseSalary`, `employmentType`, `datePosted`, `validThrough` |
| News | `NewsArticle`, `BlogPosting` | `headline`, `datePublished`, `author`, `publisher`, `image`, `articleSection` |
| Resources | `WebPage`, `DataCatalog` | `dataset` → `DataDownload` (each file) |

### 7.2 Meta Tags (Per Page)

```typescript
// Generated via Next.js Metadata API
export const metadata: Metadata = {
  title: { template: '%s | Siflon Drugs', default: 'Siflon Drugs - Veterinary API Manufacturer' },
  description: 'WHO-certified veterinary API manufacturer. World\'s largest producer of Oxyclozanide. 19 APIs exported to 32+ countries.',
  keywords: ['veterinary API', 'Oxyclozanide', 'anthelmintic', 'WHO-GMP', 'animal health', 'pharmaceutical ingredients'],
  authors: [{ name: 'Siflon Drugs' }],
  creator: 'Siflon Drugs',
  publisher: 'Siflon Drugs',
  robots: 'index, follow',
  openGraph: { type: 'website', locale: 'en_IN', siteName: 'Siflon Drugs' },
  twitter: { card: 'summary_large_image', site: '@siflondrugs' },
  verification: { google: '...', bing: '...' },
};
```

---

## 8. Competitor Pattern Extraction Summary

### 8.1 From Pfizer (Pharma Leader) - HIGH IMPACT
| Pattern | Siflon Adoption |
|---------|-----------------|
| Deep product pages with specs/TDS/MSDS/COA | **ADOPT** - Core B2B requirement |
| DMF/CEP access request flows | **ADOPT** - Regulatory buyers need this |
| Structured data on every product | **ADOPT** - SEO/GEO critical |
| Global navigation with region selector | **ADAPT** - Simplified for 32 countries |
| Pharmacovigilance reporting | **ADOPT** - Compliance requirement |

### 8.2 From Sun Pharma (Indian Peer) - HIGH IMPACT
| Pattern | Siflon Adoption |
|---------|-----------------|
| Export-focused architecture | **ADOPT** - Core positioning |
| Certification showcase (WHO-GMP front) | **ADOPT** - Trust signal |
| Multi-site/franchise navigation | **ADAPT** - Siflon Vet Pharma link |
| Regional language support | **DEFER** - Phase 2 (English only v1) |

### 8.3 From Cipla (Indian Peer) - MEDIUM IMPACT
| Pattern | Siflon Adoption |
|---------|-----------------|
| Product finder with therapeutic filters | **ADOPT** - Enhanced in mega-dropdown |
| Regulatory transparency (DMF status per product) | **ADOPT** - In product detail |
| Sustainability/ESG section | **DEFER** - Phase 2 |

### 8.4 From Reliance (Conglomerate) - MEDIUM IMPACT
| Pattern | Siflon Adoption |
|---------|-----------------|
| Vertical integration storytelling | **ADOPT** - Core differentiator |
| Multi-business navigation | **ADAPT** - Group companies footer link |
| Scale metrics in hero | **ADOPT** - 350→1000 MT, 32 countries |

### 8.5 From Dr. Reddy's (API Peer) - LOW IMPACT
| Pattern | Siflon Adoption |
|---------|-----------------|
| API-specific technical documentation | **ADOPT** - Already in scope |
| Investor relations depth | **NOT NEEDED** - Private company |

---

## 9. Design Tokens Export (For Implementation)

### 9.1 Tailwind v4 Config (`@theme` in CSS)

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-primary-950: #0B1D2A;
  --color-primary-900: #143044;
  --color-primary-800: #1E4A5E;
  --color-primary-700: #285E78;
  --color-accent-teal: #00B4A6;
  --color-accent-teal-dark: #008F85;
  --color-emerald: #059669;
  --color-amber: #D97706;
  --color-ember: #EA580C;
  --color-deep-blue: #0284C7;
  --color-dusk: #7C3AED;
  
  /* Semantic */
  --color-surface: #FFFFFF;
  --color-surface-elevated: #F8FAFC;
  --color-border: #E2E8F0;
  --color-text-primary: #0F172A;
  --color-text-secondary: #475569;
  --color-text-muted: #94A3B8;
  
  /* Dark mode overrides (via .dark or media query) */
  @media (prefers-color-scheme: dark) {
    :root {
      --color-surface: #0B1D2A;
      --color-surface-elevated: #143044;
      --color-border: #1E4A5E;
      --color-text-primary: #F1F5F9;
      --color-text-secondary: #94A3B8;
      --color-text-muted: #64748B;
    }
  }
  
  /* Fonts */
  --font-display: "Space Grotesk", "Inter", system-ui, sans-serif;
  --font-body: "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", "Fira Code", monospace;
  
  /* Spacing */
  --space-section: clamp(4rem, 8vw, 8rem);
  --space-container: clamp(1rem, 3vw, 2rem);
  --space-card: 1.5rem;
  --space-card-gap: 1.5rem;
  
  /* Radius */
  --radius-card: 8px;
  --radius-glass: 12px;
  --radius-hero: 16px;
  
  /* Shadows */
  --shadow-glass-1: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.05);
  --shadow-glass-2: 0 4px 24px rgba(0,0,0,0.24), 0 2px 8px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.08);
  --shadow-glass-3: 0 8px 48px rgba(0,0,0,0.32), 0 4px 16px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1);
  
  /* Animations */
  --animate-lean: lean 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --animate-fan: fan 400ms cubic-bezier(0.16, 1, 0.3, 1);
  --animate-reveal: reveal 800ms power3.out;
  
  @keyframes lean {
    to { transform: rotateX(3deg) rotateY(-3deg) translateY(-8px); }
  }
  @keyframes fan {
    from { transform: rotateZ(0) scale(0.9); opacity: 0; }
    to { transform: rotateZ(var(--fan-angle)) scale(1); opacity: 1; }
  }
  @keyframes reveal {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }
}
```

### 9.2 CSS Custom Properties (Runtime)

```css
:root {
  /* Glass System */
  --glass-bg-1: rgba(20, 48, 68, 0.6);
  --glass-bg-2: rgba(20, 48, 68, 0.8);
  --glass-bg-3: linear-gradient(135deg, rgba(20, 48, 68, 0.9), rgba(14, 30, 44, 0.7));
  --glass-blur-1: blur(16px) saturate(180%);
  --glass-blur-2: blur(24px) saturate(200%);
  --glass-blur-3: blur(32px) saturate(220%);
  --glass-border-1: rgba(255, 255, 255, 0.08);
  --glass-border-2: rgba(255, 255, 255, 0.12);
  --glass-border-3: rgba(255, 255, 255, 0.15);
  
  /* Product Category Hues (for canvas recipes) */
  --hue-anthelmintic: 145;
  --hue-antiprotozoal: 42;
  --hue-ectoparasiticide: 22;
  --hue-antibiotic: 220;
  --hue-other: 265;
}
```

---

## 10. Implementation Priority Matrix

| Component | Phase | Effort | Dependencies | Risk |
|-----------|-------|--------|--------------|------|
| Design Tokens (Tailwind v4) | 0 | Low | None | Low |
| GlassFolder Core Component | 0 | High | Canvas recipes, animations | Medium |
| Header + Mega-Dropdown | 0 | Medium | GlassFolder, product data | Low |
| Footer | 0 | Low | None | Low |
| Homepage Sections | 1 | High | GlassFolder, canvas, Lenis/GSAP | Medium |
| Products Listing + Filters | 1 | High | Product data, search index | Medium |
| Product Detail Template | 1 | High | Spec data, document URLs, structure viewer | High |
| Quality Page | 1 | Medium | Certification assets | Low |
| Resources (4 GlassFolders) | 1 | Medium | Document inventory, PDFs | Low |
| Exports Map | 2 | High | GeoJSON, registration data | High |
| About Us Timeline/Diagram | 2 | Medium | Content, illustrations | Medium |
| Contact Forms | 2 | Low | Form handling, routing | Low |
| News Section | 3 | Medium | CMS decision | Medium |
| **Careers (Secure)** | 3 | **High** | **Security review, CMS, ATS** | **Critical** |
| Accessibility Audit | 3 | Medium | axe-core, manual testing | Medium |
| Performance Optimization | 4 | Medium | Lighthouse CI, bundle analysis | Medium |

---

## 11. Open Design Decisions (Stakeholder Input Needed)

| Decision | Options | Recommendation |
|----------|---------|----------------|
| **CMS for News/Careers** | Contentful / Sanity / Static MDX / WordPress Headless | Sanity (structured, real-time, good DX) |
| **Chemical Structure Viewer** | Ketcher / SMILES Drawer / Custom Canvas / Static SVG | Ketcher (open-source, interactive, React) |
| **Export Map Tech** | Canvas 2D / Deck.gl / MapLibre / Simple SVG | Deck.gl (WebGL, performant, data-driven) |
| **Form Backend** | Netlify Forms / Formspree / Custom API / HubSpot | Custom API (control, routing, GDPR) |
| **Search/Filter Index** | Algolia / Meilisearch / Next.js Static / Fuse.js | Meilisearch (self-hosted, fast, typo-tolerant) |
| **Analytics** | GA4 + GTM / Plausible / Matomo / Custom | GA4 + Plausible (privacy-friendly dual) |
| **Multi-language v1** | English only / +Hindi / +Spanish / +Portuguese | English only (v1), i18n-ready architecture |
| **DMF/CEP Gating** | Open / Email-gate / Account-gate / NDA-gate | Email-gate (balance access + lead capture) |

---

## 12. Quality Gates (Definition of Done)

### Visual Regression
- [ ] All pages match Figma/design specs at 320px, 768px, 1024px, 1440px
- [ ] GlassFolder animations smooth at 60fps (no layout shift)
- [ ] Canvas artwork renders correctly in all browsers
- [ ] Dark/light mode (if implemented) consistent

### Accessibility
- [ ] axe-core: 0 violations (AA)
- [ ] Keyboard navigation: Full site operable
- [ ] Screen reader: NVDA/JAWS tested on key flows
- [ ] Colour contrast: All text ≥ 4.5:1
- [ ] Focus indicators: Visible on all interactive elements

### Performance
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90, SEO ≥ 90
- [ ] Core Web Vitals: LCP < 2.5s, INP < 200ms, CLS < 0.1
- [ ] Bundle: < 170kB First Load JS (per phase2)
- [ ] Images: WebP/AVIF, responsive, lazy-loaded

### Security (Careers Critical)
- [ ] CSP headers deployed
- [ ] Forms: CSRF, rate limit, honeypot, sanitization
- [ ] No external scripts without review
- [ ] Dependency scan: 0 critical/high vulnerabilities
- [ ] Penetration test (careers focus)

### SEO/GEO
- [ ] JSON-LD validates (Google Rich Results Test)
- [ ] Sitemap.xml auto-generated, < 50k URLs
- [ ] Robots.txt correct
- [ ] Meta tags: unique per page, optimal length
- [ ] Canonical URLs correct
- [ ] Hreflang ready (even if English only)

---

## Appendix: Phase2 Design System Reference

**Source:** `C:\Users\uniqu\Downloads\wetransfer_siflon_2026-10-31_0646\website\siflon-phase2-design-system\`

**Key Files Ported:**
- `components/ui/glass-folder-cards.tsx` → Core GlassFolder component (874 lines)
- `app/resources/page.tsx` → 4-folder grid implementation reference
- `data/resources.ts` → Resource categories + document types
- `lib/canvas-artwork.ts` → Canvas generation recipes (port to Siflon Drugs categories)
- `lib/animations.ts` → Lean/fan/parallax animation utilities
- `components/ui/mono-label.tsx` → Mono label component
- `components/ui/frosted-glass.tsx` → Glass layer components

**Colour Recipes (Phase2 → Siflon Drugs Mapping):**
| Phase2 Folder | Phase2 Recipe | Siflon Drugs Folder | New Recipe |
|---------------|---------------|---------------------|------------|
| Pharma | Aurora (blue-green) | API Technical Dossiers | Ember (warm, technical) |
| Drugs | Ember (dark) | Regulatory Filings | Deep Blue (regulatory trust) |
| Polymers | Verdant (green) | Quality Certifications | Emerald (quality/growth) |
| Corporate | Dusk (dark) | Corporate Documents | Dusk (corporate/authority) |

---

**Document Status:** DRAFT - Awaiting stakeholder review on open decisions (Section 11)
**Next Deliverable:** TECHNICAL_PLAN.md (Implementation architecture, stack, data models, APIs)