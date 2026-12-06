import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import {
  SITE_METADATA,
  FACILITY_INFO,
  EXPORT_INFO,
  CERTIFICATIONS,
} from '@/lib/constants';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_METADATA.url,
  },
};

/* ─── Shared section wrappers ─────────────────────────────── */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary text-center mb-4">
      {children}
    </h2>
  );
}

function SectionIntro({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-10">
      {children}
    </p>
  );
}

/* ─── SVG Icons ────────────────────────────────────────────── */

function IconShield() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 2L4 7v9c0 7.2 5.1 13.2 12 15 6.9-1.8 12-7.8 12-15V7L16 2z" stroke="#00B4A6" strokeWidth="1.5" fill="none" />
      <path d="M11 16l3 3 7-7" stroke="#00B4A6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconBeaker() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M12 4v9.6L6 24a1.5 1.5 0 001.3 2.2h17.4A1.5 1.5 0 0026 24l-6-10.4V4" stroke="#00B4A6" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="10" y1="4" x2="22" y2="4" stroke="#00B4A6" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="12" stroke="#00B4A6" strokeWidth="1.5" />
      <ellipse cx="16" cy="16" rx="6" ry="12" stroke="#00B4A6" strokeWidth="1.5" />
      <line x1="4" y1="16" x2="28" y2="16" stroke="#00B4A6" strokeWidth="1.5" />
      <path d="M6 10h20M6 22h20" stroke="#00B4A6" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

/* ─── Section 2: Mission Band ─────────────────────────────── */

function MissionBand() {
  const countries = typeof EXPORT_INFO.countryCount === 'number' ? EXPORT_INFO.countryCount : '32';
  return (
    <section className="bg-primary-mid py-16 md:py-20" aria-label="Our mission pillars">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        {/* Mission band sits on a dark surface (bg-primary-mid), so the shared
            SectionTitle/SectionIntro light-surface text tokens would render dark-on-dark.
            Use explicit light text here for WCAG AA contrast. */}
        <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center mb-4">
          Our Mission
        </h2>
        <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto text-center mb-10">
          Three pillars guide every product we manufacture and every market we serve.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
          {[
            {
              icon: <IconBeaker />,
              h3: 'Scientific Rigor',
              body: 'Validated formulations based on peer-reviewed research and industry best practices.',
            },
            {
              icon: <IconShield />,
              h3: 'Quality Assurance',
              body: 'Manufacturing standards aligned with internationally recognised pharmaceutical quality requirements.',
            },
            {
              icon: <IconGlobe />,
              h3: 'Global Reach',
              body: `${countries}+ countries served across four continents.`,
            },
          ].map((col, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center p-6 rounded-lg bg-white/5 border border-white/10 hover:border-accent-teal/40 transition-colors"
            >
              <div className="mb-4">{col.icon}</div>
              <h3 className="font-display text-lg font-semibold text-white mb-2">
                {col.h3}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">{col.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Section 3: Vertical Integration ─────────────────────── */

function VerticalIntegration() {
  return (
    <section className="py-16 md:py-24 bg-background" aria-label="Vertical integration">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Visual / Image side */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-primary-mid shadow-lg">
            {/* Placeholder facility visual with abstract molecular motif */}
            <svg
              className="absolute inset-0 w-full h-full opacity-30"
              viewBox="0 0 400 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Abstract hexagonal molecular lattice */}
              {[0, 1, 2].map(row =>
                [0, 1, 2].map(col => {
                  const cx = 80 + col * 80 + (row % 2 === 0 ? 0 : 40);
                  const cy = 60 + row * 70;
                  return (
                    <g key={`${row}-${col}`}>
                      <polygon
                        points={`${cx},${cy - 28} ${cx + 24},${cy - 14} ${cx + 24},${cy + 14} ${cx},${cy + 28} ${cx - 24},${cy + 14} ${cx - 24},${cy - 14}`}
                        stroke="#00B4A6"
                        strokeWidth="1"
                        fill="none"
                        opacity={0.4 + Math.random() * 0.3}
                      />
                      <circle cx={cx} cy={cy} r="3" fill="#00B4A6" opacity={0.6} />
                    </g>
                  );
                })
              )}
              {/* Connecting lines */}
              {[
                [80, 60, 160, 60],
                [160, 60, 240, 60],
                [80, 60, 120, 130],
                [160, 60, 200, 130],
                [240, 60, 280, 130],
                [120, 130, 200, 130],
                [200, 130, 280, 130],
                [120, 130, 80, 200],
                [200, 130, 160, 200],
                [280, 130, 240, 200],
                [80, 200, 160, 200],
                [160, 200, 240, 200],
              ].map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="#00B4A6" strokeWidth="0.5" opacity="0.3"
                />
              ))}
              {/* Central larger hexagon */}
              <polygon
                points="200,80 260,115 260,185 200,220 140,185 140,115"
                stroke="#00B4A6" strokeWidth="1.5" fill="rgba(0,180,166,0.08)"
              />
              <text x="200" y="155" textAnchor="middle" fill="#00B4A6" fontSize="12" fontFamily="monospace" opacity="0.8">
                SYTHESIS
              </text>
            </svg>
            <div className="absolute inset-0 glass-1 flex items-center justify-center">
              <div className="text-center">
                <p className="text-white/60 text-sm font-mono uppercase tracking-widest mb-2">Facility Schematic</p>
                <p className="text-white text-xs">Visual pending M2 collection</p>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary mb-6">
              From Farm to Field
            </h2>
            <p className="text-text-secondary text-base leading-relaxed mb-6">
              Our vertically integrated supply chain ensures traceability and quality at every step —
              from raw compound sourcing through formulation to final distribution.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Raw compound sourcing with full supplier qualification',
                'In-house reactor synthesis & process chemistry',
                'Formulation development tailored to species',
                'Quality control at every batch stage',
                `Worldwide distribution — ${typeof EXPORT_INFO.countryCount === 'number' ? EXPORT_INFO.countryCount : 32}+ countries`,
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 mt-0.5">
                    <circle cx="8" cy="8" r="7" stroke="#00B4A6" strokeWidth="1.2" />
                    <path d="M5 8l2 2 4-4" stroke="#00B4A6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about#manufacturing"
              className="inline-flex items-center gap-2 text-accent-teal font-semibold text-sm hover:text-accent-teal-dark transition-colors group"
            >
              Learn About Manufacturing
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Section 4: Manufacturing Spotlight ──────────────────── */

function ManufacturingSpotlight() {
  return (
    <section
      className="relative py-20 md:py-28"
      style={{ background: 'linear-gradient(135deg, #0B1D2A 0%, #143044 50%, #1E4A5E 100%)' }}
      aria-label="Manufacturing capabilities"
    >
      {/* Decorative background pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-5" aria-hidden="true">
        <defs>
          <pattern id="hex-grid" width="40" height="70" patternUnits="userSpaceOnUse">
            <polygon points="20,0 40,17.5 40,52.5 20,70 0,52.5 0,17.5" fill="none" stroke="#00B4A6" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex-grid)" />
      </svg>

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="glass-1 rounded-2xl p-8 md:p-12 lg:p-16 max-w-4xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 text-center">
            Quality-Assured Manufacturing
          </h2>
          <p className="text-white/70 text-center mb-10 max-w-2xl mx-auto">
            Two dedicated facilities producing Active Pharmaceutical Ingredients and finished
            veterinary formulations under internationally recognised quality standards.
          </p>

          {/* Manufacturing facility photographs — content unverified visually, entity ownership pending review (RV-2, RV-3, RV-4) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
            {[
              { src: '/images/manufacturing/service-1.jpg', alt: 'Manufacturing facility service area 1' },
              { src: '/images/manufacturing/service-2.jpg', alt: 'Manufacturing facility service area 2' },
              { src: '/images/manufacturing/service-3.jpg', alt: 'Manufacturing facility service area 3' },
            ].map((img, idx) => (
              <div key={idx} className="rounded-xl overflow-hidden bg-white/5 border border-white/10 aspect-[4/3]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                  quality={85}
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: `${FACILITY_INFO.capacity.current}`, label: 'MT/yr Current Capacity', sub: `→ ${FACILITY_INFO.capacity.planned} MT/yr planned` },
              { value: '2', label: 'Facilities', sub: 'Anantapur · Kothur' },
              { value: 'ISO', label: 'Quality Standards', sub: 'Certifications pending approval' },
              { value: 'QA', label: 'Quality Assurance', sub: 'Certification details pending approval' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="font-display text-2xl md:text-3xl font-bold text-accent-teal mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-white/80 font-medium">{stat.label}</div>
                <div className="text-xs text-white/50 mt-1 font-mono">{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* ISO Badge Row */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {Object.entries(CERTIFICATIONS.iso).map(([key, cert]) => (
              <span
                key={key}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono bg-white/10 text-white/70 border border-white/15"
              >
                <span className="w-2 h-2 rounded-full bg-yellow-400" aria-hidden="true" />
                {cert.name}: {cert.status}
              </span>
            ))}
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono bg-white/10 text-white/70 border border-white/15">
              <span className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" />
              Quality Standards: {CERTIFICATIONS.whoGMP.status}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Section 5: Featured Products ────────────────────────── */

function ProductCard({
  name,
  category,
  slug,
}: {
  name: string;
  category: string;
  slug: string;
}) {
  const categoryColor: Record<string, string> = {
    anthelmintic: 'category-tag category-tag--anthelmintic',
    antiprotozoal: 'category-tag category-tag--antiprotozoal',
    ectoparasiticide: 'category-tag category-tag--ectoparasiticide',
    antibiotic: 'category-tag category-tag--antibiotic',
    other: 'category-tag category-tag--other',
  };
  const tagClass = categoryColor[category.toLowerCase()] ?? 'category-tag category-tag--other';

  // Map featured product slugs to their image files (content unverified visually)
  const featuredImages: Record<string, { src: string; alt: string }> = {
    'oxyclozanide': { src: '/images/products/oxyclozanide.gif', alt: 'Oxyclozanide product image' },
    'enrofloxacin': { src: '/images/products/enrofloxacin.png', alt: 'Enrofloxacin product image' },
    'albendazole': { src: '/images/products/albendazole.png', alt: 'Albendazole product image' },
    // Missing: halquinol - neutral placeholder
  };

  const imageInfo = featuredImages[slug];

  return (
    <Link
      href={`/products/${slug}`}
      className="group block bg-white rounded-lg border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2"
    >
      {/* Product image — real image or neutral placeholder */}
      <div className="relative aspect-square bg-primary-mid/5 rounded-t-lg overflow-hidden">
        {imageInfo ? (
          <Image
            src={imageInfo.src}
            alt={imageInfo.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain object-center p-4 group-hover:scale-105 transition-transform duration-300"
            quality={85}
          />
        ) : (
          // Neutral placeholder for missing images (halquinol)
          <div className="w-full h-full flex items-center justify-center">
            <svg
              className="w-16 h-16 text-primary-mid/20"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
              role="img"
              aria-label="Product image not available"
            >
              <path d="M9 2a1 1 0 0 0-.894.553L7.382 4H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3.382l-.724-1.447A1 1 0 0 0 15 2H9zM11 7a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 6c-2.33 0-4.32 1.45-5.13 3.5L5.5 18h9l-.37-.5A5.989 5.989 0 0 0 11 13z" />
            </svg>
          </div>
        )}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10h12M11 5l5 5-5 5" stroke="#00B4A6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="p-4">
        <span className={`inline-block mb-2 text-xs ${tagClass}`}>{category}</span>
        <h3 className="font-display font-semibold text-text-primary text-sm group-hover:text-accent-teal transition-colors">
          {name}
        </h3>
        <p className="text-xs text-text-muted mt-1">View Details →</p>
      </div>
    </Link>
  );
}

function FeaturedProducts() {
  // Flagship products pending P1-P7 approval — using names observed from legacy site
  const products = [
    { name: 'Oxyclozanide', category: 'Anthelmintic', slug: 'oxyclozanide', flag: true },
    { name: 'Halquinol', category: 'Antiprotozoal', slug: 'halquinol' },
    { name: 'Enrofloxacin', category: 'Antibiotic', slug: 'enrofloxacin' },
    { name: 'Albendazole', category: 'Anthelmintic', slug: 'albendazole' },
  ];

  return (
    <section className="py-16 md:py-24 bg-background" aria-label="Featured products">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <SectionTitle>Featured Products</SectionTitle>
        <SectionIntro>
          A selection of our most widely distributed veterinary pharmaceuticals.
          <span className="block mt-2 text-xs text-text-muted font-mono">
            Full catalogue details are being finalised — specifications pending stakeholder review
          </span>
        </SectionIntro>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <ProductCard key={p.slug} name={p.name} category={p.category} slug={p.slug} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-primary-dark text-white text-sm font-semibold px-6 py-3 rounded-md hover:bg-primary-mid transition-colors focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2"
          >
            View All Products
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Section 6: Global Footprint ─────────────────────────── */

function GlobalFootprint() {
  const countryCount = EXPORT_INFO.countryCount;
  return (
    <section className="py-16 md:py-24 bg-white" aria-label="Global export footprint">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <SectionTitle>Exporting to {countryCount}+ Countries</SectionTitle>
        <SectionIntro>
          Our products reach veterinarians and distributors across four continents.
          Region assignments are under verification — see table below for current understanding.
        </SectionIntro>

        {/* Simplified SVG world map */}
        <div className="max-w-3xl mx-auto mb-10">
          <svg
            viewBox="0 0 800 400"
            className="w-full h-auto"
            role="img"
            aria-label="World map showing export regions: Americas, Africa, Asia, Europe"
          >
            {/* Ocean background */}
            <rect width="800" height="400" fill="#F0F9FF" rx="8" />

            {/* Simplified continent shapes */}
            {/* North America */}
            <path
              d="M80,80 L180,60 L220,100 L210,160 L170,200 L120,190 L80,150 Z"
              fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="1"
            />
            {/* South America */}
            <path
              d="M160,210 L210,210 L230,260 L220,320 L190,350 L165,330 L155,270 Z"
              fill="#DCFCE7" stroke="#22C55E" strokeWidth="1"
            />
            {/* Europe */}
            <path
              d="M370,70 L440,60 L460,100 L440,130 L400,140 L370,120 L360,90 Z"
              fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1"
            />
            {/* Africa */}
            <path
              d="M370,150 L440,140 L470,180 L460,260 L430,300 L390,290 L360,240 L355,190 Z"
              fill="#FEE2E2" stroke="#EF4444" strokeWidth="1"
            />
            {/* Asia */}
            <path
              d="M480,60 L620,50 L680,90 L670,160 L620,190 L540,180 L490,140 L470,100 Z"
              fill="#EDE9FE" stroke="#8B5CF6" strokeWidth="1"
            />
            {/* Australia */}
            <path
              d="M620,280 L690,270 L710,310 L690,340 L630,340 L610,310 Z"
              fill="#FFE4E6" stroke="#EC4899" strokeWidth="1"
            />

            {/* Dot markers for key regions */}
            {/* Americas cluster */}
            <circle cx="155" cy="140" r="5" fill="#22C55E" opacity="0.8" />
            <circle cx="185" cy="280" r="4" fill="#22C55E" opacity="0.6" />
            {/* Europe */}
            <circle cx="410" cy="100" r="5" fill="#F59E0B" opacity="0.8" />
            {/* Africa cluster */}
            <circle cx="410" cy="220" r="6" fill="#EF4444" opacity="0.8" />
            <circle cx="430" cy="260" r="4" fill="#EF4444" opacity="0.6" />
            {/* Asia cluster */}
            <circle cx="570" cy="120" r="6" fill="#8B5CF6" opacity="0.8" />
            <circle cx="620" cy="160" r="4" fill="#8B5CF6" opacity="0.6" />
            {/* Australia */}
            <circle cx="660" cy="305" r="4" fill="#EC4899" opacity="0.7" />

            {/* Title */}
            <text x="400" y="380" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
              Export regions — {countryCount}+ countries (pending I3/I4 confirmation)
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="max-w-2xl mx-auto flex flex-wrap justify-center gap-4 text-xs font-mono">
          {[
            { color: '#22C55E', label: 'Americas' },
            { color: '#EF4444', label: 'Africa' },
            { color: '#8B5CF6', label: 'Asia' },
            { color: '#F59E0B', label: 'Europe' },
            { color: '#EC4899', label: 'Oceania' },
          ].map(r => (
            <span key={r.label} className="flex items-center gap-1.5 text-text-muted">
              <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: r.color }} aria-hidden="true" />
              {r.label}
            </span>
          ))}
          <span className="text-text-muted ml-2">● = presence indicator</span>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page Component ─────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative min-h-[70vh] md:min-h-screen flex items-center overflow-hidden">
        {/* Hero background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/hero-1.jpg"
            alt="Siflon Drugs manufacturing facility exterior view"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            quality={85}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 via-primary-mid/70 to-primary-light/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-screen-xl mx-auto px-4 md:px-6 py-20 md:py-32 w-full">
          <div className="max-w-3xl">
            <p className="font-mono text-accent-teal text-sm uppercase tracking-widest mb-4">
              {SITE_METADATA.description}
            </p>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Veterinary Pharmaceuticals,{' '}
              <span className="text-accent-teal">Scientifically Delivered</span>
            </h1>
            <p className="text-base md:text-lg text-white/80 mb-10 max-w-xl leading-relaxed">
              Quality-assured manufacturing for parasite control and infection prevention.
              Trusted by distributors in {EXPORT_INFO.countryCount}+ countries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 bg-accent-teal text-white font-semibold px-7 py-3.5 rounded-md hover:bg-accent-teal-dark transition-all focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
              >
                View Our Products
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/30 font-semibold px-7 py-3.5 rounded-md hover:bg-white/20 transition-all focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          {/* Quick stat strip */}
          <div className="mt-16 flex flex-wrap gap-8 md:gap-12">
            {[
              { value: `${FACILITY_INFO.capacity.current}`, unit: 'MT/yr', label: 'Current Capacity' },
              { value: `${typeof EXPORT_INFO.countryCount === 'number' ? EXPORT_INFO.countryCount : '32'}+`, unit: '', label: 'Countries Served' },
              { value: 'QA', unit: '', label: 'Quality Assurance' },
            ].map((s, i) => (
              <div key={i}>
                <div className="font-display text-2xl md:text-3xl font-bold text-white">
                  {s.value}<span className="text-accent-teal">{s.unit}</span>
                </div>
                <div className="text-xs text-white/50 font-mono uppercase tracking-wider mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Mission Band */}
      <MissionBand />

      {/* Section 3: Vertical Integration */}
      <VerticalIntegration />

      {/* Section 4: Manufacturing Spotlight */}
      <ManufacturingSpotlight />

      {/* Section 5: Featured Products */}
      <FeaturedProducts />

      {/* Section 6: Global Footprint */}
      <GlobalFootprint />

      {/* Section 7: Latest News — Omitted per T10 decision (no articles provided) */}

      {/* Section 8: CTA Band */}
      <section className="py-16 md:py-20 bg-primary-dark text-white">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            Ready to Partner With Us?
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Contact our team for product specifications, technical support, or export inquiries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-accent-teal text-white font-semibold px-7 py-3.5 rounded-md hover:bg-accent-teal-dark transition-all focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
            >
              Submit an Enquiry
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/20 font-semibold px-7 py-3.5 rounded-md hover:bg-white/20 transition-all focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
            >
              Browse Catalogue
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
