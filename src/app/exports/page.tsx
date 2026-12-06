import Link from 'next/link';
import Image from 'next/image';
import { EXPORT_INFO } from '@/lib/constants';
import type { Metadata } from 'next';

export function generateMetadata(): Metadata {
  return {
    title: 'Global Exports',
    description:
      'Siflon Drugs exports veterinary pharmaceutical products to 32 countries across five regions from WHO certified facilities in India.',
    alternates: { canonical: '/exports' },
  };
}

export default function ExportsPage() {
  const countryCount =
    typeof EXPORT_INFO.countryCount === 'number' ? EXPORT_INFO.countryCount : '32';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-border" aria-label="Breadcrumb">
        <ol className="max-w-screen-xl mx-auto px-4 md:px-6 py-3 flex items-center gap-2 text-sm text-text-muted">
          <li>
            <Link href="/" className="hover:text-accent-teal transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li className="text-text-primary font-medium" aria-current="page">
            Exports
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-primary-mid/5 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Our Global Reach
          </h1>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
            Siflon Drugs supplies veterinary pharmaceutical products to 32
            countries across five regions, manufactured under WHO certified
            conditions.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-border" aria-label="Export statistics">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem
              value={`${countryCount}`}
              label="Export Countries"
              note="Verified from the genuine Siflon Drugs exports page (www.siflondrugs.com crawl, 2026-12-05)"
            />
            <StatItem value="19" label="Product Range" note="Catalogue includes seven legacy slugs pending business confirmation (B-7)" />
            <StatItem value="WHO certified" label="Certification" note="Certificate numbers pending regulatory confirmation (Q2)" />
            <StatItem value="India" label="Origin" note="Hyderabad & Anantapur" />
          </div>
        </div>
      </section>

      {/* World Map */}
      <section className="py-16 md:py-20 bg-background" aria-labelledby="map-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <h2 id="map-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-12">
            Export Regions
          </h2>

          {/* Global reach photograph — content unverified visually */}
          <div className="max-w-3xl mx-auto bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="aspect-[16/9] bg-primary-mid/5 relative">
              <Image
                src="/images/exports/globe.png"
                alt="World map showing Siflon Drugs export regions"
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-contain p-4"
                quality={85}
              />
            </div>
            <div className="px-6 py-4 bg-background border-t border-border flex flex-wrap gap-4 text-xs text-text-muted justify-center">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-teal" aria-hidden="true" />
                Active export regions
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-mid/30" aria-hidden="true" />
                Region label (five regions: Asia, South America, Africa, Europe, Middle East)
              </span>
            </div>
          </div>

          <p className="text-center text-xs text-text-muted mt-4">
            Region–country mapping verified from the genuine Siflon Drugs exports
            page (www.siflondrugs.com crawl, 2026-12-05): 32 countries across five
            regions. Source defects preserved as published: “Mexico” is listed
            under South America, and “Ethopia” [sic] appears under Middle East.
          </p>
        </div>
      </section>

      {/* Region table */}
      <section className="py-16 md:py-20 bg-white" aria-labelledby="regions-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <h2 id="regions-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
            Key Export Markets
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-10">
            Representative regions where Siflon Drugs products are distributed.
          </p>

          <div className="max-w-3xl mx-auto overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-border text-left">
                  <th className="pb-3 pr-4 font-mono uppercase tracking-wider text-text-muted text-xs">
                    Region
                  </th>
                  <th className="pb-3 pr-4 font-mono uppercase tracking-wider text-text-muted text-xs">
                    Countries
                  </th>
                  <th className="pb-3 font-mono uppercase tracking-wider text-text-muted text-xs">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {EXPORT_INFO.regions.length > 0 ? (
                  EXPORT_INFO.regions.map((region, i) => (
                    <tr
                      key={region.name}
                      className={`border-b border-border ${
                        i % 2 === 0 ? 'bg-white' : 'bg-background'
                      }`}
                    >
                      <td className="py-3 pr-4 font-medium text-text-primary">{region.name}</td>
                      <td className="py-3 pr-4 text-text-secondary">
                        {region.countries.length > 0
                          ? region.countries.join(', ')
                          : 'Pending I4 confirmation'}
                      </td>
                      <td className="py-3">
                        <span className="text-amber-700 italic text-xs">
                          {region.countries.length === 0 ? 'Country list pending' : 'Confirmed'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="py-12 text-center">
                      <div className="text-text-muted text-sm">
                        <p className="mb-2">Regional breakdown pending stakeholder confirmation.</p>
                        <p className="text-xs">Verified regions: Asia, South America, Africa, Europe, Middle East.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Verified region mapping (Phase 8 — genuine-source re-attribution) */}
          <div className="max-w-3xl mx-auto mt-8 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3 text-xs text-emerald-800">
            <strong>Note:</strong> Region–country mapping verified from the genuine
            Siflon Drugs exports page (www.siflondrugs.com crawl, 2026-12-05): 32
            countries across Asia (10), South America (5), Africa (6), Europe (7)
            and Middle East (4). Source defects preserved as published: “Mexico”
            is listed under South America, and “Ethopia” [sic] appears under
            Middle East. No destinations have been silently corrected.
          </div>
        </div>
      </section>
    </div>
  );
}

/* ─── Sub-components ──────────────────────────────────────────── */

function StatItem({
  value,
  label,
  note,
}: {
  value: string;
  label: string;
  note: string;
}) {
  return (
    <div>
      <div className="font-display text-2xl md:text-3xl font-bold text-primary-mid">
        {value}
      </div>
      <div className="text-sm text-text-muted mt-1">{label}</div>
      {note && <div className="text-xs text-text-muted/70 italic mt-0.5">{note}</div>}
    </div>
  );
}
