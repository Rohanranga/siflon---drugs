# Siflon Drugs — Stakeholder Questionnaire

**Generated:** 2026-11-27  
**Purpose:** Collect mandatory decisions from Siflon stakeholders before implementation begins  
**Source:** FINAL-STAKEHOLDER-DECISIONS.md (all OPEN items from §1–§7)  
**Rule:** No invented answers. Every question maps to a specific decision ID.

---

## How to Use This Questionnaire

1. **Each section** corresponds to a mandatory decision area in FINAL-STAKEHOLDER-DECISIONS.md
2. **MANDATORY** items (✅) block implementation — must be answered before Phase 0 starts
3. **OPTIONAL** items (⬜) have recommended defaults — approve default or provide override
3. Return completed form to project lead; responses populate STAKEHOLDER-APPROVAL-TRACKER.md

---

## Section 1: Product Specifications (P1–P8)

### P1 — Full Spec Sheets for All 19 Products ✅ MANDATORY
**Question:** Will Siflon QA supply validated Technical Data Sheets (TDS) for all 19 products, mapped to these 17 fields: CAS#, Molecular Formula, Molecular Weight, Appearance, Solubility, Assay/Purity Grade, Pharmacopoeia Conformance (IP/BP/USP/EP), Stability Summary, Shelf Life, Packing, Target Species, Dosage Forms, Withdrawal Periods, Chemical Name, Standard, Category, Synonyms?

- [ ] Yes — QA will deliver complete TDS set by: ___________
- [ ] Partial — QA can deliver for these products only: ___________
- [ ] No — We need alternative approach: ___________

**Legacy reference:** CONTENT-EVIDENCE-REGISTER.md §1 has partial data extracted from legacy pages (CAS#, category, standard, chemical name, molecular formula, shelf life, packing, specs tables). Stakeholder must **validate/correct** this data, not just supply missing items.

---

### P2 — Chemical Structure Data (SMILES/Molfile) ✅ MANDATORY
**Question:** Will Siflon R&D/QA supply SMILES strings or Molfile data for all 19 products for the interactive chemical structure viewer (Ketcher)?

- [ ] Yes — R&D will deliver by: ___________
- [ ] No — Ship static PNG images first (legacy images), add viewer later

---

### P3 — Document Inventory + URLs (117 docs) ✅ MANDATORY
**Question:** Will Siflon QA/RA provide the final document set for the Resources GlassFolder: 19 TDS + 19 MSDS + 19 COA (sample) + DMF files + CEP certificates (~117 documents)?

- [ ] Yes — Complete inventory with file names/URLs by: ___________
- [ ] Partial — Available now: ___________; Remaining by: ___________
- [ ] Host on Cloudflare R2 (prod) / public (dev) — confirm

---

### P4 — Regulatory Status Per Product ✅ MANDATORY
**Question:** Will Siflon RA supply per-product regulatory status table: US DMF / EDQM DMF / WHO DMF status, CEP availability, target markets where registered?

- [ ] Yes — Table by: ___________
- [ ] No — Omit from v1 product detail pages; add at P1

---

### P5 — DMF/CEP Access Gating ⬜ OPTIONAL (default: email-gate)
**Recommendation:** Email-gate for DMF/CEP downloads (verified email + region capture); open access for TDS/MSDS/COA.

- [ ] Approve default (email-gate DMF/CEP)
- [ ] Override: ___________

---

### P6 — Target Species, Dosage Forms, Withdrawal Periods ✅ MANDATORY
**Question:** Will Siflon QA supply target species, available dosage forms, and withdrawal periods per product (from TDS files)?

- [ ] Yes — Included in P1 TDS delivery
- [ ] Separate delivery by: ___________

---

### P7 — Product Categories & 19 Assignments ✅ MANDATORY (CRITICAL)
**Question:** Confirm the 5 therapeutic categories and all 19 product assignments. Legacy labels observed (with flags):

| Product | Legacy Category | Flag |
|---------|----------------|------|
| Halquinol | Feed supplement (Growth Promoter) & Antimicrobial | — |
| Enrofloxacin | **Anthelmintic** | ⚠️ Fluoroquinolone antibiotic |
| Niclosamide Piperazine Salt | Anthelmintic | — |
| Oxfendazole | anthelmintic | — |
| Toltrazuril | Antiparasitic | — |
| Albendazole | Anthelmintic | — |
| Nitroxynil | Anthelmintic | — |
| Praziquantel | Antihelmintic | ⚠️ Classically anthelmintic |
| Clorsulon | Antiparasitic agents / Agents against endoparasites | — |
| Fenbendazole | Antihelmintic | — |
| Butaphosphon | Antihelmintic | ⚠️ Ectoparasiticide |
| Oxyclozanide | Anthelmintic | — |
| Rafoxanide | Anthelmintic | — |
| Closantel Amino Compound | **(missing)** | ❌ Missing |
| Diiodosalicylic Acid | **Anthelmintic** | ⚠️ Page-sourced only |
| Closantel Base | Anthelmintic | — |
| Closantel Sodium | Anthelmintic | — |
| Niclosamide | Anthelmintic | — |
| Triclabendazole | Anthelmintic | — |

**Draft 5-category system (CONTENT_STRATEGY §1.4):**
- **Anthelmintics (8):** Albendazole, Fenbendazole, Oxfendazole, Oxyclozanide, Rafoxanide, Closantel Base, Closantel Sodium, Triclabendazole
- **Antiprotozoals (4):** Halquinol, Niclosamide Piperazine Salt, Toltrazuril, Clorsulon
- **Ectoparasiticides (3):** Butaphosphon, Nitroxynil, Diiodosalicylic Acid
- **Antibiotics (2):** Enrofloxacin, Praziquantel
- **Other (2):** Niclosamide, Closantel Amino Compound

**Required corrections from QA:**
- [ ] Enrofloxacin → Correct category: ___________
- [ ] Diiodosalicylic Acid → Confirm category: ___________
- [ ] Closantel Amino Compound → Assign category: ___________
- [ ] Praziquantel → Confirm assignment (Anthelmintic vs Antiprotozoal): ___________
- [ ] Approve draft 5-category system as written: [ ] Yes [ ] Modify: ___________

---

### P8 — Flagship Ordering on /products ⬜ OPTIONAL (default: Oxyclozanide first)
**Recommendation:** Feature Oxyclozanide ("world's largest producer" — OBSERVED claim) first, then by category.

- [ ] Approve default
- [ ] Override ordering: ___________

---

## Section 2: Contact Information (C1–C6)

### C1 — Corporate/Registered Office Address ✅ MANDATORY
**Legacy observed:** Plot No. 76 & 77, Madinaguda, Near Miyapur, Hyderabad-500050, Telangana, INDIA (from contact.html)

- [ ] Confirm as corporate HQ address
- [ ] Corrected address: ___________

---

### C2 — Technical Support Email + Pharmacovigilance Channel ✅ MANDATORY
**Legacy observed:** info@siflondrugs.com, marketing@siflondrugs.com (no technical/PV email)

- [ ] Technical support email: ___________
- [ ] Pharmacovigilance/adverse event email: ___________
- [ ] Use info@siflondrugs.com for all: [ ] Yes [ ] No

---

### C3 — Sales Email ⬜ OPTIONAL
**Legacy observed:** Phone-only (+91-9652636363) on all pages

- [ ] Add sales email: ___________
- [ ] Keep phone-only (intentional): [ ] Yes

---

### C4 — Office Hours (IST) + Support SLA ⬜ OPTIONAL
- [ ] Office hours: ___________ (e.g., Mon–Fri 9:00–18:00 IST)
- [ ] Support SLA statement: ___________ (e.g., "Response within 24 hours")

---

### C5 — Form Routing Rules ✅ MANDATORY
**Question:** Which form routes to which mailbox/CRM?

| Form Type | Route To (Email/CRM) |
|-----------|---------------------|
| Sales Enquiry | ___________ |
| Technical Support | ___________ |
| Export Enquiry | ___________ |
| Careers Application | ___________ |
| General Enquiry | ___________ |

---

### C6 — Social Profiles ⬜ OPTIONAL
**Legacy observed:** LinkedIn referenced in evidence register; Twitter/Facebook not observed

- [ ] LinkedIn: ___________
- [ ] Twitter/X: ___________
- [ ] Facebook: ___________
- [ ] Other: ___________
- [ ] None — omit social links

---

## Section 3: Manufacturing Information (M1–M3)

### M1 — Timeline Dates ⬜ OPTIONAL
**Question:** Exact years for About/History timeline:
- WHO certification year: ___________
- ISO 9001 certification year: ___________
- ISO 14001 certification year: ___________
- ISO 45001 certification year: ___________
- Kothur facility commissioning year: ___________
- 1000 MT expansion target date: ___________

---

### M2 — Facility Photographs ✅ MANDATORY
**Legacy status:** No photos exposed via audit

- [ ] Anantapur facility photos: [ ] Available now [ ] By: ___________
- [ ] Kothur facility photos: [ ] Available now [ ] By: ___________
- [ ] Neither available — use placeholder illustrations for v1

---

### M3 — Capacity Expansion Status ✅ MANDATORY
**Legacy claim:** 350 MT/yr → 1000 MT/yr planned (© 2026 page)

- [ ] Expansion to 1000 MT still current target
- [ ] Expansion already achieved — current capacity: ___________ MT/yr
- [ ] Expansion timeline changed — new target: ___________

---

## Section 4: Quality & Certification Evidence (Q1–Q6)

### Q1 — ISO Certifications ✅ MANDATORY
**Legacy status:** Not named on legacy site

- [ ] ISO 9001:2015 — [ ] Held [ ] Not held [ ] Certificate #: ___________
- [ ] ISO 14001:2015 — [ ] Held [ ] Not held [ ] Certificate #: ___________
- [ ] ISO 45001:2018 — [ ] Held [ ] Not held [ ] Certificate #: ___________

---

### Q2 — WHO-GMP Certificate Details ✅ MANDATORY
**Needed for:** Quality page + JSON-LD trust claims

- [ ] Certificate number: ___________
- [ ] Issuing authority: ___________
- [ ] Latest audit date: ___________
- [ ] Expiry date: ___________
- [ ] Certificate PDF available for Resources: [ ] Yes [ ] No

---

### Q3 — CEP/ASMF Status ⬜ OPTIONAL
- [ ] Products with CEP: ___________
- [ ] Products with ASMF/US DMF: ___________
- [ ] Products with EDQM DMF: ___________

---

### Q4 — Analytical Laboratory Inventory ⬜ OPTIONAL
- [ ] HPLC/UPLC: ___________
- [ ] GC/GC-MS: ___________
- [ ] FTIR: ___________
- [ ] UV-Vis: ___________
- [ ] Karl Fischer: ___________
- [ ] Particle Size Analyzer: ___________
- [ ] DSC/TGA: ___________
- [ ] Microbiology Lab: ___________
- [ ] Other: ___________

---

### Q5 — Audit History (Last 5 Years) ⬜ OPTIONAL
- [ ] Regulatory inspections: ___________
- [ ] Customer audits: ___________
- [ ] Self-inspections: ___________
- [ ] Provide summary for Quality page: [ ] Yes [ ] No

---

### Q6 — "World's Largest Producer of Oxyclozanide" Substantiation ✅ MANDATORY
**Legacy claim:** OBSERVED on About Us / Exports pages — legal exposure if used unfootnoted

- [ ] Source/year of claim: ___________
- [ ] Supporting documentation: ___________
- [ ] Legal review completed: [ ] Yes [ ] Pending
- [ ] If unsubstantiated: [ ] Remove claim [ ] Modify to: ___________

---

## Section 5: Careers & Job Listings (H1–H4) — Security-Critical

### H1 — Current Job Openings ✅ MANDATORY
**Legacy careers.html is COMPROMISED — cannot migrate any content**

| Title | Department | Location (Anantapur/Kothur/Hybrid) | Type (FT/Contract/Intern) | Posted Date |
|-------|------------|-----------------------------------|---------------------------|-------------|
|       |            |                                   |                           |             |
|       |            |                                   |                           |             |
|       |            |                                   |                           |             |

- [ ] Openings supplied by HR by: ___________

---

### H2 — Employer-Brand Content ⬜ OPTIONAL
- [ ] "Life at Siflon" photos: [ ] Available [ ] By: ___________ [ ] Use stock/placeholder
- [ ] Employee testimonials (video/text): [ ] Available [ ] By: ___________
- [ ] Training programs list: ___________

---

### H3 — Application Channel ⬜ OPTIONAL (default: custom form)
**Recommendation:** Custom form v1 (honeypot + rate-limit + CSRF per security plan); ATS integration at P2

- [ ] Approve default (custom form)
- [ ] Override — ATS integration required at v1: [ ] Specify ATS: ___________

---

### H4 — Careers Content Review/Approval Process ✅ MANDATORY
**Question:** Who approves job postings before publish?

- [ ] Approver name/role: ___________
- [ ] Review workflow: ___________

---

## Section 6: Missing Company Information (I1–I7)

### I1 — Legal Entity Name ✅ MANDATORY
**Legacy footer:** "Siflon Drugs" only — exact registered name needed for footer/legal/JSON-LD

- [ ] Legal entity name: ___________ (e.g., "Siflon Drugs Pvt. Ltd.")

---

### I2 — Headcount/Employee Range ⬜ OPTIONAL
**For JSON-LD Organization schema**

- [ ] Range: ___________ (e.g., "51–200")

---

### I3 — Export Country Count ✅ MANDATORY
**Legacy lists 32 (OBSERVED); LinkedIn claims 60+**

- [ ] Use 32 (legacy verified): [ ] Yes
- [ ] Confirm 60+ with evidence: ___________
- [ ] Other count: ___________

---

### I4 — Corrected Export Regions Sign-Off ✅ MANDATORY
**Legacy errors (our-exports.html): Mexico→Americas, Ethiopia→Africa, "Ethopia" typo, Turkey region, Russia (Asia assignment)**

| Country | Legacy Region | Corrected Region | Confirm |
|---------|--------------|------------------|---------|
| Mexico | (error) | Americas | [ ] |
| Ethiopia | (error) | Africa | [ ] |
| "Ethopia" | typo | Ethiopia | [ ] |
| Turkey | (check) | Middle East / Europe | [ ] |
| Russia | (check) | Europe / Asia | [ ] |

- [ ] All corrections approved
- [ ] Additional corrections: ___________

---

### I5 — Leadership Team ✅ MANDATORY
**Legacy About Us:** Founder name missing ("the founder and managing director" — blank); corrected founder is **Mr. R. Ananthaiah** (external verification)

| Name | Role | Bio | Photo |
|------|------|-----|-------|
| Mr. R. Ananthaiah | Founder & Managing Director | ___________ | [ ] |
| | | | [ ] |
| | | | [ ] |

- [ ] Complete leadership roster supplied by: ___________

---

### I6 — Group Subsidiaries Count Copy ✅ MANDATORY
**Legacy says "5 major areas" but lists 6**

- [ ] Confirm new site will say "6 major areas" / "6 subsidiaries"
- [ ] Corrected wording: ___________

---

### I7 — Founding-Year Copy ⬜ OPTIONAL (default decided)
**Default:** "Siflon Group founded 1996; Siflon Drugs subsidiary started 1999" (both OBSERVED)

- [ ] Approve default
- [ ] Override: ___________

---

## Section 7: Technical Decisions (T1–T10)

### T1 — Chemical Structure Viewer ⬜ OPTIONAL (default: Ketcher)
**Recommendation:** Ketcher (interactive, open-source); only if P2 structure data delivered. Ship static SVG first if data not ready.

- [ ] Approve default
- [ ] Override: ___________

---

### T2 — Export Map Tech ⬜ OPTIONAL (default: static SVG v1)
**Recommendation:** Static SVG with region colour-coding; MapLibre only if data-driven country detail requested.

- [ ] Approve default
- [ ] Override: ___________

---

### T3 — Search ⬜ OPTIONAL (default: Fuse.js)
**Recommendation:** Fuse.js client-side v1 (19 products); Meilisearch at P1 if catalog grows >50.

- [ ] Approve default
- [ ] Override: ___________

---

### T4 — News/Careers CMS ⬜ OPTIONAL (default: static MDX)
**Recommendation:** Static MDX v1 (git-versioned, zero runtime); Sanity at P1 if posting cadence >2/week.

- [ ] Approve default
- [ ] Override: ___________

---

### T5 — Document Hosting ⬜ OPTIONAL (default: R2 prod, /public dev)
**Recommendation:** R2 (prod) + signed-URL access for gated docs.

- [ ] Approve default
- [ ] Override: ___________

---

### T6 — Multi-Language ⬜ OPTIONAL (default: English-only v1, i18n-ready)
- [ ] Approve English-only v1
- [ ] Add Hindi/Spanish/Portuguese for key markets at v1: ___________

---

### T7 — Careers Applications ⬜ OPTIONAL (see H3)
- [ ] Confirmed per H3 above

---

### T8 — 301 Redirect Map Sign-Off ✅ MANDATORY (blocks cutover, not build)
**Confirmed slugs discovered (EXISTING-WEBSITE-AUDIT.md, CONTENT-EVIDENCE-REGISTER.md §11):**

| Legacy URL | New URL |
|------------|---------|
| /products.html?id=3..21 | /products/[slug] |
| /halquinol.html | /products/halquinol |
| /enrofloxacin.html | /products/enrofloxacin |
| /niclosamide-piperazine-salt.html | /products/niclosamide-piperazine-salt |
| /oxfendazole.html | /products/oxfendazole |
| /toltrazuril.html | /products/toltrazuril |
| /albendazole.html | /products/albendazole |
| /nitroxynil.html | /products/nitroxynil |
| /praziquantel.html | /products/praziquantel |
| /clorsulon.html | /products/clorsulon |
| /fenbendazole.html | /products/fenbendazole |
| /butaphosphon.html | /products/butaphosphon |
| /oxyclozanide.html | /products/oxyclozanide |
| /rafoxanide.html | /products/rafoxanide |
| /closantel-amino-compound.html | /products/closantel-amino-compound |
| /diiodosalicylic-acid.html | /products/diiodosalicylic-acid |
| /closantel-base.html | /products/closantel-base |
| /closantel-sodium.html | /products/closantel-sodium |
| /niclosamide.html | /products/niclosamide |
| /triclabendazole.html | /products/triclabendazole |
| /careers.html | /careers (410 or redirect) |

**Note:** Requires P7 category confirmation for product slug stability.

- [ ] Redirect map approved as written
- [ ] Modifications needed: ___________

---

### T9 — Legacy careers.html Takedown ✅ MANDATORY (highest priority, security)
**Action:** Coordinate with Siflon IT immediately to take compromised page offline / return 410 — independent of new-site build.

- [ ] Siflon IT notified: [ ] Yes [ ] By: ___________
- [ ] Takedown target date: ___________

---

### T10 — News at Launch ⬜ OPTIONAL (default: omit if not supplied)
**Recommendation:** 3–5 seed articles (capacity expansion, WHO-GMP, Kothur facility) or omit News section from v1.

- [ ] Supply seed articles by: ___________
- [ ] Omit News section from v1: [ ] Yes

---

## Sign-Off

**Stakeholder Name:** _________________________  
**Role:** _________________________  
**Date:** _________________________  
**Signature:** _________________________

**Project Lead Acknowledgement:** _________________________  
**Date:** _________________________