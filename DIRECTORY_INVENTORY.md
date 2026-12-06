# Siflon Drugs Website - Source Directory Inventory

**Source Directory:** `C:\Users\uniqu\Downloads\wetransfer_siflon_2026-10-31_0646\current website data\`
**Generated:** 2026-11-27
**Purpose:** Complete inventory of all research files for the Siflon Drugs website project

---

## Root Directory: `current website data/`

| File | Size | Type | Category | Description |
|------|------|------|----------|-------------|
| `Cipla_Website_Competitive_Research.pdf` | 694 KB | PDF | Competitor Research | Competitive analysis of Cipla website |
| `Dr_Reddys_Website_Competitive_Research.pdf` | 762 KB | PDF | Competitor Research | Competitive analysis of Dr. Reddy's website |
| `Pfizer_Website_Competitive_Research.pdf` | 721 KB | PDF | Competitor Research | Competitive analysis of Pfizer website |
| `Reliance_Industries_Website_Competitive_Research.pdf` | 1.06 MB | PDF | Competitor Research | Competitive analysis of Reliance Industries website |
| `Siflon_Competitor_Website_Comparison_Matrix.pdf` | 337 KB | PDF | Competitor Research | Cross-competitor comparison matrix |
| `Siflon_Drugs_Website_Competitive_Research.docx` | 66 KB | DOCX | Siflon Reference | Siflon Drugs competitive research (Word) |
| `Siflon_Drugs_Website_Competitive_Research.pdf` | 846 KB | PDF | Siflon Reference | Siflon Drugs competitive research (PDF) |
| `website_evidence.txt` | 21 KB | TXT | Siflon Reference | Legacy Siflon Drugs website audit (WebFetch) |
| `homepage_evidence.txt` | 10 KB | TXT | Siflon Reference | Homepage evidence capture |
| `homepage_evidence (1).txt` | 8 KB | TXT | Siflon Reference | Additional homepage evidence |
| `homepage_evidence (2).txt` | 9 KB | TXT | Siflon Reference | Additional homepage evidence |
| `siflon-group-final-implementation-reference.pdf` | 1.08 MB | PDF | Siflon Reference | Siflon Group implementation reference |
| `siflon-group-final-implementation-reference (1).pdf` | 1.08 MB | PDF | Siflon Reference | Duplicate of above |
| `sun-pharma-research-siflon-blueprint.pdf` | 552 KB | PDF | Competitor Research | Sun Pharma research blueprint |
| `sun-pharma-verified-siflon-blueprint-corrected.pdf` | 682 KB | PDF | Competitor Research | Corrected Sun Pharma blueprint |

**Total Root Files:** 15 files (7.9 MB)

---

## Subdirectory: `current website data/drugs data/`

| File | Size | Type | Category | Description |
|------|------|------|----------|-------------|
| `Siflon_Drugs_Website_Competitive_Research.docx` | 66 KB | DOCX | Siflon Reference | Siflon Drugs competitive research (Word) |
| `Siflon_Drugs_Website_Competitive_Research.pdf` | 846 KB | PDF | Siflon Reference | Siflon Drugs competitive research (PDF) |
| `website_evidence.txt` | 21 KB | TXT | Siflon Reference | Legacy Siflon Drugs website audit |

**Total Drugs Data Files:** 3 files (933 KB)

---

## File Type Summary

| Type | Count | Total Size | Purpose |
|------|-------|------------|---------|
| PDF | 13 | ~8.3 MB | Competitor research, blueprints, references |
| DOCX | 2 | ~132 KB | Editable competitive research documents |
| TXT | 4 | ~49 KB | Evidence/audit captures from WebFetch |

---

## Website Categories Identified

### Competitor Research (5 competitors)
1. **Cipla** - `Cipla_Website_Competitive_Research.pdf`
2. **Dr. Reddy's** - `Dr_Reddys_Website_Competitive_Research.pdf`
3. **Pfizer** - `Pfizer_Website_Competitive_Research.pdf`
4. **Reliance Industries** - `Reliance_Industries_Website_Competitive_Research.pdf`
5. **Sun Pharma** - `sun-pharma-research-siflon-blueprint.pdf` + `sun-pharma-verified-siflon-blueprint-corrected.pdf`

### Cross-Competitor Analysis
- `Siflon_Competitor_Website_Comparison_Matrix.pdf` - Comparison matrix across all competitors

### Siflon Reference Materials
- `Siflon_Drugs_Website_Competitive_Research.docx/.pdf` - Siflon-specific competitive research
- `website_evidence.txt` - Legacy website audit (critical: careers.html compromised)
- `homepage_evidence*.txt` (3 files) - Homepage content captures
- `siflon-group-final-implementation-reference.pdf` (2 copies) - Group implementation reference

---

## Critical Findings from Evidence Files

### Legacy Siflon Drugs Website (`website_evidence.txt`)
- **7-slot top nav**: Home, About Us, Products (19 APIs mega-dropdown), Quality, Exports, Careers, Contact Us
- **19 Veterinary APIs** confirmed (Halquinol, Enrofloxacin, Niclosamide Piperazine Salt, Oxfendazole, Toltrazuril, Albendazole, Nitroxynil, Praziquantel, Clorsulon, Fenbendazole, Butaphosphon, Oxyclozanide, Rafoxanide, Closantel Amino Compound, Diiodosalicylic Acid, Closantel Base, Closantel Sodium, Niclosamide, Triclabendazole)
- **Key claims**: "WORLD'S LARGEST PRODUCER OF OXYCLOZANIDE", "DEVELOPING RESEARCH ALLIANCES TO HELP DRIVE INNOVATION"
- **Founded**: 1996 (Siflon Group) / 1999 (Siflon Drugs subsidiary)
- **Founder**: Mr. R. Ananthaiah (chemical engineer, state's best entrepreneur 2002-2003)
- **Manufacturing**: Anantapur (AP), Kothur (Telangana) - 350 MT/yr expanding to 1000 MT/yr
- **WHO certified** facilities
- **32 export destinations** across 5 regions (with categorization errors)
- **CRITICAL SECURITY FINDING**: `careers.html` serves Indonesian gambling content (BEJO88 slot site)

### Homepage Evidence Files
Three separate captures of homepage content for cross-verification.

---

## Next Steps for Research Phase

1. **Evidence Register** - Create structured register with page numbers, evidence status, confidence levels
2. **Sitemap/IA** - Define information architecture for new Siflon Drugs website
3. **Design Strategy** - Extract design patterns from competitor PDFs and phase2 design system
4. **Technical Plan** - Next.js 15, TypeScript, Tailwind v4, GlassFolder components
5. **Content Strategy** - Map legacy content to new structure, identify gaps

---

## File Naming Convention for New Project

```
siflon-drugs-website-new/
├── DIRECTORY_INVENTORY.md (this file)
├── EVIDENCE_REGISTER.md
├── SITEMAP.md
├── DESIGN_STRATEGY.md
├── TECHNICAL_PLAN.md
├── CONTENT_STRATEGY.md
└── (implementation files...)
```