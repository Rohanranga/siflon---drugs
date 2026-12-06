# Siflon Drugs Website - Technical Plan

**Generated:** 2026-11-27
**Based on:** Evidence Register, Sitemap, Design Strategy, Phase2 Design System, Siflon Group Website (reference implementation)
**Stack Baseline:** Next.js 15 + TypeScript + Tailwind CSS v4 + OpenNext Cloudflare
**Status:** DRAFT - For Review

---

## 1. Technology Stack

### 1.1 Core Framework (Proven in Siflon Group Project)

| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| **Framework** | Next.js (App Router) | 15.5.x | Same major as siflon-group-website-new |
| **Language** | TypeScript (strict) | 5.x | `strict: true`, `noUncheckedIndexedAccess` |
| **Styling** | Tailwind CSS | 4.x | `@tailwindcss/postcss` plugin, CSS-first config |
| **Package Manager** | pnpm | 11.x | pnpm v11 workspace-compatible |
| **Deployment** | OpenNext Cloudflare | 1.20.x | Edge Workers target (Linux) |
| **Testing** | Playwright | latest | Multi-viewport, visual regression |
| **Quality** | ESLint + Prettier | - | `eslint-config-next` (ESLint 9 flat config) |
| **Analytics** | Plausible (primary) + GA4 (optional) | - | Cookieless, privacy-first |

### 1.2 Additional Libraries (vs Siflon Group)

| Purpose | Library | Version | Justification |
|---------|---------|---------|---------------|
| **Smooth Scroll** | `lenis` | 1.x | Phase2 pattern, 60fps scroll |
| **Animation** | `gsap` + `ScrollTrigger` | 3.x | Reveal animations, timeline |
| **Canvas Map** | `deck.gl` / `maplibre-gl` | latest | Export interactive map (P1, Phase 2) |
| **Chemical Structure** | `ketcher` / `smiles-drawer` | latest | Product detail structure viewer (P1) |
| **Search** | `meilisearch` (server) + `meilisearch` client | 1.x | Typo-tolerant product search (P1) |
| **CMS** | `sanity` (if adopted) | latest | News/Careers/job posts (Phase 3) |
| **Forms** | `react-hook-form` + `zod` | latest | Validated contact/enquiry forms |
| **Data** | `swr` or native fetch | - | Document lists, registration matrix |
| **PDF Rendering** | Native browser (iframe/embed) | - | Document preview without extra deps |
| **Icons** | `lucide-react` | latest | Phase2 pattern |
| **Markdown/MDX** | `next-mdx-remote` | 6.x | News articles, static content |

### 1.3 What NOT to Use (Decision Log)

| Rejected | Reason |
|----------|--------|
| Redux/State management libraries | Next.js Server Components + React state sufficient |
| Three.js | Deck.gl more appropriate for map data; 3D overkill |
| WordPress Headless | Operational overhead; content is mostly structured (products/certs) |
| Contentful | Sanity preferred (structured, real-time, free tier, better DX) - decide in Phase 3 |
| i18n libraries | English-only v1; keep architecture i18n-ready (locale prefix optional) |

---

## 2. Project Structure

### 2.1 Directory Layout

```
siflon-drugs-website-new/
├── app/
│   ├── (marketing)/                    # Marketing site group
│   │   ├── layout.tsx                  # Root marketing layout (header/footer)
│   │   ├── page.tsx                    # / (Homepage)
│   │   ├── about/page.tsx              # /about
│   │   ├── products/
│   │   │   ├── page.tsx                # /products (listing + filters)
│   │   │   └── [slug]/page.tsx         # /products/[slug] (19 SSG pages)
│   │   ├── quality/page.tsx            # /quality
│   │   ├── exports/page.tsx            # /exports
│   │   ├── careers/
│   │   │   ├── page.tsx                # /careers (listings)
│   │   │   └── [job-slug]/page.tsx     # /careers/[job-slug]
│   │   ├── contact/page.tsx            # /contact
│   │   ├── resources/page.tsx          # /resources (GlassFolder library)
│   │   └── news/
│   │       ├── page.tsx                # /news
│   │       └── [slug]/page.tsx         # /news/[slug]
│   ├── api/
│   │   ├── enquiry/route.ts            # POST contact/enquiry forms
│   │   ├── documents/route.ts          # GET document inventory (from metadata)
│   │   └── robots/route.ts             # /api/robots → /robots.txt
│   ├── sitemap.ts                      # Dynamic sitemap (all 82 pages)
│   ├── robots.ts                       # Dynamic robots
│   └── not-found.tsx                   # 404 with suggestions
├── components/
│   ├── layout/
│   │   ├── header.tsx                  # Fixed glass header
│   │   ├── mega-dropdown.tsx           # Products mega-nav (client)
│   │   ├── footer.tsx
│   │   └── mobile-nav.tsx              # Drawer + accordion
│   ├── ui/
│   │   ├── glass-folder-cards.tsx      # Ported from phase2 (874 lines)
│   │   ├── frosted-glass.tsx           # glass-1/2/3 components
│   │   ├── mono-label.tsx
│   │   ├── canvas-artwork.tsx          # Per-category canvas recipe
│   │   ├── reveal.tsx                  # IntersectionObserver + GSAP
│   │   ├── section.tsx                 # Consistent section wrapper
│   │   ├── card.tsx                    # Base card
│   │   ├── button.tsx                  # Variants: primary/ghost/outline
│   │   ├── badge.tsx                   # Category/certification badges
│   │   ├── table.tsx                   # Spec tables (responsive)
│   │   └── form-field.tsx              # Labeled input with a11y
│   ├── products/
│   │   ├── product-card.tsx            # GlassFolder product variant
│   │   ├── product-grid.tsx
│   │   ├── product-filters.tsx         # Sidebar (client)
│   │   ├── spec-table.tsx
│   │   ├── doc-access-panel.tsx        # Sticky right column
│   │   └── structure-viewer.tsx        # Ketcher/SMILES (P1)
│   ├── exports/
│   │   ├── export-map.tsx              # Deck.gl/Canvas map (P1)
│   │   └── registration-matrix.tsx
│   ├── forms/
│   │   ├── enquiry-form.tsx
│   │   ├── contact-form.tsx
│   │   └── job-application-form.tsx    # Careers (security-hardened)
│   └── seo/
│       └── json-ld.tsx                 # Per-page schema component
├── lib/
│   ├── site.ts                         # Site metadata (name, url, socials)
│   ├── canvas-artwork.ts               # Recipe engine (ported + extended)
│   ├── animations.ts                   # Lean/fan/parallax helpers
│   ├── geo.ts                          # Region logic, country data
│   ├── search.ts                       # Meilisearch client (P1)
│   └── utils.ts                        # cn(), formatters
├── data/                               # Static data (git-versioned)
│   ├── products.ts                     # 19 APIs: full spec, CAS, docs
│   ├── product-categories.ts           # 5 categories
│   ├── certifications.ts               # WHO-GMP, ISO suite, CEP
│   ├── facilities.ts                   # Anantapur, Kothur
│   ├── export-markets.ts               # 32+ countries, regions, status
│   ├── company.ts                      # Identity, timeline, group companies
│   ├── resources.ts                    # Document inventory (4 folders)
│   ├── careers.ts                      # Departments, process steps
│   └── news.ts                         # Initial articles (MDX fallback)
├── content/
│   └── news/                           # MDX articles (if no CMS)
│       ├── 2025-q1-expansion.md
│       └── ...
├── public/
│   ├── documents/                      # TDS, MSDS, COA, certificates (PDFs)
│   │   ├── tds/oxyclozanide-tds.pdf
│   │   ├── mds/
│   │   ├── coa/
│   │   ├── dmf/
│   │   ├── cep/
│   │   ├── certificates/
│   │   └── corporate/
│   ├── images/
│   │   ├── facilities/
│   │   ├── leadership/
│   │   └── news/
│   └── favicon/
├── styles/
│   └── globals.css                     # @theme tokens, glass system
├── types/
│   └── index.ts                        # Product, Cert, Country, Job types
├── scripts/
│   ├── generate-redirects.ts           # Legacy URL → new URL map
│   ├── document-inventory.ts           # Build-time PDF manifest
│   └── export-matrix.ts               # Product × Country status generation
├── playwright.config.ts
├── tests/
│   ├── visual/                         # Screenshot baselines
│   └── e2e/                            # User flows
├── next.config.ts                      # OpenNext + redirects + headers
├── opennext.config.ts
├── wrangler.jsonc
├── package.json
├── pnpm-workspace.yaml                 # ⚠️ OMIT for Cloudflare (per group project fix)
├── tsconfig.json
├── eslint.config.mjs
├── postcss.config.mjs
└── package-lock handled by pnpm
```

### 2.2 Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| **All P0 pages static (SSG)** | Product data is curated in `data/products.ts`; no runtime API needed for v1 |
| **Careers as CMS-driven (P1)** | Job postings need frequent updates without deploy; Sanity or static JSON |
| **Documents as static files** | PDFs served from Cloudflare R2/CDN; inventory in `data/resources.ts` |
| **Legacy redirects in `next.config`** | 301 map from SITEMAP.md appendix |
| **Security headers middleware** | CSP, X-Frame-Options, HSTS on all responses |

---

## 3. Data Models

### 3.1 Product (Core - 19 instances)

```typescript
// types/index.ts
export interface Product {
  slug: string;                    // 'oxyclozanide'
  name: string;                    // 'Oxyclozanide'
  category: ProductCategory;       // 'anthelmintic'
  cas: string;                    // '2277-92-1'
  molecularFormula: string;       // 'C13H8Cl2N2O2'
  molecularWeight: number;        // 315.68
  appearance: string;
  solubility: string;
  assay: string;                  // '≥ 98.0%'
  pharmacopoeia: string[];        // ['IP', 'BP', 'USP', 'EP']
  therapeuticClass: string;       // 'Anthelmintic (Salicylanilide)'
  targetSpecies: string[];        // ['Cattle', 'Sheep', 'Goats']
  dosageForms: string[];          // ['Oral suspension', 'Bolus', 'Premix']
  withdrawalPeriod?: string;      // 'Meat: 7 days | Milk: 3 days'
  isFlagship?: boolean;           // Oxyclozanide = true
  docs: {
    tds?: string;                 // '/documents/tds/oxyclozanide-tds.pdf'
    mds?: string;
    coa?: string;
    stability?: string;
    dmf?: string;                 // Gated
    cep?: string;
  };
  canvas: CanvasRecipe;           // Colour recipe for artwork
  specs: Record<string, string>;  // Free-form additional specs
}

export type ProductCategory =
  | 'anthelmintic'
  | 'antiprotozoal'
  | 'ectoparasiticide'
  | 'antibiotic'
  | 'other';

export interface CanvasRecipe {
  hue: number;
  saturation: number;
  lightness: number;
  accent?: string;
  motif?: 'molecule' | 'crystal' | 'wave' | 'grid';
}
```

### 3.2 Export Market

```typescript
export interface ExportMarket {
  country: string;                // 'Pakistan'
  region: Region;                 // 'asia' (corrected geo)
  status: 'registered' | 'pending' | 'new-market';
  registeredProducts: string[];   // slugs
  registeredSince?: string;       // '2018'
  renewalDue?: string;            // '2028'
  localAgent?: string;
}

export type Region = 'asia' | 'europe' | 'africa' | 'middle-east' | 'americas';
```

### 3.3 Certification

```typescript
export interface Certification {
  id: string;
  name: string;                   // 'WHO-GMP'
  authority: string;              // 'WHO / CDSCO'
  certificateNo?: string;
  validFrom?: string;
  validUntil?: string;
  scope: string[];                // facilities
  document?: string;              // PDF path
  badge: 'active' | 'pending';
}
```

### 3.4 Document Inventory (Resources Page)

```typescript
// data/resources.ts (extended from phase2 pattern)
export interface FolderDocument {
  name: string;
  type: 'tds' | 'mds' | 'coa' | 'dmf' | 'cep' | 'certificate' | 'brochure' | 'report';
  size: string;                   // '2.1 MB'
  updated?: string;               // '2025-06'
  href?: string;                  // PDF URL
  gated?: boolean;                // DMF/CEP require email-gate
}

export interface ResourceFolder {
  id: string;                    // 'api-dossiers'
  title: string;
  subtitle: string;
  accent: 'ember' | 'deep-blue' | 'emerald' | 'dusk';
  dark?: boolean;
  docs: FolderDocument[];
}
```

### 3.5 Job Posting (Careers)

```typescript
export interface JobPosting {
  slug: string;
  title: string;
  department: Department;
  location: 'Anantapur' | 'Kothur' | 'Hyderabad';
  type: 'full-time' | 'contract' | 'intern';
  postedDate: string;            // ISO
  validUntil: string;
  responsibilities: string[];
  requirements: string[];
  salaryRange?: string;          // '₹X - Y LPA' (optional)
  applyHref?: string;            // ATS link OR '/careers/#apply'
}
```

---

## 4. API & Integration Strategy

### 4.1 Form Handling (Enquiry/Contact/Apply)

**Approach:** Server Actions (Next.js 15) + Cloudflare R2/Queue for persistence

```
POST /api/enquiry
├─ Validate (zod schema)
├─ Spam check (honeypot field, rate-limit 5/min/IP via CF Rate Limiting)
├─ Sanitize (strip HTML, whitelist fields)
├─ Persist:
│   ├─ Primary: Cloudflare Durable Object or KV (enquiry queue)
│   ├─ Notify: Email (Resend API) → sales@siflondrugs.com
│   └─ Log: Cloudflare Logs (30-day retention, SIEM export)
└─ Response: 200 + success message (never echo user data back)
```

**Security Requirements (Careers Critical):**
- [ ] CSRF token on all forms
- [ ] Rate limiting: 5 submissions/min/IP, 20/day/IP
- [ ] Honeypot field (hidden `website` field)
- [ ] Input sanitization: `escapeHtml`, length caps, type checks
- [ ] CSP: `form-action 'self'`
- [ ] No PII in logs
- [ ] GDPR-compliant retention (30 days → delete)
- [ ] No external iframes

### 4.2 Document Serving

**Approach:** Static files in `/public/documents/` → Cloudflare R2 on production

```
GET /documents/tds/oxyclozanide-tds.pdf
├─ Cache-Control: public, max-age=604800 (7 days)
├─ Content-Disposition: attachment; filename="..."
├─ X-Frame-Options: SAMEORIGIN
└─ Tracking: Download events → Plausible custom event
```

**Gated Documents (DMF/CEP):**
```
GET /api/documents/[id]?gate=email
├─ If not gated: direct file URL
├─ If gated + no email: render gate form (collect email)
└─ If gated + email valid: signed URL (CF signed URL, 1hr expiry)
```

### 4.3 Search (P1 - Meilisearch)

```
Index: products
├─ Fields: name, cas, category, therapeuticClass, targetSpecies
├─ Facets: category, certification[]
├─ Typo tolerance: 2
├─ Min word length: 3
└─ Search API: /api/search (edge function, 100ms budget)
```

**Fallback (v1):** Client-side fuzzy search via `Fuse.js` over 19 products (trivial dataset) - **recommended for v1**, Meilisearch only if >50 products.

---

## 5. Security Architecture

### 5.1 Headers (All Pages)

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-ancestors 'self'; object-src 'none'
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

### 5.2 Dependency Security

- [ ] `pnpm audit` in CI (fail on critical/high)
- [ ] Renovate bot for dependency updates
- [ ] Lockfile committed (pnpm-lock.yaml)
- [ ] No `npm start` scripts from untrusted packages

### 5.3 Content Security (Careers Focus - Per Critical Finding)

**Context:** Legacy careers.html was compromised (Indonesian gambling content BEJO88). New site MUST:

- [ ] No server-side includes from external hosts
- [ ] CMS content sanitized server-side (strip `<script>`, event handlers, `javascript:` URLs)
- [ ] Weekly vulnerability scan (OWASP ZAP in CI)
- [ ] Anomaly detection: unexpected external requests, form submissions to non-siflon endpoints
- [ ] Uptime + content monitoring (verify careers page serves expected H1)
- [ ] Incident response: DNS failover to clean static mirror on compromise detection

---

## 6. Performance Budget

| Metric | Target | Measurement |
|--------|--------|-------------|
| **First Load JS** | < 200 kB | Lighthouse (shared chunks excluded) |
| **LCP** | < 2.5s (4G, Moto G4 profile) | Lighthouse + RUM |
| **INP** | < 200ms | RUM (Playwright) |
| **CLS** | < 0.1 | Lighthouse |
| **TTFB** | < 200ms (edge) | Cloudflare Analytics |
| **Bundle (app dir)** | < 150 kB gz | `next build` output |
| **Images** | WebP/AVIF, < 100 kB each | `next/image` |
| **Canvas animations** | 60fps, < 5ms frame time | DevTools profiler |
| **Map render** | < 1s first paint (32 countries) | Playwright |

**Optimization Strategies:**
- Static SSG for all P0 pages
- `next/image` with `priority` on hero
- Dynamic imports for heavy components (map, structure viewer)
- Canvas artwork: pre-rendered to WebP at build time (no runtime canvas needed except hover)
- Glass effects: `backdrop-filter` only on ≤3 elements in viewport (perf)
- Fonts: `next/font` (self-hosted, swap, subset)

---

## 7. Testing Strategy

### 7.1 Test Pyramid

| Level | Tool | Coverage Target |
|-------|------|-----------------|
| **Unit** | Vitest + Testing Library | Core utilities (canvas recipes, geo logic, form validation) - 70% |
| **Component** | Vitest + React Testing Library | GlassFolder, filters, spec tables - 60% |
| **Integration** | Playwright API | Form submissions, document downloads - key flows |
| **E2E** | Playwright | 8 critical user journeys (below) |
| **Visual** | Playwright screenshot + pixelmatch | 12 key states × 3 viewports |
| **Accessibility** | axe-core (Playwright plugin) | All pages, 0 AA violations |
| **Performance** | Lighthouse CI | All P0 pages, budgets enforced |

### 7.2 Critical E2E Journeys

1. **Homepage → Product**: Hero CTA → product grid → click Oxyclozanide → see specs → download TDS
2. **Product Search**: Mega-dropdown → filter "Anthelmintic" → see 8 products → click one → enquiry form
3. **Resources**: Navigate to /resources → hover folder → fan animation → download document
4. **Exports**: /exports → filter "Asia" → see 10 countries → click Pakistan → see registration details
5. **Quality**: /quality → expand certifications → download WHO-GMP cert
6. **Contact**: /contact → fill enquiry form → success message → verify email received
7. **Careers**: /careers → filter "Manufacturing" → see jobs → apply → form validation → success
8. **Mobile**: Hamburger nav → mega-dropdown → product detail (all 3 viewports)

### 7.3 Viewports

| Name | Width | Device |
|------|-------|--------|
| Mobile | 375px | iPhone 14 |
| Tablet | 768px | iPad Air |
| Desktop | 1280px | 13" MacBook |
| Large | 1920px | Desktop |

---

## 8. CI/CD Pipeline

### 8.1 GitHub Actions (Cloudflare Deploy)

```
main branch push
├─ 1. Checkout + pnpm install
├─ 2. pnpm audit (fail on critical/high)
├─ 3. pnpm typecheck
├─ 4. pnpm lint
├─ 5. pnpm test (unit + component)
├─ 6. pnpm build
├─ 7. Playwright e2e (headless, 4 viewports)
├─ 8. axe-core scan (all P0 routes)
├─ 9. Lighthouse CI (budgets)
├─ 10. Screenshot visual regression (Playwright)
└─ 11. Deploy to Cloudflare Workers (OpenNext)
    ├─ Preview: per-PR URL
    └─ Production: on main merge
```

### 8.2 Environment Strategy

| Env | URL | Purpose |
|-----|-----|---------|
| **Local** | localhost:3000 | Dev |
| **Preview** | `preview-<pr>.workers.dev` | Per-PR, auto-expire 7 days |
| **Staging** | `staging.siflondrugs.com` | UAT, full content, mock forms |
| **Production** | `www.siflondrugs.com` | Live |

---

## 9. SEO/GEO Implementation

### 9.1 Sitemap Strategy

```typescript
// app/sitemap.ts
export default function sitemap(): Metadata['sitemap'] {
  const base = 'https://www.siflondrugs.com';
  const now = new Date();
  
  return [
    // Static pages (P0)
    { url: `${base}/`, lastModified: now, priority: 1.0 },
    { url: `${base}/about`, lastModified: now, priority: 0.9 },
    { url: `${base}/products`, lastModified: now, priority: 0.9 },
    { url: `${base}/quality`, lastModified: now, priority: 0.8 },
    { url: `${base}/exports`, lastModified: now, priority: 0.8 },
    { url: `${base}/careers`, lastModified: now, priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, priority: 0.8 },
    { url: `${base}/resources`, lastModified: now, priority: 0.7 },
    { url: `${base}/news`, lastModified: now, priority: 0.6 },
    
    // 19 product detail pages (P0)
    ...products.map(p => ({
      url: `${base}/products/${p.slug}`,
      lastModified: now,
      priority: 0.9,
    })),
    
    // Career jobs (P1)
    ...jobs.map(j => ({
      url: `${base}/careers/${j.slug}`,
      lastModified: now,
      priority: 0.6,
    })),
    
    // News articles (P1)
    ...news.map(n => ({
      url: `${base}/news/${n.slug}`,
      lastModified: new Date(n.date),
      priority: 0.5,
    })),
  ];
}
```

### 9.2 Meta & Structured Data

Per-page `generateMetadata` + `JsonLd` component (see DESIGN_STRATEGY.md §7.1).

**Keywords (from Siflon Group + Competitor Research):**
```
veterinary API, veterinary APIs, active pharmaceutical ingredients,
Oxyclozanide manufacturer, anthelmintic API, WHO-GMP certified,
animal health ingredients, veterinary drug manufacturers India,
API export, veterinary API supplier, [19 product names]
```

### 9.3 Legacy Redirects (301 Map)

```typescript
// next.config.ts
export default {
  redirects: [
    { source: '/about-us.html', destination: '/about', permanent: true },
    { source: '/products.html', destination: '/products', permanent: true },
    ...productIds.map(id => ({ 
      source: '/products.html', 
      has: [{ type: 'query', key: 'id', value: String(id) }],
      destination: `/products/${slugForId(id)}`, 
      permanent: true 
    })),
    { source: '/quality.html', destination: '/quality', permanent: true },
    { source: '/exports.html', destination: '/exports', permanent: true },
    { source: '/careers.html', destination: '/careers', permanent: true },
    { source: '/contact-us.html', destination: '/contact', permanent: true },
  ],
  headers: [
    {
      source: '/(.*)',
      headers: [ /* Security headers from §5.1 */ ],
    },
  ],
};
```

---

## 10. Environment & Configuration

### 10.1 Environment Variables

| Var | Scope | Purpose |
|-----|-------|---------|
| `NEXT_PUBLIC_SITE_URL` | All | Canonical URLs, OG |
| `RESEND_API_KEY` | Server | Email notifications |
| `MEILISEARCH_URL` | Server | Search (P1) |
| `MEILISEARCH_KEY` | Server | Search admin |
| `SANITY_DATASET` | All | CMS (P1) |
| `SANITY_PROJECT_ID` | All | CMS (P1) |
| `CF_R2_BUCKET` | Server | Document storage (prod) |
| `CF_R2_ACCESS_KEY` | Server | Document storage |
| `CF_R2_SECRET_KEY` | Server | Document storage |
| `GA4_MEASUREMENT_ID` | Client | Analytics (optional) |
| `PLAUSIBLE_DOMAIN` | Client | Analytics |

### 10.2 Cloudflare Workers Configuration

```jsonc
// wrangler.jsonc
{
  "name": "siflon-drugs",
  "main": "opennextjs-cloudflare/server.js",
  "compatibility_date": "2025-10-01",
  "compatibility_flags": ["nodejs_compat"],
  "vars": { /* Non-secret config */ },
  "durable_objects": { /* Enquiry queue */ },
  "r2_buckets": [
    {
      "binding": "DOCUMENTS",
      "bucket_name": "siflon-drugs-documents"
    }
  ],
  "kv_namespaces": [
    { "binding": "ENQUIRIES", "id": "..." }
  ]
}
```

---

## 11. Risk Register

| Risk | Impact | Likelihood | Mitigation |
|------|--------|-----------|------------|
| **Careers page re-compromise** | Critical | Medium | Security headers, CSP, no iframes, content monitoring, WAF rules |
| **Canvas perf on mobile** | High | Medium | Pre-render hero canvas to WebP at build; only animate on desktop |
| **19 product pages with incomplete data** | Medium | High | Build-time validation: fail build if required specs missing |
| **PDF document inventory drift** | Medium | Medium | `scripts/document-inventory.ts` validates `data/resources.ts` against `/public/documents/` |
| **Export data corrections disputed** | Medium | Medium | Corrected regions flagged as ESTIMATED in data; stakeholder sign-off before launch |
| **Meilisearch operational overhead** | Low | Low | Use Fuse.js client-side for v1 (19 products); Meilisearch only if P1 |
| **Cloudflare Workers memory limits** | Low | Low | SSG-heavy, minimal server runtime; Durable Objects for forms only |
| **Accessibility regressions** | Medium | Medium | axe-core in CI (blocking), quarterly manual audit |

---

## 12. Implementation Phases (Detailed)

### Phase 0: Foundation (Week 1-2)
- [ ] pnpm init + Next.js 15 + TypeScript + Tailwind v4
- [ ] Port phase2 design system components
- [ ] Set up `data/products.ts` with all 19 APIs
- [ ] Layout: Header (mega-dropdown), Footer, Skip link
- [ ] SEO foundation: Metadata API, JSON-LD, Sitemap/Robots
- [ ] CI pipeline (GitHub Actions → Cloudflare preview)
- [ ] Playwright setup + 8 E2E journey skeletons

### Phase 1: Core Pages (Week 2-4)
- [ ] Homepage (hero, trust bar, pillars, featured products)
- [ ] Products listing + mega-dropdown + filters
- [ ] 19 Product detail pages (template + content population)
- [ ] Quality page (certifications grid, systems accordion)
- [ ] Resources page (4 GlassFolders)
- [ ] Contact page (forms, offices)

### Phase 2: Advanced Features (Week 4-6)
- [ ] Exports interactive map (Deck.gl or Canvas fallback)
- [ ] About Us (timeline, integration diagram, facilities)
- [ ] News section (MDX static, or Sanity if adopted)
- [ ] Form backend (Server Actions + Resend + Durable Object queue)
- [ ] Document gate (email-gate for DMF/CEP)

### Phase 3: Careers & Polish (Week 6-7)
- [ ] **Careers rebuild (security review MANDATORY)**
- [ ] Job posting system (CMS or static JSON)
- [ ] Application form (security-hardened)
- [ ] Accessibility audit (axe-core + manual)
- [ ] Lighthouse CI + Core Web Vitals optimization
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)

### Phase 4: Launch Prep (Week 7-8)
- [ ] Content review + legal approval
- [ ] Security scan + penetration test (careers focus)
- [ ] Staging deployment + UAT
- [ ] Production deployment + DNS switch
- [ ] Post-launch monitoring (30 days) + incident response plan

---

## 13. Definition of Done (Per Page)

A page is "done" when:

- [ ] **Visual**: Matches design spec at 320/768/1024/1440px
- [ ] **Content**: All text verified against EVIDENCE_REGISTER (no invented content)
- [ ] **Accessibility**: axe-core 0 AA violations, keyboard-navigable, focus visible
- [ ] **Performance**: Lighthouse ≥ 90 (P/A/B/S), LCP < 2.5s, CLS < 0.1
- [ ] **SEO**: Unique title/desc, JSON-LD valid, canonical correct, OG/Twitter
- [ ] **Security**: CSP headers, no external scripts without review, forms validated
- [ ] **Mobile**: Responsive, touch targets ≥ 44px, no horizontal scroll
- [ ] **Content**: All claims traceable to OBSERVED/SOURCE-VERIFIED evidence

---

## 14. Tooling & Development Workflow

### 14.1 Local Development

```bash
pnpm install
pnpm dev                    # http://localhost:3000
pnpm test                   # Unit + component
pnpm test:e2e               # Playwright (4 viewports)
pnpm test:visual            # Screenshot comparison
pnpm test:a11y              # axe-core scan
pnpm test:perf              # Lighthouse CI
pnpm build                  # Production build
pnpm preview                # Preview production build
```

### 14.2 Data Validation

```bash
pnpm validate:products      # 19 products, required fields, CAS format
pnpm validate:documents     # PDF inventory matches data/resources.ts
pnpm validate:export-matrix # Country regions geo-correct
pnpm validate:redirects     # Legacy URL map complete
```

### 14.3 Security Scanning

```bash
pnpm audit                  # Dependency vulnerabilities
pnpm scan:zapa              # OWASP ZAP (careers focus)
pnpm scan:headers           # Security headers verification
pnpm scan:csp               # CSP compliance check
```

---

## 15. Team & Roles (Recommended)

| Role | Responsibilities | Count |
|------|-----------------|-------|
| **Lead Engineer** | Architecture, GlassFolder port, performance, security | 1 |
| **Frontend Engineer** | Pages, components, animations, a11y | 1 |
| **DevOps/Platform** | CI/CD, Cloudflare, monitoring, security ops | 0.5 |
| **QA** | E2E, visual regression, a11y audit, cross-browser | 1 |
| **Content Strategist** | Product specs, career copy, news, legal review | 1 |
| **Stakeholder (Siflon)** | Data sign-off, legal, security review | 1 |

**Estimated Team:** 3-4 engineers + 1 QA + 1 content over 8 weeks.

---

## Appendix A: Ported from Siflon Group (Reference)

Components already built and proven in `siflon-group-website-new`:

| Component | File | Port Notes |
|-----------|------|------------|
| GlassFolder | `components/ui/glass-folder-cards.tsx` | Port as-is, update canvas recipes for drugs categories |
| Canvas Artwork | `lib/canvas-artwork.ts` | Extend with product-category recipes |
| Mono Label | `components/ui/mono-label.tsx` | Use as-is |
| Frosted Glass | `components/ui/frosted-glass.tsx` | Use as-is |
| Header Pattern | `components/layout/header.tsx` | Adapt for 7-slot + mega-dropdown |
| Footer Pattern | `components/layout/footer.tsx` | Adapt column content |
| Layout System | `app/layout.tsx` | Use as-is (fonts, metadata) |
| SEO Components | `components/seo/json-ld.tsx` | Extend schema types |
| Sitemap | `app/sitemap.ts` | Extend for products/careers/news |
| OpenNext Setup | `next.config.ts`, `opennext.config.ts`, `wrangler.jsonc` | Use as-is (remove pnpm-workspace.yaml) |

## Appendix B: Open Technical Questions (Stakeholder)

| Question | Impact | Recommendation |
|----------|--------|----------------|
| **Chemical structure: Ketcher or SMILES Drawer?** | Product detail UX | Ketcher (interactive, open-source) |
| **Export map: Deck.gl or MapLibre or static SVG?** | Perf vs interactivity | Deck.gl if data-driven; MapLibre if tile-based; static SVG for v1 |
| **Search: Fuse.js (client) or Meilisearch (server)?** | v1 complexity | Fuse.js for v1 (19 products trivial) |
| **CMS: Sanity or static MDX?** | Operations | Sanity if jobs/news frequent; static MDX for v1 |
| **Document storage: R2 or static /public?** | Scale | R2 for prod, /public for dev |
| **Analytics: Plausible only or +GA4?** | Privacy | Plausible (cookieless) + GA4 (opt-in) |
| **Multi-language: English only or +Hindi/Spanish?** | Scope | English only v1, i18n-ready |
| **Job application: ATS integration or custom form?** | Careers | Custom form v1; ATS integration P2 |

---

**Document Status:** DRAFT - Awaiting stakeholder review on open questions (Appendix B)
**Next Deliverable:** CONTENT_STRATEGY.md (Content mapping, gaps, editorial standards, JSON-LD content)