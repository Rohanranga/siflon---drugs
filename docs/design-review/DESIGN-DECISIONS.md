# Design Decisions Document

**Document:** DESIGN-DECISIONS.md  
**Generated:** 2026-12-03  
**Status:** Design Decisions & Stakeholder Dependencies

---

## Decision Matrix

This document maps every design proposal against unresolved stakeholder decisions, identifying conflicts and recommended defaults.

---

## 1. Product Categories (P7 - CRITICAL CONFLICT)

### Status: PENDING QA Approval

### Design Proposal

**Draft 5-Category System:**
1. Anthelmintics (8 products)
2. Antiprotozoals (4 products)
3. Ectoparasiticides (3 products)
4. Antibiotics (2 products - includes Praziquantel)
5. Other (2 products)

### Category Conflicts

| Product | Legacy Category | Issue | Impact |
|---------|-----------------|-------|--------|
| Enrofloxacin | Anthelmintic ⚠️ | **Misclassified** - is fluoroquinolone antibiotic | Dropdown label, tag colour, URL slug |
| Praziquantel | Antihelmintic | **Assignment conflict** - inventoried as Antibiotic | Category grouping on Products page |
| Diiodosalicylic Acid | Anthelmintic ⚠️ | Page-sourced only | Tag colour |
| Closantel Amino Compound | **Missing** | No category assigned | Card tag, dropdown option |

### Design Conflict Mapping

| Design Element | Depends On | Stakeholder |
|----------------|------------|-------------|
| Product dropdown labels | P7 Categories | QA |
| Product tag colours | P7 Categories | QA |
| URL slug structure | P7 Categories | Tech Lead |
| Filter behavior | P7 Categories | Engineering |

### Recommended Default

**Proceed with draft 5-category system using neutral teal tags pending approval.** Categories will be updated when P7 is confirmed.

**Implementation:**
- Use `bg-gray-100 / text-gray-700` for category tags (neutral placeholder)
- Dropdown will include all 5 categories
- Redirect map (T8) uses slug structure independent of category

---

## 2. Legal Entity Name (I1 - CONFLICT)

### Status: PENDING Legal Approval

### Design Proposal

Use placeholder `[LEGAL_ENTITY]` in:
- Footer copyright line
- JSON-LD Organization schema
- Privacy/Terms page

### Required Content

| Location | Placeholder | Final Required |
|----------|-------------|----------------|
| Footer | `© [LEGAL_ENTITY] 1999-2026` | Exact registered name |
| JSON-LD | `"name": "[LEGAL_ENTITY]"` | Exact registered name |
| Privacy Page | `This policy belongs to [LEGAL_ENTITY]` | Exact registered name |

### Conflict Impact

**Cannot complete legal compliance documentation** until I1 is resolved.

### Recommended Approach

**Use placeholder strategy with clear documentation.**

**Implementation Notes:**
- Document: "Replace [LEGAL_ENTITY] with registered company name per I1 sign-off"
- JSON-LD field marked as `[MISSING: I1]` for legal review
- Footer: `© [LEGAL_ENTITY] 1999-2026. All rights reserved.`

---

## 3. Export Country Count (I3 - CONFLICT)

### Status: PENDING Sales/RA Confirmation

### Evidence

| Source | Count | Status |
|--------|-------|--------|
| Legacy site | 32 | ✅ OBSERVED |
| LinkedIn profile | 60+ | 📋 REFERENCED |

### Design Proposal

**Default: Display "32 countries"** (OBSERVED from legacy)

### Conflict Mapping

| Element | I3 Impact | Resolution Path |
|---------|-----------|-----------------|
| Trust bar (homepage) | Shows count | Update after confirmation |
| Exports page header | "32 Countries" | Update after confirmation |
| JSON-LD `areaServed` | Country array | Update after confirmation |

### Recommended Approach

**Use OBSERVED value (32) as baseline with easy update path.**

**Implementation:**
```html
<!-- Homepage trust bar -->
<div class="stat-value">32+ Countries</div>
<div class="stat-label">Exported to</div>
```

Document: "Update to 60+ upon I3 stakeholder confirmation."

---

## 4. Facility Photography (M2 - MISSING)

### Status: PENDING Plant/HR Provision

### Evidence

| Source | Status |
|--------|--------|
| Legacy site | ❌ MISSING (audit) |
| Plant records | Unknown |

### Design Proposal

**Placeholder imagery strategy:**

1. **Hero section:** Generic industrial background with overlay text "WHO-GMP Manufacturing"
2. **Manufacturing page:** Grid placeholder cards with "Photo: [Facility Name]"
3. **About page:** Single hero image placeholder

### Conflict Mapping

| Page | M2 Impact |
|------|-----------|
| Homepage | Manufacturing spotlight needs photo |
| About | "From Farm to Field" visual needs imagery |
| Quality | Manufacturing context image |

### Recommended Approach

**Use generic industrial placeholder imagery with clear documentation.**

**Implementation:**
- Placeholder: Unsplash industrial photo or generic SVG illustration
- Overlay text: "Facility Photos Collection" (to be replaced)
- Alt text: "Siflon Drugs manufacturing facility"

---

## 5. ISO Certifications (Q1 - MISSING)

### Status: PENDING QA Sign-Off

### Evidence

| Certification | Legacy Site | Needed For |
|---------------|-------------|------------|
| ISO 9001:2015 | ❌ MISSING | Quality page grid |
| ISO 14001 | ❌ MISSING | Quality page grid |
| ISO 45001 | ❌ MISSING | Quality page grid |
| Certificate numbers | ❌ MISSING | JSON-LD trust claims |

### Design Proposal

**Placeholder cards with "TBC" status:**

```
┌───────────────────────────────┐
│  [Certificate Icon]           │
│  ISO 9001:2015                │
│  Quality Management           │
│  ────────────────────         │
│  Status: To be confirmed      │
│  Valid until: [TBD]           │
└───────────────────────────────┘
```

### Conflict Mapping

| Location | Q1 Impact |
|----------|-----------|
| Quality page | Certification grid incomplete |
| JSON-LD | Missing `award` properties |
| Footer | No certified badge |

### Recommended Approach

**Use placeholder cards with clear "Pending Q1" documentation.**

**Implementation:**
- Card: `bg-white glass-1` with "TBC" badge
- Download links: Placeholders until Q1 files provided
- JSON-LD: Include `"certified": false` until Q1 provided

---

## 6. WHO-GMP Certificate Details (Q2 - MISSING)

### Status: PENDING QA Sign-Off

### Evidence

| Field | Legacy | Status |
|-------|--------|--------|
| WHO-GMP Mentioned | ✅ Yes | About page only |
| Certificate Number | ❌ MISSING | Audit |
| Issuing Authority | ❌ MISSING | Audit |
| Latest Audit Date | ❌ MISSING | Audit |

### Design Proposal

**Placeholder for certificate display:**

```
WHO-GMP Certificate
Certificate #: [TBD]
Issuing Authority: [TBD]
Issued: [Year] | Re-certified: [Year]
```

### Recommended Approach

**Placeholder card with "Awaiting Q2 documents".**

**Implementation:**
- Card template with certificate border placeholder
- PDF download: Placeholder link with "Certificate to be added"
- JSON-LD: `"certified": true` with `certificateDetails` pending

---

## 7. Oxyclozanide "World's Largest" Claim (Q6 - LEGAL RISK)

### Status: PENDING Legal Sign-Off

### Evidence

| Source | Status |
|--------|--------|
| About Us page | ✅ Claims "world's largest producer of Oxyclozanide" |
| Exports page | ✅ Same claim |
| Substantiation | ❌ NOT PROVIDED (audit) |

### Legal Risk

**Using unverified claim creates liability.** Recommendation from Legal flagged.

### Design Proposal

**Two alternatives:**

1. **Remove qualifier:** "Leading producer of Oxyclozanide"
2. **Add attribution:** "Oxyclozanide production leader (claim pending substantiation Q6)"

### Conflict Mapping

| Page | Q6 Impact |
|------|-----------|
| Homepage | Trust bar statement |
| About page | "About Us" copy |
| Exports page | Export claims |

### Recommended Approach

**Use neutral language pending Q6 substantiation.**

**Implementation:**
```html
<!-- Homepage trust bar -->
<div class="stat-value">Oxyclozanide Production</div>
<div class="stat-label">WHO-GMP Certified</div>
```

Document: "Replace with substantiated claim upon Q6 sign-off."

---

## 8. Job Openings (H1 - SECURITY-CRITICAL)

### Status: PENDING HR

### Evidence

| Source | Status |
|--------|--------|
| Legacy careers.html | 🔒 COMPROMISED |
| HR systems | Unknown |

### Security Issue

**Cannot migrate legacy content. Must rebuild from scratch.**

### Design Proposal

**Empty grid with clear documentation:**

```
┌──────────────────────────────────┐
│  No current openings            │
│                                    │
│  We're hiring!                  │
│  Check back soon or             │
│  contact us about opportunities │
└──────────────────────────────────┘
```

### Required Content

| Field | H1 Requirement |
|-------|----------------|
| Openings list | Title, department, location, type |
| Application form | Integrated with H3 decision |

### Recommended Approach

**Empty grid with "Contact us about opportunities" placeholder.**

**Implementation:**
- Grid with 1 column (mobile-ready)
- Contact link: `mailto:jobs@siflondrugs.com`
- Application form follows H3 security plan

---

## 9. Careers Review Process (H4 - GOVERNANCE)

### Status: PENDING HR/CEO Approval

### Design Proposal

**Process documentation section on Careers page:**

```
Application Process:
1. Submit your application
2. HR reviews within 3 business days
3. Qualified candidates contacted for interview
4. Selected candidates proceed to offer stage
```

### Conflict Mapping

| Element | H4 Impact |
|---------|-----------|
| Careers page | Process flow diagram |
| Application success message | Review timeline |
| Auto-responder | Process explanation |

### Recommended Approach

**Document with "Pending H4 approval" placeholder.**

**Implementation:**
- Section header: "Application Review Process"
- Default text: "Applications reviewed within 3 business days (process pending H4 approval)"
- Auto-responder: Standard acknowledgment

---

## 10. Redirect Map Sign-Off (T8 - CUT-OVER BLOCKER)

### Status: PENDING Tech Lead/SEO Approval

### Evidence

| Legacy Pattern | Real Slug | Status |
|----------------|-----------|--------|
| `/products.html?id=N` | `/products/[name].html` | All 19 verified |

### Critical Issue

**Cannot proceed to launch without T8 sign-off.** Redirects are cut-over blocker, not build blocker.

### Design Proposal

**Prepare exact 301 map in JSON format:**

```json
{
  "/products.html?id=3": "/products/oxyclozanide",
  "/products.html?id=4": "/products/halquinol",
  // ... all 19 mappings
}
```

### Conflict Mapping

| Page | T8 Impact |
|------|-----------|
| All product URLs | Must use exact slugs |
| SEO | Requires validation |
| Analytics | Historical data retention |

### Recommended Approach

**Use EXISTING-WEBSITE-AUDIT.md slug list as baseline.** Document: "Awaiting T8 sign-off before deployment."

**Implementation:**
- `next.config.js` redirects array prepared but commented
- Documentation: "Uncomment when T8 approved"
- SEO: Sitemap includes new slugs

---

## 11. Legacy Takedown (T9 - SECURITY)

### Status: PENDING IT Execution

### Evidence

| Issue | Status |
|-------|--------|
| Careers page compromised | 🔒 COMPROMISED |
| Indonesian gambling content | Security incident |
| Immediate action required | ✅ Documented |

### Action Required

**Coordinate with Siflon IT to execute 410 takedown.**

### Timeline

**Priority: IMMEDIATE - Independent of build**

### Recommended Approach

**Document as blocked, await T9 execution confirmation.**

**Implementation:**
- `.htaccess` or Cloudflare rule prepared
- Status: "Awaiting IT sign-off for 410 response"
- Content: Empty rebuild from scratch

---

## Decision Summary Table

| ID | Decision | Status | Design Impact | Resolution |
|----|----------|--------|---------------|------------|
| P7 | Product categories | PENDING | Dropdown, tags, slugs | Use neutral placeholders |
| I1 | Legal entity name | PENDING | Footer, JSON-LD | Use [LEGAL_ENTITY] placeholder |
| I3 | Export count | PENDING | Trust bar | Use 32 (OBSERVED value) |
| M2 | Facility photos | PENDING | Homepage, About | Use generic placeholder |
| Q1 | ISO cert details | PENDING | Quality page | Card with "TBC" |
| Q2 | WHO-GMP details | PENDING | Quality/JSON-LD | Placeholder card |
| Q6 | Oxyclozanide claim | PENDING | Homepage, About | Neutral wording |
| H1 | Job openings | PENDING | Careers grid | Empty grid placeholder |
| H4 | Review process | PENDING | Careers page | Process description placeholder |
| T8 | Redirect map | PENDING | Launch blocker | JSON prepared, awaiting sign-off |
| T9 | Career takedown | PENDING | Security blocker | Await IT execution |

---

## Defaults Strategy

### Where Design Can Proceed:

| Element | Default | Rationale |
|---------|---------|-----------|
| Category tags | Neutral gray | P7 pending; non-blocking |
| Export count | "32+" | OBSERVED from legacy |
| Facility images | Generic industrial | M2 pending; placeholder safe |
| Certification cards | "TBC" badges | Q1/Q2 pending; transparent |
| Oxyclozanide claim | Remove qualifier | Q6 pending; avoid liability |
| Job openings | Empty grid | H1/H4 pending; security rebuild |
| Careers content | Generic text | H1/H3/H4 pending |

### What Blocks Implementation:

| Element | Dependency | Gate Impact |
|---------|------------|-------------|
| Product spec sheets (P1) | QA | P0 launch |
| Chemical structures (P2) | R&D | Product detail |
| Document inventory (P3) | QA/RA | Resources page |
| Regulatory status (P4) | RA | Product detail tabs |
| Species/dosage (P6) | QA | Product detail |
| Form routing (C5) | IT/CRM | Contact form |
| Facility photos (M2) | Plant | About/Homepage |
| ISO certs (Q1/Q2) | QA | Quality page |
| Legal entity (I1) | Legal | Footer/legal |
| Export corrections (I4) | Sales/RA | Exports page |
| Leadership team (I5) | HR/CEO | About page |
| Subsidiary count (I6) | CEO/Legal | About page |
| Redirect map (T8) | SEO | Launch cut-over |
| Career takedown (T9) | IT | Security compliance |

---

## Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| P7 category confusion | Medium | Medium | Use neutral tags, easy update path |
| Q6 legal exposure | High | Critical | Remove unverified claim, pending substantiation |
| M2 missing photos | High | Medium | Generic placeholder, document clearly |
| T9 security incident | Ongoing | Critical | Takedown planned, rebuild from scratch |
| I1 wrong legal name | Low | Critical | Placeholder, require Legal sign-off |

---

**Document Owner:** Design Lead  
**Version:** 1.0  
**Distribution:** Project Stakeholders, Legal, QA, IT, HR