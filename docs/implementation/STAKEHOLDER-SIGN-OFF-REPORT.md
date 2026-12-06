# Siflon Drugs Website — Stakeholder Sign-Off Report

**Generated:** 2026-11-27  
**Purpose:** Executive summary of all decisions requiring stakeholder approval before implementation  
**Authority:** This report must be reviewed and signed by all designated approvers before Phase 0 begins  
**Gate Rule:** No coding, commit, push, or deploy until all ✅ MANDATORY items are resolved

---

## Executive Summary

The Siflon Drugs website rebuild (Next.js 15, TypeScript, Tailwind v4, OpenNext/Cloudflare Workers) has completed all research and planning phases. Four deliverables are complete:

1. **CONTENT-EVIDENCE-REGISTER.md** — 40 evidence files (~480 KB), all 19 product pages + contact documented
2. **FINAL-STAKEHOLDER-DECISIONS.md** — 7 decision sections, 20 mandatory + 15 optional items
3. **SIFLON-STAKEHOLDER-QUESTIONNAIRE.md** — Structured data collection form for stakeholders
4. **STAKEHOLDER-APPROVAL-TRACKER.md** — Live tracking matrix for all decisions

**Current Status:** 20 mandatory decisions **PENDING** stakeholder input. 5 decisions pre-approved (analytics, stack, design language, founding copy, flagship ordering).

---

## Decision Inventory by Category

### 🔴 CRITICAL PATH — Must Resolve Before Any Implementation

| # | Decision ID | Description | Why It Blocks | Owner | Deadline |
|---|-------------|-------------|---------------|-------|----------|
| 1 | **P7** | 5 therapeutic categories + 19 product assignments | Determines mega-dropdown, product slugs, redirect map, product detail layout | QA Lead | **Week 1** |
| 2 | **P1** | Full spec sheets ×19 (17 fields) | Product detail page content — core B2B value | QA Lead | Week 1 |
| 3 | **P2** | Chemical structure data (SMILES) ×19 | Interactive viewer (Ketcher) on product pages | R&D Lead | Week 1 |
| 4 | **P3** | Document inventory (~117 files) | Resources GlassFolder — primary document library | QA/RA Lead | Week 1 |
| 5 | **P4** | Regulatory status per product | Product detail right column — trust/SEO | RA Lead | Week 2 |
| 6 | **P6** | Species, dosage, withdrawal periods | Product detail specs — regulatory requirement | QA Lead | Week 1 |
| 7 | **C1** | Corporate HQ address | Contact page, footer, JSON-LD, Google Maps | Admin/HR | Week 1 |
| 8 | **C2** | Technical support email + PV channel | Contact forms, pharmacovigilance compliance | QA/RA | Week 1 |
| 9 | **C5** | Form routing rules (5 forms) | Implementation dependency — all forms | IT/CRM | Week 1 |
| 10 | **M2** | Facility photos (Anantapur, Kothur) | About page gallery, trust signals | Plant/HR | Week 2 |
| 11 | **M3** | 1000 MT expansion status | Homepage trust bar, About page copy | Plant/CEO | Week 1 |
| 12 | **Q1** | ISO certifications (9001/14001/45001) | Quality page grid, JSON-LD credentials | QA | Week 1 |
| 13 | **Q2** | WHO-GMP certificate details | Quality page, JSON-LD trust claims | QA | Week 1 |
| 14 | **Q6** | Oxyclozanide "world's largest" substantiation | **Legal exposure** if used unfootnoted | Legal/CEO | **Week 1** |
| 15 | **H1** | Current job openings | Careers page — legacy compromised, cannot migrate | HR | **Week 1** |
| 16 | **H4** | Careers review/approval process | Governance for job postings | HR/CEO | Week 1 |
| 17 | **I1** | Legal entity name (exact) | Footer, legal pages, JSON-LD Organization | Legal | Week 1 |
| 18 | **I3** | Export country count (32 vs 60+) | Homepage trust bar, Exports page | Sales/RA | Week 1 |
| 19 | **I4** | Corrected export regions sign-off | Exports page map/table accuracy | Sales/RA | Week 1 |
| 20 | **I5** | Leadership team (names, roles, bios) | About page — legacy founder name missing | HR/CEO | Week 1 |
| 21 | **I6** | Group subsidiaries count ("6") | About page copy correction | CEO/Legal | Week 1 |
| 22 | **T8** | 301 redirect map sign-off | **Blocks cutover** (not build) — SEO preservation | Tech Lead/SEO | Week 2 |
| 23 | **T9** | Legacy careers.html takedown (410) | **Security critical** — independent of build | IT/Security | **IMMEDIATE** |

**Total Critical Path Items: 23** (20 mandatory + T9 security + T8 cutover gate)

---

### 🟡 OPTIONAL IMPROVEMENTS — Defaults Apply Unless Overridden

| # | Decision ID | Description | Default | Owner | Can Defer To |
|---|-------------|-------------|---------|-------|--------------|
| 1 | P5 | DMF/CEP access gating | Email-gate DMF/CEP; open TDS/MSDS/COA | RA/IT | Phase 1 |
| 2 | P8 | Flagship product ordering | Oxyclozanide first, then by category | PM | Phase 1 |
| 3 | C3 | Sales email | Phone-only (legacy) | Sales | Phase 1 |
| 4 | C4 | Office hours + SLA | Mon–Fri 9–18 IST, 24hr response | Admin | Phase 1 |
| 5 | C6 | Social profiles | LinkedIn only (referenced) | Marketing | Phase 1 |
| 6 | M1 | Timeline dates | Omit specific years if unknown | QA/Plant | Phase 2 |
| 7 | Q3 | CEP/ASMF status | Omit from v1 | RA | Phase 2 |
| 8 | Q4 | Lab inventory | Omit from v1 | QA | Phase 2 |
| 9 | Q5 | Audit history | Omit from v1 | QA | Phase 2 |
| 10 | H2 | Employer-brand content | Placeholder/stock for v1 | HR/Marketing | Phase 3 |
| 11 | H3 | Application channel | Custom form v1 (honeypot+rate-limit+CSRF) | HR/IT | Phase 2 |
| 12 | I2 | Headcount range | Omit from JSON-LD | HR | Phase 2 |
| 13 | I7 | Founding-year copy | Group 1996, Drugs 1999 | CEO | Pre-approved |
| 14 | T1 | Chemical viewer | Ketcher if P2 ready; static SVG fallback | Tech Lead | Phase 2 |
| 15 | T2 | Export map | Static SVG v1; MapLibre at P1 | Tech Lead | Phase 2 |
| 16 | T3 | Search | Fuse.js client-side v1 | Tech Lead | Phase 2 |
| 17 | T4 | News/Careers CMS | Static MDX v1 | Tech Lead | Phase 2 |
| 18 | T5 | Document hosting | R2 prod + signed URLs | Tech Lead | Phase 1 |
| 19 | T6 | Multi-language | English-only v1, i18n-ready | PM | Phase 3 |
| 20 | T10 | News at launch | Omit if no seed articles | Marketing | Phase 2 |

**Total Optional: 20** — Implementation proceeds with defaults.

---

## Documents Requiring Stakeholder Input

### Primary Decision Documents (Must Review & Approve)

| Document | Purpose | Reviewers | Status |
|----------|---------|-----------|--------|
| **FINAL-STAKEHOLDER-DECISIONS.md** | Master decision register — all 35 items | All stakeholders | Ready |
| **SIFLON-STAKEHOLDER-QUESTIONNAIRE.md** | Structured response form | All stakeholders | Ready |
| **STAKEHOLDER-APPROVAL-TRACKER.md** | Live tracking matrix | Project Lead | Ready |

### Supporting Evidence Documents (Reference Only)

| Document | Purpose | Key Sections for Stakeholders |
|----------|---------|------------------------------|
| **CONTENT-EVIDENCE-REGISTER.md** | All legacy content extracted verbatim | §1 (19 products), §2 (contact), §3 (manufacturing), §4 (quality), §5 (exports), §6 (leadership), §11 (routing), §12 (anomalies) |
| **EXISTING-WEBSITE-AUDIT.md** | Complete legacy site audit | Routing architecture, layout variants, critical findings, redirect map |
| **LEGACY-PRODUCT-PAGE-INVESTIGATION.md** | Deep-dive all 19 product pages | Cross-cutting findings, layout comparison, content gaps |
| **SITEMAP.md** | Proposed IA & 82 routes | Page structures, URL map, Phase2 integration |
| **DESIGN_STRATEGY.md** | Design language & components | GlassFolder, canvas art, frosted glass, animations |
| **TECHNICAL_PLAN.md** | Stack, security, performance, CI | Appendix B (technical decisions T0–T10) |
| **CONTENT_STRATEGY.md** | Content gaps G1–G23, open questions O1–O10 | Gap register, migration map |

### Competitor Research (Context Only)

| Document | Purpose |
|----------|---------|
| CIPLA-DESIGN-ANALYSIS.md | Product detail patterns, mega-dropdown, trust signals |
| PFIZER-DESIGN-ANALYSIS.md | JSON-LD schema, regulatory docs, global navigation |
| RELIANCE-DESIGN-ANALYSIS.md | Interactive exports map, category taxonomy |
| SUNPHARMA-DESIGN-ANALYSIS.md | TDS/MSDS/COA library, chemical structure viewer |

---

## Approval Authority Matrix

| Decision Area | Primary Approver | Secondary Reviewer | Escalation |
|---------------|------------------|-------------------|------------|
| **Product Specifications (P1–P8)** | QA Lead | R&D Lead / RA Lead | CEO |
| **Contact Information (C1–C6)** | Admin/HR Head | Sales Head | CEO |
| **Manufacturing (M1–M3)** | Plant Head | QA Lead | CEO |
| **Quality & Certifications (Q1–Q6)** | QA Lead | Legal (Q6) | CEO |
| **Careers (H1–H4)** | HR Head | IT Security (H3) | CEO |
| **Company Info (I1–I7)** | Legal (I1, I6) / HR (I2, I5) / Sales (I3, I4) | CEO | Board |
| **Technical (T1–T10)** | Tech Lead | PM / SEO (T8) / Security (T9) | CTO |

### Mandatory Co-Approvals Required

| Decision | Co-Approvers Required |
|----------|----------------------|
| Q6 — Oxyclozanide claim | QA Lead + Legal + CEO |
| T8 — Redirect map | Tech Lead + SEO Specialist |
| T9 — Careers takedown | IT Security + HR + CEO (immediate) |
| P7 — Categories | QA Lead + R&D Lead + RA Lead |

---

## Implementation Gate Checklist

### Gate 1: Research & Planning ✅ COMPLETE
- [x] Legacy audit (40 files captured, ~480 KB)
- [x] All 19 product pages investigated (2 layout variants documented)
- [x] Contact page captured
- [x] Competitor benchmark (4 analyses complete)
- [x] Sitemap (82 routes, 301 map)
- [x] Design Strategy (Phase2-weighted)
- [x] Technical Plan (stack, security, CI)
- [x] Content Strategy (G1–G23, O1–O10)
- [x] Analytics decision (Plausible cookieless)
- [x] Evidence Register complete
- [x] Final Stakeholder Decisions complete

### Gate 2: Mandatory Stakeholder Sign-Off ⏳ IN PROGRESS
**Target: All 23 critical path items APPROVED**

| Category | Items | Target Date |
|----------|-------|-------------|
| Product Specs (P1,P2,P3,P4,P6,P7) | 6 | Week 1 |
| Contact (C1,C2,C5) | 3 | Week 1 |
| Manufacturing (M2,M3) | 2 | Week 1-2 |
| Quality (Q1,Q2,Q6) | 3 | Week 1 |
| Careers (H1,H4) | 2 | Week 1 |
| Company Info (I1,I3,I4,I5,I6) | 5 | Week 1 |
| Technical (T8,T9) | 2 | Immediate / Week 2 |

### Gate 3: Architecture Approval ⏳ PENDING Gate 2
- [ ] SITEMAP.md approved
- [ ] DESIGN_STRATEGY.md approved
- [ ] TECHNICAL_PLAN.md approved
- [ ] CONTENT_STRATEGY.md approved
- [ ] Redirect map (T8) signed off

### Gate 4: Security Clearance ⏳ PENDING
- [ ] Legacy careers.html takedown executed (T9)
- [ ] Careers rebuild security plan reviewed
- [ ] CSP headers, form protection, vuln scan plan approved

### Gate 5: Implementation Start ✅ READY AFTER GATES 2–4
- Phase 0: Scaffold (Week 1-2)
- Phase 1: Core Pages (Week 2-4)
- Phase 2: Advanced Features (Week 4-6)
- Phase 3: Careers + Polish (Week 6-7)
- Phase 4: Launch Prep (Week 7-8)

---

## Risk Register — Decisions That Could Delay Launch

| Risk | Decision(s) | Impact | Mitigation |
|------|-------------|--------|------------|
| QA cannot supply TDS for all 19 products | P1, P3, P4, P6 | Product detail pages empty — core B2B value lost | Phase 1: ship with legacy partial data + "Request TDS" CTA; Phase 2: complete |
| Category corrections (P7) not resolved | P7, T8 | Wrong slugs, broken redirects, wrong mega-dropdown | Default to draft 5-category system; allow slug override later |
| Oxyclozanide claim unsubstantiated (Q6) | Q6 | Legal liability, trust damage | Legal review Week 1; if unconfirmed, modify to "Leading producer" |
| Careers takedown delayed (T9) | T9 | Security incident, brand damage | Escalate to CEO immediately; independent of build |
| Facility photos unavailable (M2) | M2 | About page gallery empty | Use Phase2-style abstract artwork as placeholder |
| Export region corrections (I4) contested | I4 | Exports page shows wrong geography | Use corrected draft; flag for stakeholder review |
| Leadership bios/photos missing (I5) | I5 | About page leadership section incomplete | Launch with founder only; add team at Phase 2 |

---

## Sign-Off Requirements

### Minimum Viable Sign-Off (Week 1 Target)
To unblock Phase 0 scaffold, the following **must** be approved:
1. P7 — Categories + 19 assignments (affects all product routing)
2. T9 — Careers.html takedown initiated (security)
3. Q6 — Oxyclozanide claim legal review (liability)
4. C1, C2, C5 — Contact info + form routing (implementation dependency)
5. M3 — Capacity status (homepage trust bar)
6. I1, I3, I4, I5, I6 — Core company info (footer, JSON-LD, About page)

### Full Sign-Off (Week 2 Target)
All 23 critical path items approved.

---

## Next Steps

| Date | Action | Owner |
|------|--------|-------|
| **2026-11-27 (Today)** | Distribute questionnaire to all stakeholders | Project Lead |
| **2026-11-27 (Today)** | Notify Siflon IT of careers.html compromise (T9) | Project Lead + Security |
| **2026-11-28** | Daily standup: track questionnaire responses | Project Lead |
| **2026-12-01** | Week 1 checkpoint: P1,P2,P3,P4,P6,P7,C1,C2,C5,M3,Q1,Q2,Q6,H1,H4,I1,I3,I4,I5,I6 | All Approvers |
| **2026-12-04** | Week 1 complete: Gate 2 review | Project Lead |
| **2026-12-05** | Gate 3: Architecture approval (if Gate 2 clear) | Tech Lead + PM |
| **2026-12-05** | Gate 4: Security clearance (if T9 executed) | Security + IT |
| **2026-12-08** | Phase 0 scaffold begins (if Gates 2–4 clear) | Dev Team |

---

## Approval Signatures

### Primary Approvers

| Role | Name | Signature | Date | Decisions Approved |
|------|------|-----------|------|-------------------|
| CEO | | | | All (final authority) |
| QA Lead | | | | P1,P2,P3,P4,P6,P7,Q1,Q2,Q6 |
| R&D Lead | | | | P2,P7 |
| RA Lead | | | | P3,P4,Q3 |
| Plant Head | | | | M2,M3 |
| HR Head | | | | C1,H1,H2,H4,I2,I5 |
| Sales Head | | | | C3,C5,I3,I4 |
| Legal | | | | I1,I6,Q6 |
| Admin/HR | | | | C1,C2,C4 |
| IT Security | | | | T9,H3 |
| Tech Lead | | | | T1–T10 |
| PM | | | | P8,T6,T10 |
| SEO Specialist | | | | T8 |

### Acknowledgment

By signing below, each approver confirms:
- They have reviewed FINAL-STAKEHOLDER-DECISIONS.md and supporting evidence
- They understand which decisions they own and the implementation impact
- They will respond via SIFLON-STAKEHOLDER-QUESTIONNAIRE.md by the target dates
- They acknowledge the gate rule: **no implementation starts until all mandatory items are resolved**

---

**Report Prepared By:** Project Lead  
**Date:** 2026-11-27  
**Version:** 1.0 — Initial distribution  
**Next Update:** 2026-11-28 (after questionnaire distribution)