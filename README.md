# Siflon Drugs — Company Website

Marketing website for Siflon Drugs (a veterinary-pharmaceuticals manufacturer),
built with the Next.js App Router. Siflon Drugs is kept strictly separate from
Siflon Pharma / Siflon Group.

## Tech stack
- Next.js (App Router) + React
- TypeScript
- Tailwind CSS
- pnpm

## Get started
```bash
pnpm install
pnpm dev        # start dev server
pnpm build      # production build
pnpm start      # serve the production build
```

## Layout
- `src/app/` — routes (home, about, products, careers, contact, quality, …)
- `src/components/` — UI components (Header, Footer, …)
- `src/data/` — content data (product catalogue, etc.)
- `public/` — static assets (images, logo)
- `docs/` — content strategy, evidence register, implementation reports

## Notes
- Build outputs (`.next/`, `node_modules/`) are git-ignored.
- Legacy SiflonPharma crawl evidence (`exisiting website/`) is git-ignored
  because it contains a leaked Google Maps API key and must never be committed.
