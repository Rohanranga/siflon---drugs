# Siflon Drugs — Stakeholder Approval Tracker

**Generated:** 2026-11-27  
**Purpose:** Track resolution of every mandatory/optional decision from FINAL-STAKEHOLDER-DECISIONS.md  
**Source:** SIFLON-STAKEHOLDER-QUESTIONNAIRE.md responses  
**Status Values:** `PENDING` · `IN_REVIEW` · `APPROVED` · `OVERRIDDEN` · `BLOCKED` · `DEFERRED`  
**Gate Rule:** No implementation starts until all ✅ MANDATORY items are `APPROVED` or `OVERRIDDEN`

---

## Approval Matrix Legend

| Column | Meaning |
|--------|---------|
| **ID** | Decision ID from FINAL-STAKEHOLDER-DECISIONS.md |
| **Mandatory** | ✅ = blocks implementation | ⬜ = optional improvement |
| **Status** | Current approval state |
| **Owner** | Siflon stakeholder responsible |
| **Response** | Summary of questionnaire answer |
| **Evidence** | Link to supporting doc/email/date |
| **Target Date** | When decision needed by |
| **Notes** | Override rationale, dependencies, blockers |

---

## Section 1: Product Specifications (P1–P8)

| ID | Decision | Mandatory | Status | Owner | Response | Evidence | Target Date | Notes |
|----|----------|-----------|--------|-------|----------|----------|-------------|-------|
| P1 | Full spec sheets ×19 (17 fields each) | ✅ | PENDING | QA Lead | | | Week 1 | Legacy partial data in CONTENT-EVIDENCE-REGISTER.md §1 — must validate/correct |
| P2 | Chemical structure data (SMILES/Molfile) ×19 | ✅ | PENDING | R&D Lead | | | Week 1 | Needed for Ketcher viewer (T1) |
| P3 | Document inventory + URLs (~117 docs) | ✅ | PENDING | QA/RA Lead | | | Week 1 | Resources GlassFolder depends on this |
| P4 | Regulatory status per product | ✅ | PENDING | RA Lead | | | Week 2 | Product detail page right column |
| P5 | DMF/CEP access gating | ⬜ | PENDING | RA/IT | Default: email-gate DMF/CEP | | Week 2 | Can proceed with default |
| P6 | Target species, dosage forms, withdrawal periods | ✅ | PENDING | QA Lead | | | Week 1 | From TDS files (P1) |
| P7 | **5 categories + 19 assignments** | ✅ | PENDING | QA Lead | | | **Week 1** | **CRITICAL — affects slugs, mega-dropdown, redirect map** |
| P8 | Flagship ordering on /products | ⬜ | PENDING | PM | Default: Oxyclozanide first | | Week 2 | Can proceed with default |

### P7 Sub-Decisions (Category Corrections Required)

| Sub-ID | Correction Needed | Mandatory | Status | Owner | QA Response | Target Date |
|--------|-------------------|-----------|--------|-------|-------------|-------------|
| P7.1 | Enrofloxacin → correct category (fluoroquinolone antibiotic) | ✅ | PENDING | QA | | Week 1 |
| P7.2 | Diiodosalicylic Acid → confirm category (page-sourced only) | ✅ | PENDING | QA | | Week 1 |
| P7.3 | Closantel Amino Compound → assign category (missing) | ✅ | PENDING | QA | | Week 1 |
| P7.4 | Praziquantel → confirm assignment (Anthelmintic vs Antiprotozoal) | ✅ | PENDING | QA | | Week 1 |
| P7.5 | Approve draft 5-category system | ✅ | PENDING | QA | | Week 1 |

---

## Section 2: Contact Information (C1–C6)

| ID | Decision | Mandatory | Status | Owner | Response | Evidence | Target Date | Notes |
|----|----------|-----------|--------|-------|----------|----------|-------------|-------|
| C1 | Corporate/registered office address | ✅ | PENDING | Admin/HR | Legacy: Plot 76&77, Madinaguda, Hyderabad | contact.html | Week 1 | Confirm or correct |
| C2 | Technical support email + PV channel | ✅ | PENDING | QA/RA | Legacy: info@, marketing@ only | contact.html | Week 1 | Pharma expectation |
| C3 | Sales email (or confirm phone-only) | ⬜ | PENDING | Sales | Legacy: phone-only | contact.html | Week 2 | Can proceed with default |
| C4 | Office hours (IST) + SLA statement | ⬜ | PENDING | Admin | | | Week 2 | Contact page copy |
| C5 | Form routing rules (5 forms → mailboxes) | ✅ | PENDING | IT/CRM | | | Week 1 | Implementation dependency |
| C6 | Social profiles (LinkedIn, Twitter, etc.) | ⬜ | PENDING | Marketing | LinkedIn referenced | evidence | Week 2 | Can omit |

---

## Section 3: Manufacturing Information (M1–M3)

| ID | Decision | Mandatory | Status | Owner | Response | Evidence | Target Date | Notes |
|----|----------|-----------|--------|-------|----------|----------|-------------|-------|
| M1 | Timeline dates (WHO, ISO, Kothur, expansion) | ⬜ | PENDING | QA/Plant | | | Week 2 | About/History page |
| M2 | Facility photographs (Anantapur, Kothur) | ✅ | PENDING | Plant/HR | Legacy: none exposed | audit | Week 2 | About page gallery |
| M3 | 1000 MT expansion status confirmation | ✅ | PENDING | Plant/CEO | Legacy: 350→1000 MT planned | about-us.html | Week 1 | Homepage trust bar |

---

## Section 4: Quality & Certification Evidence (Q1–Q6)

| ID | Decision | Mandatory | Status | Owner | Response | Evidence | Target Date | Notes |
|----|----------|-----------|--------|-------|----------|----------|-------------|-------|
| Q1 | ISO certifications (9001, 14001, 45001) | ✅ | PENDING | QA | Legacy: not named | audit | Week 1 | Quality page grid |
| Q2 | WHO-GMP certificate details | ✅ | PENDING | QA | Legacy: mentioned, no details | about-us.html | Week 1 | Quality page + JSON-LD |
| Q3 | CEP/ASMF status per product | ⬜ | PENDING | RA | Legacy: not mentioned | audit | Week 2 | Product detail regulatory |
| Q4 | Analytical lab inventory | ⬜ | PENDING | QA | Legacy: not detailed | audit | Week 2 | Quality page |
| Q5 | Audit history (5 years) | ⬜ | PENDING | QA | Legacy: not provided | audit | Week 2 | Quality page |
| Q6 | Oxyclozanide "world's largest" substantiation | ✅ | PENDING | Legal/CEO | Legacy: claimed unsubstantiated | about-us.html | **Week 1** | Legal exposure if unfootnoted |

---

## Section 5: Careers & Job Listings (H1–H4) — Security-Critical

| ID | Decision | Mandatory | Status | Owner | Response | Evidence | Target Date | Notes |
|----|----------|-----------|--------|-------|----------|----------|-------------|-------|
| H1 | Current job openings (title, dept, location, type) | ✅ | PENDING | HR | Legacy: COMPROMISED | careers.html | **Week 1** | Cannot migrate legacy content |
| H2 | Employer-brand content (photos, testimonials, training) | ⬜ | PENDING | HR/Marketing | | | Week 3 | Careers page |
| H3 | Application channel (custom form vs ATS) | ⬜ | PENDING | HR/IT | Default: custom form v1 | | Week 2 | Security plan: honeypot+rate-limit+CSRF |
| H4 | Careers content review/approval process | ✅ | PENDING | HR/CEO | | | Week 1 | Governance |

---

## Section 6: Missing Company Information (I1–I7)

| ID | Decision | Mandatory | Status | Owner | Response | Evidence | Target Date | Notes |
|----|----------|-----------|--------|-------|----------|----------|-------------|-------|
| I1 | Legal entity name (exact registered) | ✅ | PENDING | Legal | Legacy: "Siflon Drugs" only | footer | Week 1 | Footer, legal, JSON-LD |
| I2 | Headcount/employee range | ⬜ | PENDING | HR | Legacy: not stated | audit | Week 2 | JSON-LD Organization |
| I3 | Export country count (32 vs 60+) | ✅ | PENDING | Sales/RA | Legacy: 32; LinkedIn: 60+ | our-exports.html | Week 1 | Homepage trust bar |
| I4 | Corrected export regions sign-off | ✅ | PENDING | Sales/RA | Legacy: multiple errors | our-exports.html | Week 1 | Exports page map/table |
| I5 | Leadership team (names, roles, bios, photos) | ✅ | PENDING | HR/CEO | Legacy: founder name missing | about-us.html | Week 1 | About page |
| I6 | Group subsidiaries count ("6" not "5") | ✅ | PENDING | CEO/Legal | Legacy: "5 areas" lists 6 | about-us.html | Week 1 | About page copy |
| I7 | Founding-year copy (dual date) | ⬜ | PENDING | CEO | Default: Group 1996, Drugs 1999 | about-us.html | Week 2 | About page |

---

## Section 7: Technical Decisions (T1–T10)

| ID | Decision | Mandatory | Status | Owner | Response | Evidence | Target Date | Notes |
|----|----------|-----------|--------|-------|----------|----------|-------------|-------|
| T1 | Chemical structure viewer (Ketcher vs static) | ⬜ | PENDING | Tech Lead | Default: Ketcher if P2 ready | | Week 3 | Depends on P2 |
| T2 | Export map tech (static SVG vs MapLibre) | ⬜ | PENDING | Tech Lead | Default: static SVG v1 | | Week 4 | Phase 2 |
| T3 | Search (Fuse.js vs Meilisearch) | ⬜ | PENDING | Tech Lead | Default: Fuse.js v1 | | Week 3 | 19 products |
| T4 | News/Careers CMS (static MDX vs Sanity) | ⬜ | PENDING | Tech Lead | Default: static MDX v1 | | Week 4 | Phase 2 |
| T5 | Document hosting (R2 prod / public dev) | ⬜ | PENDING | Tech Lead | Default: R2 + signed URLs | | Week 2 | Resources page |
| T6 | Multi-language (English-only v1) | ⬜ | PENDING | PM | Default: English-only | | Week 3 | i18n-ready code |
| T7 | Careers applications (see H3) | ⬜ | PENDING | Tech Lead | Confirmed per H3 | | Week 2 | |
| T8 | **301 redirect map sign-off** | ✅ | PENDING | Tech Lead/SEO | Confirmed slugs discovered | EXISTING-WEBSITE-AUDIT.md | **Week 2** | Blocks cutover, not build |
| T9 | **Legacy careers.html takedown (410)** | ✅ | PENDING | IT/Security | **Highest priority — independent** | careers.html | **IMMEDIATE** | Security critical |
| T10 | News at launch (seed articles or omit) | ⬜ | PENDING | Marketing | Default: omit if not supplied | | Week 4 | Phase 2 |

---

## Already Decided (No Action Needed)

| ID | Decision | Status | Date Decided | Notes |
|----|----------|--------|--------------|-------|
| T0 | Analytics: Plausible cookieless only | APPROVED | 2026-11-27 | No cookie banner |
| T0b | Stack: Next.js 15 + TS + Tailwind v4 + pnpm + OpenNext/CF Workers | APPROVED | 2026-11-27 | TECHNICAL_PLAN §1 |
| T0c | Design: GlassFolder/Phase2 from siflon-group-website-new | APPROVED | 2026-11-27 | DESIGN_STRATEGY |
| I7 | Founding-year copy (default) | APPROVED | 2026-11-27 | Group 1996, Drugs 1999 |
| P8 | Flagship ordering (default) | APPROVED | 2026-11-27 | Oxyclozanide first |

---

## Implementation Gate Status

### Gate 1: Research & Planning Complete ✅
- [x] Legacy audit complete
- [x] Product investigation complete (19 pages + contact)
- [x] Competitor benchmark complete
- [x] Sitemap, Design Strategy, Technical Plan, Content Strategy complete
- [x] Evidence Register complete
- [x] Final Stakeholder Decisions document complete

### Gate 2: Mandatory Stakeholder Sign-Off ⏳ PENDING
**All ✅ MANDATORY items must be APPROVED or OVERRIDDEN**

| Category | Mandatory Items | Approved | Pending | Blocked |
|----------|-----------------|----------|---------|---------|
| Product Specs (P1–P8) | 6 (P1,P2,P3,P4,P6,P7) | 0 | 6 | 0 |
| Contact (C1–C6) | 3 (C1,C2,C5) | 0 | 3 | 0 |
| Manufacturing (M1–M3) | 2 (M2,M3) | 0 | 2 | 0 |
| Quality (Q1–Q6) | 2 (Q1,Q2,Q6) | 0 | 3 | 0 |
| Careers (H1–H4) | 2 (H1,H4) | 0 | 2 | 0 |
| Company Info (I1–I7) | 5 (I1,I3,I4,I5,I6) | 0 | 5 | 0 |
| Technical (T1–T10) | 2 (T8,T9) | 0 | 2 | 0 |
| **TOTAL** | **20** | **0** | **20** | **0** |

### Gate 3: Architecture Approval ⏳ PENDING
- [ ] SITEMAP.md reviewed and approved
- [ ] DESIGN_STRATEGY.md reviewed and approved
- [ ] TECHNICAL_PLAN.md reviewed and approved
- [ ] CONTENT_STRATEGY.md reviewed and approved
- [ ] Redirect map (T8) signed off

### Gate 4: Security Clearance ⏳ PENDING
- [ ] Legacy careers.html takedown (T9) executed
- [ ] Careers rebuild security plan reviewed
- [ ] CSP headers, form protection, vulnerability scan plan approved

---

## Sign-Off Log

| Date | Decision IDs | Approver | Role | Action |
|------|-------------|----------|------|--------|
| 2026-11-27 | T0, T0b, T0c, I7, P8 | Project Lead | PM | Pre-approved defaults |

---

## Next Actions

1. **Immediate (Today):** Notify Siflon IT of careers.html compromise (T9) — coordinate takedown
2. **Week 1:** Collect P1, P2, P3, P4, P6, P7, C1, C2, C5, M3, Q1, Q2, Q6, H1, H4, I1, I3, I4, I5, I6
3. **Week 2:** Collect M2, C4, C5 routing details, T8 redirect map sign-off
4. **Week 3:** Optional items, technical defaults confirmation
5. **Gate Clearance:** All 20 mandatory items APPROVED → Phase 0 scaffold begins

---

**Tracker Owner:** Project Lead  
**Last Updated:** 2026-11-27  
**Next Review:** 2026-11-28 (Daily until Gate 2 clears)