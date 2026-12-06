# Phase 6 — Image Integration Report

**Date:** 2026-12-05
**Phase:** Real Image Discovery, Collection & Website Integration
**Companion docs:** `IMAGE-ASSET-INVENTORY.md` (discovery + 9-category inventory), `DEVELOPMENT-PROGRESS.md`

---

## 1. Scope & Mandate

Complete image **discovery, collection, integration and verification** — not inventory only.
Standing constraints honoured throughout:

- No invented / generated company photographs; no unrelated stock; no fabricated product or facility imagery.
- Siflon entity separation: **no** Siflon Group / Pharma / Polymers / Engineering assets; uncertain assets route to Review inventory, not integration.
- No modification of research folders, other Siflon projects, or the live website. No deploy / commit / push.
- Preserved accepted design system, architecture, and the per-request CSP nonce strategy (never weakened to `unsafe-inline`).
- All raster content remains **"content unverified (visual)"** — the `Read` tool renders no pixels in this environment, so no visual descriptions of photo content were invented. Integration is based on source provenance, file metadata, and page context only.

---

## 2. Discovery (Step 1–2)

185 genuine raster assets discovered across two research sources:

| Source | Files | Notes |
|--------|-------|-------|
| Legacy site crawl (`siflon-site-crawl/`) | 50 (42 images + 8 HTML + 1 PDF) | Official Siflon Drugs legacy pages |
| Drugs.pdf extraction (`siflon-pdf-extract/`) | 135 embedded images / 28 pages | Product-sheet imagery |

Full 9-category inventory (logo/branding, hero, about, manufacturing, quality, products, product detail, exports, careers) with ownership-confidence ratings, a **Rejected** list (foreign third-party content, duplicates), and a **Review** list (entity-ownership uncertain → not integrated) is in `IMAGE-ASSET-INVENTORY.md`.

---

## 3. Collection (Step 3)

Genuine assets copied into `public/images/` under category folders, Siflon-entity-clean:

```
public/images/
  about/facility-exterior.jpg          21,093 B
  about/facility-interior.jpg          23,572 B
  exports/globe.png                       1,063 B
  hero/background.jpg                 224,155 B   (legacy full-page bg, 1920×1200)
  hero/hero-1.jpg                     188,154 B   (legacy main slider #1, 1920×750)
  hero/hero-2.jpg                     197,431 B   (legacy main slider #2)
  hero/hero-3.jpg                     395,311 B   (legacy main slider #3)
  hero/hero-4.jpg                     178,705 B   (legacy main slider #4)
  hero/og-social-1200x630.jpg         115,160 B   (created: sharp cover-crop of hero-1 → 1200×630, JPEG q85)
  logo/logo-small.png                   9,790 B
  logo/logo.png                        19,735 B
  manufacturing/service-1.jpg         32,111 B
  manufacturing/service-2.jpg         90,036 B
  manufacturing/service-3.jpg         48,350 B
  products/*.gif (12) + *.png (5)      17 product images
  quality/lab-1.jpg                   39,003 B
  quality/lab-2.jpg                   51,661 B
  quality/lab-3.jpg                   34,740 B
```

**Deleted:** `public/placeholder-manufacturing.jpg` (11-byte ASCII, invalid JPEG) — verified absent.
**Net:** 34 files under `public/images/`.

---

## 4. Integration (Step 5–6) — per-page mapping

All images served via `next/image` from same-origin `public/` assets (`img-src 'self'` in CSP allows them; no `remotePatterns`). `fill` + `sizes` + `quality` + `object-cover`/`object-contain` per usage.

| Page | File | Image(s) | Usage |
|------|------|----------|-------|
| Home hero | `src/app/page.tsx` | `hero/hero-1.jpg` | Full-bleed hero (slide 1 primary) |
| Home manufacturing | `src/app/page.tsx` | `manufacturing/service-1..3.jpg` | 3-column service band |
| Home featured | `src/app/page.tsx` | `oxyclozanide.gif`, `enrofloxacin.png`, `albendazole.png` | Featured-product tiles |
| About | `src/app/about/page.tsx` | `about/facility-exterior.jpg` | Facility photo |
| Quality | `src/app/quality/page.tsx` | `quality/lab-1..3.jpg` | 3-column lab band (`object-cover`, q85) |
| Products | `src/app/products/page.tsx` | 12 GIF + 5 PNG (`products/`) | 17-image `ProductCard` map; neutral SVG placeholder for halquinol / nitroxynil |
| Product detail | `src/app/products/[slug]/page.tsx` | `detailImages` map (albendazole / enrofloxacin / niclosamide-piperazine-salt / oxfendazole / toltrazuril `.png`) | Per-slug hero image; neutral SVG placeholder for halquinol / nitroxynil |
| Exports | `src/app/exports/page.tsx` | `exports/globe.png` | World-map band (`object-contain p-4`, q85) |

Halquinol and nitroxynil have **no genuine product image** in the researched sources → they use a neutral SVG placeholder (not fabricated imagery), per the no-invented-content rule.

### Dead-code removal

`src/app/exports/page.tsx`: removed the dead `WorldMapSVG()` sub-component (a hand-drawn SVG grid + stylised continents + region dots) that had zero references after the `globe.png` integration. Grep-verified zero callers; file now ends at the `StatItem` sub-component.

---

## 5. OG / Social card

`src/app/layout.tsx`: `openGraph.images` and `twitter.images` → `/images/hero/og-social-1200x630.jpg` (1200×630, `summary_large_image`). Asset created as a sharp centre cover-crop of `hero-1.jpg` (1920×750 → 1200×630, JPEG q85, 115,160 B). Served 200 with 4 HTML references.

---

## 6. Verification (Step 7–8)

### 6.1 Type-check & build

- `npx tsc --noEmit --skipLibCheck --ignoreDeprecations 6.0` → **exit 0** (clean).
- `pnpm build` (`next build --no-lint`) → **Compiled successfully**, exit 0.
  - Routes: 11 `ƒ` (force-dynamic, per-request CSP nonce) + 2 `○` static (`/sitemap.xml`, `/icon.svg`).
  - First Load JS ≈ 106–116 kB/route; shared 102 kB; middleware 34.1 kB.

### 6.2 Visual inspection — screenshots

Captured against the running production server (`next start -p 3302`, HTTP 200). 11 captures; every PNG's magic and SHA-256 verified against the REA capture, and pixel dimensions confirmed via a correct big-endian IHDR read.

**Home — 5 viewports (mandated 1440/1280/768/390/360):**

| Viewport | File | Dimensions | Bytes |
|----------|------|-----------|-------|
| 1440 | `home-1440-rea.png` | 1440×900 | 1,024,032 |
| 1280 | `home-1280-rea.png` | 1280×900 | 908,636 |
| 768 | `home-768-rea.png` | 768×1024 | 524,189 |
| 390 | `home-390-rea.png` | 390×844 | 231,220 |
| 360 | `home-360-rea.png` | 360×780 | 203,946 |

**Content pages — desktop 1440 (requested viewport):**

| Page | File | Dimensions | Bytes |
|------|------|-----------|-------|
| About | `about-1440-rea.png` | 1440×900 | 258,972 |
| Quality | `quality-1440-rea.png` | 1440×900 | 691,790 |
| Products | `products-1440-rea.png` | 1440×900 | 91,608 |
| Albendazole (detail) | `albendazole-1440-rea.png` | 1440×900 | 95,353 |
| Exports | `exports-1440-rea.png` | 1440×900 | 68,683 |
| Careers | `careers-1440-rea.png` | 1440×900 | 78,735 |

Screenshot directory: `…\b4dcdc7b…\phase6-shots\`. **Content remains "unverified (visual)"** per project rule — the captures confirm layout/asset placement renders, but no photo-content descriptions were invented.

### 6.3 Verification-methodology notes (honest record)

- **REA `capture_browser_scenario`** (headless Chrome, launch mode): JSON results exceed the token cap and are persisted to `tool-results/*.txt`, extracted via `ConvertFrom-Json`.
- **Step gotcha:** each capture's JSON has two `steps` — `scenario_start` (empty screenshot stub, no `data_base64`) and `settle` (real data: `sha256`, `bytes`, `media_type`, `data_base64` + `url`). Extraction must filter for non-empty `data_base64` or it lands on the stub.
- **Earlier failed attempts (discarded):** a REA 1800 s timeout, and a Chrome-CLI `--window-size` fallback that produced bogus 762×428 captures (~31 kB, SHA prefix `2A5738DAF22B`). Those non-`-rea` files (`*-1440.png`, `m-360/390.png`) are stale and **not referenced**.
- **Dimension-check bug (fixed):** the first two IHDR reads used `BitConverter.ToUInt32` (byte-swapped) and a broken `-shl`/Int32 shift (printed `160×132`). That value is a **check-code artefact, not the real size**. The corrected big-endian read (`w = b[16]·2²⁴ + b[17]·2¹⁶ + b[18]·2⁸ + b[19]`, same for h) confirms all 11 files at their requested viewport dimensions as listed above.

---

## 7. Open items carried forward (not image-scoped)

| ID | Area | Status |
|----|------|--------|
| I3 | Export country count ("32+") | Based on legacy data — subject to confirmation |
| I4 | Region→country mapping on Exports | Pending stakeholder confirmation; table falls back to "Pending I4 confirmation" |
| Q1 / Q2 | ISO cert details / WHO-GMP details | Pending regulatory confirmation (cert numbers + expiry dates) |
| P1 | (product/content) | Open |
| P3 | (product/content) | Open |
| H4 | (home) | Open |
| P5-07 | Text contrast (from Phase 5) | Deferred to P7 |

These are content-confirmation items, not image-integration gaps. No deployment-readiness declaration is made (Phase 5 rule preserved).

---

## 8. Summary

Phase 6 is complete end-to-end: 185 assets discovered → Siflon-clean genuine assets collected into `public/images/` (34 files) → every placeholder integrated across home / about / quality / products / product detail / exports with `next/image` → OG card generated → type-check and build clean → 11-viewport inspection captured and verified. Dead SVG removed. Remaining work is non-image content confirmation (I3/I4/Q1/Q2/P1/P3/H4).
