# Component Inventory for Siflon Drugs Website

**Document:** COMPONENT-INVENTORY.md  
**Generated:** 2026-12-03  
**Status:** Design Specification — Ready for Engineering

---

## Component Catalog

This inventory catalogs all reusable UI components with states, variants, and accessibility requirements.

---

## 1. Navigation

### 1.1 Main Navigation

**Purpose:** Global site navigation

**Desktop Variant:**
```
┌──────────────────────────────────────────┐
│  Logo | Home About Products Quality Contact │
│                                   Contact |
└──────────────────────────────────────────┘
```

**Mobile Variant:**
```
┌──────────────────────────────────────────┐
│  Logo                ☰ (hamburger)        │
└──────────────────────────────────────────┘
```
- Hamburger opens slide-in overlay
- Current page indicator: underline 2px solid accent-teal
- Close on ESC key

**States:**

| State | Appearance | Focus |
|-------|------------|-------|
| Default | Text: text-text-primary | - |
| Hover | Text: text-accent-teal | - |
| Active | Underline: 2px solid accent-teal | - |
| Current Page | Bold + underline | - |
| Focus | Ring: 2px solid #00B4A6 | - |

**Accessibility:**
- `role="navigation"` with `aria-label="Main navigation"`
- Hamburger: `aria-expanded="false"` → `"true"` on open
- Skip link: "Skip to main content" before nav

**Animation:** Tab glow 200ms

---

### 1.2 Dropdown Menu (Products)

**Purpose:** Product category navigation

**Desktop Behavior:**
- Hover reveals dropdown (200ms ease-in)
- 5 category items with product counts

**Mobile Behavior:**
- Tap opens full-screen overlay
- Single column scroll list

**States:**

| State | Appearance | Interaction |
|-------|------------|-------------|
| Closed | Hidden | Hover (desktop) / Tap (mobile) |
| Open | Visible, glass overlay | Tap outside to close |
| Item Hover | Background: bg-accent-teal/10 | - |

**Animation:**
- Open: Fan 400ms with 50ms stagger
- Close: Reverse fan

---

### 1.3 Breadcrumb

**Purpose:** Page hierarchy indicator

**Pattern:**
```
Home > Products > Product Name
```

**Variants:**

| Variant | Separator | Color |
|---------|-----------|-------|
| Default | `>` (Chevron) | text-text-muted |
| Current | Bold, no separator | text-text-primary |

**Accessibility:**
- `aria-label="Breadcrumb"`
- Current page: `aria-current="page"`

---

### 1.4 Hamburger Menu

**Purpose:** Mobile navigation toggle

**States:**

| State | Lines | Animation |
|-------|-------|-----------|
| Default | 3 stacked lines | - |
| Open (X) | Cross (top/bottom rotate, middle fade) | 300ms |
| Loading | Lines pulse | 1500ms infinite |

**Accessibility:**
- `aria-label="Toggle navigation menu"`
- `aria-expanded` attribute
- ESC closes menu

---

## 2. Cards

### 2.1 Product Card

**Purpose:** Display product information in grids

**Structure:**
```
┌──────────────────────────────────┐
│  ┌────────────────────────────┐ │
│  │ Image: 280x280px           │ │
│  └────────────────────────────┘ │
│  Title: Product name            │
│  Tag: Category badge            │
│  Button: "View Details" → link  │
└──────────────────────────────────┘
```

**States:**

| State | Background | Border | Shadow | Transform |
|-------|------------|--------|--------|-----------|
| Default | glass-1 | border-border | shadow-md | - |
| Hover | glass-2 | - | shadow-lg | translateY(-2px) |
| Active | glass-1 | - | shadow-md | scale(0.95) |
| Focus | - | Ring 2px #00B4A6 | - | - |

**Animations:**
- Hover: Lean 300ms
- Focus: Ring 200ms

**Accessibility:**
- `<article>` with `role="listitem"`
- Link focus trap on tab

---

### 2.2 Certification Card

**Purpose:** Display ISO/WHO certificates

**Structure:**
```
┌──────────────────────────────────┐
│  Icon: Certificate type          │
│  Title: Name (e.g., "ISO 9001")  │
│  Status: Valid until [date]      │
│  Button: "Download"              │
└──────────────────────────────────┘
```

**States:** Same as Product Card with glass-1 background

---

### 2.3 News/Card Blog Card

**Purpose:** Display articles in grid

**Structure:**
```
┌──────────────────────────────────┐
│  Image: 640x360px                │
│  Category tag                    │
│  H3: Title                       │
│  Date: Month Day, Year           │
│  Excerpt: 2-3 lines              │
│  "Read More" → link              │
└──────────────────────────────────┘
```

**States:** Same as Product Card

---

### 2.4 Leadership Card

**Purpose:** Display team member information

**Structure:**
```
┌──────────────────────────────────┐
│  Image: Circular, 120x120px      │
│  H3: Name                        │
│  Role: Job title                 │
│  Bio: 3-4 sentences              │
└──────────────────────────────────┘
```

**States:**
- Default: glass-1 background
- Hover: shadow-lg, translateY(-2px)

---

## 3. Forms

### 3.1 Contact Form

**Purpose:** General inquiry submission

**Fields (in order top to bottom):**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Name | Text | ✅ | Min 2 chars |
| Email | Email | ✅ | Email format |
| Phone | Tel | ❌ | Indian format regex |
| Subject | Select | ✅ | "Sales" "Technical" "Export" |
| Message | Textarea | ✅ | Min 20 chars |

**Layout:**
- Desktop: 2 columns (Name/Email | Phone/Subject | Message full width)
- Mobile: 1 column

**Security Features:**
- Honeypot field (hidden by CSS)
- Rate limit: 5/min/IP
- CSRF token

**States:**

| State | Submit Button |
|-------|---------------|
| Default | bg-accent-teal, text-white |
| Hover | bg-accent-teal-dark, text-white |
| Loading | Spinner + "Sending..." |
| Success | ✓ Green check, "Message sent" |
| Error | bg-red-500, error message below |

**Accessibility:**
- Labels associated with inputs via `for`/`id`
- ARIA live region for success/error messages
- `aria-invalid` on validation errors

---

### 3.2 Careers Application Form

**Purpose:** Job application submission

**Fields:**

| Field | Type | Required |
|-------|------|----------|
| Name | Text | ✅ |
| Email | Email | ✅ |
| Phone | Tel | ✅ |
| Resume | File | ✅ |
| Cover Letter | Textarea | ❌ |
| Portfolio Link | URL | ❌ |

**Layout:** Single column (mobile-first)

**States:** Same as Contact Form

---

## 4. Buttons

### 4.1 Primary Button

**Purpose:** Main call-to-action

**Style:**
```css
background: bg-accent-teal;
color: text-white;
padding: px-4 py-2;
border-radius: rounded-md;
transition: 300ms ease-out;
```

**Variants:**

| Variant | Usage |
|---------|-------|
| Default | Main CTA |
| Large | Hero section |
| Icon | Icon + text |

**States:**

| State | Background | Text | Transform |
|-------|------------|------|-----------|
| Default | bg-accent-teal | text-white | - |
| Hover | bg-accent-teal-dark | text-white | - |
| Active | - | - | scale(0.95) |
| Focus | - | - | Ring 2px #00B4A6 |
| Disabled | bg-gray-300 | text-gray-500 | - |

---

### 4.2 Secondary Button

**Purpose:** Secondary action

**Style:**
```css
background: transparent;
color: text-accent-teal;
border: 1px solid border;
padding: px-4 py-2;
border-radius: rounded-md;
```

**States:**

| State | Background | Text | Border |
|-------|------------|------|--------|
| Default | transparent | text-accent-teal | border |
| Hover | bg-accent-teal | text-white | accent-teal |
| Active | - | - | scale(0.95) |

---

### 4.3 Ghost Button

**Purpose:** Text-only links that look like buttons

**Style:**
```css
background: transparent;
color: text-accent-teal;
padding: 0;
font: text-sm;
```

**Example:** "View All Products" link

---

## 5. Inputs

### 5.1 Text Input

**Purpose:** Single-line text entry

**Style:**
```css
height: 40px;
padding: px-3;
border: 1px solid border;
border-radius: rounded-md;
background: bg-white;
```

**States:**

| State | Border | Shadow | Background |
|-------|--------|--------|------------|
| Default | border-border | - | bg-white |
| Focus | 2px solid accent-teal | shadow-sm | bg-white |
| Error | 2px solid red-500 | - | bg-white |

**Accessibility:**
- `aria-describedby` for helper text
- `aria-invalid` on error

---

### 5.2 Select Dropdown

**Purpose:** Value selection

**Style:** Same as text input with dropdown arrow

**Variants:**

| Variant | Width | Option Max Height |
|---------|-------|-------------------|
| Auto | Content-based | 240px scroll |
| Fixed | 240px | 240px scroll |

---

### 5.3 Textarea

**Purpose:** Multi-line text entry

**Style:**
```css
min-height: 120px;
padding: px-3 py-2;
resize: vertical;
```

**States:** Same as text input

---

## 6. Tags & Badges

### 6.1 Category Tag

**Purpose:** Identify product category

**Style:**
```css
display: inline-block;
padding: px-2 py-0.5;
font-size: 12px;
font-family: font-mono;
border-radius: 9999px;
```

**Colors (Pending P7):**

| Category | Background | Text |
|----------|------------|------|
| Anthelmintics | bg-emerald-100 | text-emerald-700 |
| Antiprotozoals | bg-amber-100 | text-amber-700 |
| Ectoparasiticides | bg-red-100 | text-red-700 |
| Antibiotics | bg-blue-100 | text-blue-700 |
| Other | bg-purple-100 | text-purple-700 |

---

### 6.2 Status Badge

**Variants:**

| Status | Color |
|--------|-------|
| New | bg-green-100 / text-green-700 |
| Featured | bg-teal-100 / text-teal-700 |
| Coming Soon | bg-gray-100 / text-gray-700 |

---

## 7. Feedback Components

### 7.1 Toast Notification

**Purpose:** Temporary success/error messages

**Position:** Top-right corner, stack vertically

**Variants:**

| Type | Background | Icon |
|------|------------|------|
| Success | bg-green-50 | ✓ |
| Error | bg-red-50 | ✗ |
| Warning | bg-amber-50 | ⚠ |
| Info | bg-blue-50 | ℹ |

**Animation:** Fade in 200ms, auto-dismiss after 5s

**Accessibility:**
- `role="alert"`
- `aria-live="polite"`

---

### 7.2 Modal Dialog

**Purpose:** Overlay content (e.g., download form)

**Style:**
- Background: glass-2 (blur 24px)
- Max-width: 500px
- Border-radius: rounded-lg

**States:**

| State | Background | Transform |
|-------|------------|-----------|
| Closed | - | scale(0.95) |
| Open | glass-2 | scale(1) |

**Close Options:**
- X button top-right
- ESC key
- Click outside (overlay)

**Animation:** Fade + scale 300ms

---

## 8. Data Display

### 8.1 Table

**Purpose:** Display product specs, certifications

**Style:**
```css
width: 100%;
border-collapse: collapse;
font-size: 14px;
```

**Row States:**

| State | Background |
|-------|------------|
| Default | bg-white |
| Hover | bg-gray-50 |
| Selected | bg-accent-teal/10 |

**Header:**
```css
background: bg-primary-mid;
font-weight: 600;
 border-bottom: 2px solid border;
```

---

### 8.2 Stats Band

**Purpose:** Key metrics display

**Layout (3 columns on desktop):**
```
┌─────────┐  ┌─────────┐  ┌─────────┐
│  Value  │  │  Value  │  │  Value  │
│  Label  │  │  Label  │  │  Label  │
└─────────┘  └─────────┘  └─────────┘
```

**Style:**
- Background: `bg-primary-mid`
- Icons: 24x24px, accent-teal
- Numbers: Display font, 2rem

---

## 9. Media Components

### 9.1 Image Gallery

**Purpose:** Facility photos, product images

**Layout:** Grid with gaps

**Desktop:** 3-4 columns
**Tablet:** 2 columns
**Mobile:** 1 column

**Lightbox:** Click to enlarge, navigation arrows, ESC close

---

### 9.2 Map Component

**Purpose:** Export regions display

**Initial State:** Static SVG (T2 default)

**Interactive State (if T2 upgraded):**
- Click country to filter products
- Tooltip on hover

**Controls:**
- Legend toggle
- Full-screen button

---

## 10. Utility Components

### 10.1 Loader

**Purpose:** Page loading state

**Types:**
- Spinner (circular, 24px)
- Progress bar (top of page)
- Skeleton (content placeholder)

**Animation:** Rotate 1s linear infinite

---

### 10.2 Pagination

**Purpose:** Navigate multi-page content

**Pattern:**
```
« Prev 1 2 3 4 5 Next »
```

**Active:** bg-accent-teal, text-white
**Hover:** bg-gray-100

---

### 10.3 Search Results

**Purpose:** Product search (T3: Fuse.js default)

**Empty State:**
```
┌──────────────────────────────────┐
│  🔍 No results found            │
│                                    │
│  Try:                            │
│  • Check spelling                │
│  • Use broader terms             │
└──────────────────────────────────┘
```

**Item Result:**
```
┌──────────────────────────────────┐
│  Product name                    │
│  Category tag                    │
│  Brief snippet of description    │
└──────────────────────────────────┘
```

---

## Animation System

### Timing Table

| Animation | Duration | Stagger | Easing |
|-----------|----------|---------|--------|
| Lean | 300ms | - | ease-out |
| Fan | 400ms | 50ms | ease-in-out |
| Parallax | 200ms | - | ease-in-out |
| Tab Glow | 200ms | - | ease-out |
| Fade In | 200ms | - | ease-in-out |
| Modal | 300ms | - | ease-out |

### Reduced Motion

All animations respect `prefers-reduced-motion: reduce` media query. Non-essential animations disabled. Essential animations (input focus, form validation) run at 100ms.

---

## Accessibility Requirements Summary

### Focus Management

| Component | Focus Style |
|-----------|-------------|
| All interactive | Ring: 2px solid #00B4A6 |
| Links | Same as interactive |
| Form fields | Same + label style change |

### ARIA Landmarks

Each page must have:

| Landmark | Usage |
|----------|-------|
| `banner` | Header |
| `navigation` | Main nav |
| `main` | Primary content |
| `complementary` | Sidebar (if present) |
| `contentinfo` | Footer |

### Semantic Headings

All pages use H1 → H2 → H3 hierarchy with no skipped levels.

---

## Component Dependency Matrix

| Component | Depends On | Used By |
|-----------|------------|---------|
| Product Card | GlassLayer, Category Tag | Products Grid, Homepage Featured |
| Contact Form | Honeypot, Rate Limit | Contact Page |
| Dropdown Menu | Lean Animation | Main Nav |
| Modal | Focus Trap | Certification Cards |
| Table | Stats Band | Quality Page |

---

**Document Owner:** Design Lead  
**Version:** 1.0  
**Distribution:** Engineering Team, Design Team