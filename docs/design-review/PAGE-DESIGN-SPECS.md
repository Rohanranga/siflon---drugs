# Page Design Specifications

**Document:** PAGE-DESIGN-SPECS.md  
**Generated:** 2026-12-03  
**Status:** Design Specification — Ready for Engineering

---

## Overview

This document defines layout specifications for all primary page templates. Each template follows the GlassFolder design system with responsive behavior and accessibility requirements.

**Evidence Labels:**
- ✅ OBSERVED: Content sourced from legacy or stakeholder
- ⚠️ FLAGGED: Content with uncertainty (needs verification)
- ❌ MISSING: Content not available (placeholder required)
- 📋 REFERENCED: Content linked but not verified
- PENDING: Content awaiting stakeholder decision

---

## 1. Products Listing Page

**URL:** `/products`

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  Breadcrumb: Home > Products                                       │
├─────────────────────────────────────────────────────────────────────┤
│  Page Title: "Product Catalogue"                                    │
│  Filter/Sort Toolbar: Category dropdown + sort selector           │
├─────────────────────────────────────────────────────────────────────┤
│  Sidebar (Desktop): Category filter                                │
│  Main: Product grid (4 cols) | Grid: 2 cols (tablet) | 1 col (mobile)│
└─────────────────────────────────────────────────────────────────────┘
```

### Desktop Layout (768px+)

**Sidebar (240px width):**
- Category filter list with checkboxes
- Each category shows count of products
- Category tags use colour from DESIGN-SYSTEM.md (pending P7)

**Main Grid:**
- 4 columns with 24px gap
- Cards: Min 280px width
- Sticky sidebar on scroll

### Mobile Layout (0-767px)

- Sidebar transforms to bottom sheet filter
- Grid becomes single column
- Fixed tab bar: "Grid" | "List"

### Content Slots

| Slot | Type | Status |
|------|------|--------|
| Page Title | H1 | ✅ Required |
| Category filter | Select | PENDING P7 approval |
| Product grid | Grid | ✅ OBSERVED 19 products |
| Breadcrumb | Nav | ✅ Standard |

### Product Card Template

```
┌──────────────────────────────────┐
│  Image: 280x280px aspect ratio    │
│  Title: Product name              │
│  Tag: Category badge              │
│  Link: "View Details" → /products/[slug]│
└──────────────────────────────────┘
```

**Card States:**
- Default: glass-1 background
- Hover: Lean animation, shadow-lg
- Active: scale-95

---

## 2. Product Detail Page

**URL:** `/products/[slug]`

### Layout Structure (70/30 Split)

```
┌───────────────┬─────────────────────────────┐
│  70%          │  30%                        │
│  Image +      │  Quick View Sidebar         │
│  Description  │  (Sticky on scroll)         │
└───────────────┴─────────────────────────────┘
```

### Desktop Layout

**Left Column (70%):**
- Hero image (520x520px recommended)
- Product title (H1)
- Category badge
- Description paragraph (if provided by stakeholder)
- Chemical structure (Ketcher if P2 ready, else static SVG)

**Right Column (30%):**
- Quick view card with specs table
- Sticky position: `sticky top-24`
- Background: `bg-primary-mid` with `glass-1`

### Mobile Layout

```
┌─────────────────────────────────────┐
│  Image (100% width, 280px tall)     │
│  Title + Tag                        │
│  Description                        │
├─────────────────────────────────────┤
│  Quick View Card (Full width)       │
└─────────────────────────────────────┘
```

### Quick View Card Content

| Field | Source | Status |
|-------|--------|--------|
| CAS Number | Legacy (CONTENT-EVIDENCE-REGISTER.md) | ⚠️ FLAGGED for formatting |
| Chemical Name | Legacy | ⚠️ Some missing (Triclabendazole) |
| Molecular Formula | Legacy | ⚠️ Garbling on 8 products |
| Molecular Weight | Stakeholder P1 required | ❌ MISSING |
| Appearance | Stakeholder P1 required | ❌ MISSING |
| Solubility | Stakeholder P1 required | ❌ MISSING |
| Assay/Purity | Stakeholder P1 required | ❌ MISSING |
| Shelf Life | Legacy | ✅ OBSERVED |
| Packing | Legacy | ✅ OBSERVED |
| Category | Legacy (pending P7 correction) | ⚠️ FLAGGED |

### Navigation

- Breadcrumb: Home > Products > [Product Name]
- Next/Previous product links at bottom
- "Download TDS" button (if P3 provided)

---

## 3. About Page

**URL:** `/about`

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  Hero: "About Siflon Drugs" H1                                        │
├─────────────────────────────────────────────────────────────────────┤
│  Mission Statement (2-column image + text)                          │
├─────────────────────────────────────────────────────────────────────┤
│  Leadership Team (grid of profiles)                                 │
├─────────────────────────────────────────────────────────────────────┤
│  Manufacturing Timeline / History                                   │
├─────────────────────────────────────────────────────────────────────┤
│  Founding Story (dual date)                                         │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Content (Pending Stakeholder Input)

| Item | Status | Notes |
|------|--------|-------|
| Legal Entity Name | PENDING I1 | Footer, JSON-LD, copyright |
| Founder Name | Verified: Mr. R. Ananthaiah | ❌ MISSING in legacy |
| Founding Years | 1996 (Group) / 1999 (Drugs) | ✅ OBSERVED |
| Subsidiary Count | PENDING I6 | "5 areas" lists 6 |
| Leadership Bios | PENDING I5 | Names and photos required |

### Leadership Section Layout

```
┌──────────────────────────────────┐
│  Grid: 4 cols (desktop)         │
│  2 cols (tablet)                │
│  1 col (mobile)                 │
├─ Photo: Circular, 120x120px      │
├─ Role: Job title                 │
└─ Bio: 3-4 sentences              │
```

---

## 4. Quality Page

**URL:** `/quality`

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  Hero: "Quality Commitment" H1                                       │
├─────────────────────────────────────────────────────────────────────┤
│  Quality Policy (blockquote)                                         │
├─────────────────────────────────────────────────────────────────────┤
│  Certifications Grid (ISO, WHO-GMP, CEP)                             │
├─────────────────────────────────────────────────────────────────────┤
│  Laboratory Capabilities                                            │
├─────────────────────────────────────────────────────────────────────┤
│  Audit History                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Certifications Section

| Certification | Status | Evidence Required |
|--------------|--------|-------------------|
| ISO 9001:2015 | ❌ MISSING | Q1 |
| ISO 14001 | ❌ MISSING | Q1 |
| ISO 45001 | ❌ MISSING | Q1 |
| WHO-GMP | ✅ OBSERVED | About Us page |
| Certificate Number | ❌ MISSING | Q2 |
| CEP/ASMF | ⚠️ Optional | Q3 |

### Grid Layout (Certificates)

```
┌─────────────────┬─────────────────┐
│  Card: ISO 9001 │  Card: ISO 14001│
├─────────────────┼─────────────────┤
│  Card: ISO 45001│  Card: WHO-GMP │
└─────────────────┴─────────────────┘
```

**Card Template:**
- Icon (certificate type)
- Name (e.g., "ISO 9001:2015 Quality Management")
- Status: "Valid until ______" (placeholder until Q1/Q2)
- Download link (PDF, if provided)

---

## 5. Manufacturing Page (Integrated in About)

**URL:** `/about#manufacturing` (anchor scroll)

### Layout

```
┌─────────────────────────────────────┐
│  Hero: "WHO-GMP Manufacturing"      │
├─────────────────────────────────────┤
│  Facility Cards (2 per row)          │
├─ Image: Facility photo              │
├─ Name: Anantapur / Kothur           │
├─ Capacity: 350 MT/yr → 1000 MT/yr   │
└─ Status: Operational / Expansion    │
├─────────────────────────────────────┤
│  Capabilities List                   │
│  • Reactors                          │
│  • PTFE-lined components             │
│  • Formulations                      │
│  • Franchisee outlets                │
└─────────────────────────────────────┘
```

### Content Sources

| Item | Status | Notes |
|------|--------|-------|
| Facility Photos | ❌ MISSING | M2 - need stakeholder photos |
| Capacity Expansion | ✅ OBSERVED | 350 → 1000 MT |
| WHO Certification | ✅ OBSERVED | Mentioned in about |
| ISO Certs | ❌ MISSING | Q1 |

### Conflict Note

**M2 (Facility Photos):** No images exposed on legacy site. Placeholder strategy: Use generic industrial imagery with overlay "Facility Photos Collection" text. Must update when stakeholder provides photos.

---

## 6. Contact Page

**URL:** `/contact`

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  Hero: "Contact Us" H1                                               │
├─────────────────────────────────────────────────────────────────────┤
│  Office Information (2-column)                                       │
├─────────────────────────────────────────────────────────────────────┤
│  Contact Form                                                        │
├─────────────────────────────────────────────────────────────────────┤
│  Google Maps Embed                                                   │
└─────────────────────────────────────────────────────────────────────┘
```

### Office Information

**Verified from CONTENT-EVIDENCE-REGISTER.md:**

| Field | Value | Status |
|-------|-------|--------|
| Corporate Office | Plot 76&77, Madinaguda, Hyderabad | ✅ OBSERVED |
| Phone 1 | +91-40-32573153 | ✅ OBSERVED |
| Phone 2 (Sales) | +91 9652636363 | ✅ OBSERVED |
| Email (info) | info@siflondrugs.com | ✅ OBSERVED |
| Email (marketing) | marketing@siflondrugs.com | ✅ OBSERVED |

**Factory Address:**
- Sy.No: 25/4, Rachanapalli, Anantapur-515004

### Contact Form Fields

```
┌─────────────────────────────────────┐
│  Text Input: Name                   │
│  Text Input: Email                  │
│  Text Input: Phone (optional)       │
│  Select: Subject (Sales/Technical/Export)│
│  Textarea: Message                  │
│  Honeypot: Hidden field             │
│  Submit Button                      │
└─────────────────────────────────────┘
```

### Form Routing

**Pending C5 stakeholder decision:**
- Sales → sales@siflondrugs.com
- Technical → pv@siflondrugs.com (pharmacovigilance)
- Export → exports@siflondrugs.com

### Form Security

- Honeypot field (hidden by CSS)
- Rate limit: 5 submissions per IP per minute
- CSRF token via Cloudflare Durable Objects
- Server Action at `/api/contact`

---

## 7. Careers Page

**URL:** `/careers`

### CRITICAL: Security Rebuild from Scratch

**Evidence from CONTENT-EVIDENCE-REGISTER.md:**
- careers.html: 🔒 COMPROMISED (Indonesian gambling content)
- Job listings: None verifiable
- Application form: Not verifiable

**This page must be built entirely new with no legacy content migration.**

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  Hero: "Careers at Siflon Drugs" H1                                    │
├─────────────────────────────────────────────────────────────────────┤
│  Life at Siflon (employer branding) - optional                       │
├─────────────────────────────────────────────────────────────────────┤
│  Current Openings (grid of positions)                                │
├─────────────────────────────────────────────────────────────────────┤
│  Application Process (3-step visual)                                 │
├─────────────────────────────────────────────────────────────────────┤
│  Contact Form (internal HR)                                          │
└─────────────────────────────────────────────────────────────────────┘
```

### Job Listing Template

```
┌──────────────────────────────────┐
│  Job Title (H3)                  │
│  Department: [R&D/QA/Manufacturing]│
│  Location: [Anantapur/Kothur/Hybrid]│
│  Type: [Full-time/Contract]      │
│  └─ "Apply Now" button           │
└──────────────────────────────────┘
```

### Content Required (H1-H4 pending)

| Item | Status | Notes |
|------|--------|-------|
| Current Job Openings | PENDING H1 | Title, dept, location, type |
| Employer Brand Content | Optional H2 | Photos, testimonials, training |
| Application Process | PENDING | Custom form v1 recommended |
| Review Process | PENDING H4 | Who approves postings |

### Application Form Security (T7 Confirmed)

- Custom form v1 (no ATS integration yet)
- Honeypot + rate-limit (5/min/IP) + CSRF
- Cloudflare Durable Objects for backend storage
- Form action: `/api/careers/apply`

---

## 8. Resources Page

**URL:** `/resources`

### Layout Structure

### GlassFolder Grid Pattern

```
┌─────────────────────────────────────────────────────────────────────┐
│  Breadcrumb: Home > Resources                                        │
├─────────────────────────────────────────────────────────────────────┤
│  Page Title: "Technical Documents"                                   │
├─────────────────────────────────────────────────────────────────────┤
│  GlassFolder Grid: Document cards                                    │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                 │
│  │  Card       │  │  Card       │  │  Card       │                 │
│  │  Title      │  │  Title      │  │  Title      │                 │
│  │  Category   │  │  Category   │  │  Category   │                 │
│  └─────────────┘  └─────────────┘  └─────────────┘                 │
└─────────────────────────────────────────────────────────────────────┘
```

### Document Categories (P3 Required)

| Category | Count | Access |
|----------|-------|--------|
| TDS | 19 | Public |
| MSDS | 19 | Public |
| COA | 19 | Public (sample) |
| DMF | Unknown | Email-gated (P5) |
| CEP | Unknown | Email-gated (P5) |

### Card Template

```
┌──────────────────────────────────┐
│  Icon: Document type (PDF icon) │
│  Title: Document name            │
│                                    │
│  Status: [Download / Access]     │
│  ────────────────────           │
│  "Download TDS for Oxyclozanide" │
│  Button: "Download"              │
└──────────────────────────────────┘
```

### Access Gating (P5 Pending)

Default implementation:
- TDS/MSDS/COA: Direct download link
- DMF/CEP: Form modal with email capture + region field

---

## 9. Exports Page

**URL:** `/exports`

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  Hero: "Our Global Reach" H1                                         │
├─────────────────────────────────────────────────────────────────────┤
│  Statistics: Country count, region breakdown                        │
├─────────────────────────────────────────────────────────────────────┤
│  Interactive Map (initially static SVG, T2 default)                 │
├─────────────────────────────────────────────────────────────────────┤
│  Region Details Table (pending I4 corrections)                       │
└─────────────────────────────────────────────────────────────────────┘
```

### Map Implementation (T2 Default)

- Static SVG with region fill colours
- Hover: Tooltip with country name
- Click: Filter product grid to region

### Region Corrections (I4 Pending)

| Legacy | Correction | Status |
|--------|------------|--------|
| Mexico | Americas | FLAGGED |
| Ethiopia | Africa | FLAGGED |
| Ethopia | Ethiopia | Typo |
| Turkey | Asia | Pending confirmation |
| Russia | Asia | Pending confirmation |

### Content Table

| Region | Countries | Key Products |
|--------|-----------|--------------|
| Americas | Mexico, Brazil, USA? | [List pending] |
| Africa | Ethiopia, South Africa, Kenya? | [List pending] |
| Asia | Turkey, Russia, India | [List pending] |

---

## 10. News Page (Optional)

**URL:** `/news`

### Conditional on T10

If seed articles (3-5) are provided before launch:
- Blog-style grid layout
- Featured article at top
- Categories/tags

If no articles provided: Section hidden entirely

### Article Card Template

```
┌──────────────────────────────────┐
│  Image: 640x360px                  │
│  Category tag (News/Company)       │
│  Title (H3)                        │
│  Date: November 3, 2026            │
│  Excerpt: 2-3 sentences            │
│  "Read More" → /news/[slug]        │
└──────────────────────────────────┘
```

---

## Component States Summary

### Card States (All Pages)

| State | Appearance | Duration |
|-------|------------|----------|
| Default | glass-1 bg, shadow-md | - |
| Hover | shadow-lg, transform: translateY(-2px) | 300ms |
| Active | scale-0.95 | 150ms |
| Focus | Ring: 2px solid #00B4A6 | - |

### Button States

| State | Background | Text | Border |
|-------|------------|------|--------|
| Default | bg-accent-teal | text-white | - |
| Hover | bg-accent-teal-dark | text-white | - |
| Active | - | - | - |
| Focus | - | - | Ring 2px #00B4A6 |

---

## Pending Stakeholder Content Summary

| Section | Stakeholder | Status | Impact |
|---------|-------------|--------|--------|
| Article: H1 Job openings | HR | PENDING | Careers grid populated |
| Article: H4 Review process | HR/CEO | PENDING | Process documented |
| Article: I1 Legal entity | Legal | PENDING | Footer copyright |
| Article: I3 Export count | Sales/RA | PENDING | Trust bar stat |
| Article: I4 Region corrections | Sales/RA | PENDING | Map accuracy |
| Article: I5 Leadership | HR/CEO | PENDING | About page profiles |
| Article: M2 Facility photos | Plant/HR | PENDING | About/Products imagery |
| Article: P1 Spec sheets | QA | PENDING | Product detail tabs |
| Article: P2 Structure data | R&D | PENDING | Product detail chemistry |
| Article: P3 Doc inventory | QA/RA | PENDING | Resources grid complete |
| Article: P4 Regulatory status | RA | PENDING | Product detail tabs |
| Article: P6 Species/dosage | QA | PENDING | Product detail tabs |
| Article: P7 Categories | QA | PENDING | Dropdown labels, tag colours |
| Article: Q1 ISO certs | QA | PENDING | Quality page badges |
| Article: Q2 WHO-GMP details | QA | PENDING | Quality page certificate |
| Article: Q6 Oxyclozanide claim | Legal | PENDING | Avoid legal exposure |

---

**Document Owner:** Design Lead  
**Version:** 1.0  
**Distribution:** Engineering Team, Stakeholders