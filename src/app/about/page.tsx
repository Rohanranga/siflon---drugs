import Link from 'next/link';
import Image from 'next/image';
import { SITE_METADATA, LEGAL_ENTITY_NAME, FOUNDING_YEARS, FACILITY_INFO, EXPORT_INFO } from '@/lib/constants';
import type { Metadata } from 'next';

export function generateMetadata(): Metadata {
  return {
    title: 'About | Veterinary Pharmaceutical Manufacturer',
    description:
      'Learn about Siflon Drugs — a WHO certified veterinary API manufacturer; Siflon Drugs started in 1999 (Siflon group founded 1996), headquartered in Hyderabad, India.',
    alternates: { canonical: '/about' },
  };
}

export default function AboutPage() {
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
            About
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-primary-mid/5 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            About Siflon Drugs
          </h1>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
            A WHO certified manufacturer of veterinary pharmaceutical active
            ingredients — started in 1999 as a subsidiary of the Siflon group
            (founded 1996), committed to scientific excellence.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-border" aria-label="Company milestones">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem value={`${FOUNDING_YEARS.group}`} label="Group Founded" />
            <StatItem value={`${FOUNDING_YEARS.drugs}`} label="Drugs Division" />
            <StatItem value="WHO certified" label="Facilities" />
            <StatItem value={typeof LEGAL_ENTITY_NAME === 'string' && !LEGAL_ENTITY_NAME.includes('[CONTENT') ? LEGAL_ENTITY_NAME : '[Entity Pending]'} label="Legal Entity" note={typeof LEGAL_ENTITY_NAME === 'string' && LEGAL_ENTITY_NAME.includes('[CONTENT') ? 'Pending approval' : undefined} />
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section id="mission" className="py-16 md:py-20 bg-background" aria-labelledby="mission-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="mission-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-6">
                Our Mission
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                To provide high-quality veterinary pharmaceutical products that enhance
                animal health and agricultural productivity worldwide.
              </p>
              <p className="text-text-secondary leading-relaxed">
                We combine scientific innovation with rigorous quality standards to deliver
                affordable treatments for animals across all species — from livestock to
                companion animals.
              </p>
            </div>
            {/* Facility exterior photograph */}
            <div className="rounded-xl overflow-hidden bg-primary-dark/5 border border-border aspect-[4/3] relative">
              <Image
                src="/images/about/facility-exterior.jpg"
                alt="Siflon Drugs Anantapur manufacturing facility exterior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                quality={85}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing & Facilities */}
      <section id="manufacturing" className="py-16 md:py-20 bg-white" aria-labelledby="mfg-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <h2 id="mfg-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
            Manufacturing Excellence
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-12">
            WHO certified facilities equipped with modern production lines and
            advanced quality control laboratories.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <FacilityCard
              name="Anantapur Plant"
              location="Sy.No: 25/4, Rachanapalli (V), Ananthapur-515004, Andhra Pradesh"
              capacity={`${FACILITY_INFO.capacity.current} MT/yr`}
              plannedCapacity={`${FACILITY_INFO.capacity.planned} MT/yr`}
              status="Operational"
            />
            <FacilityCard
              name="Kothur Expansion"
              location="Kothur, Telangana"
              capacity="Under development"
              plannedCapacity={`Target: ${FACILITY_INFO.capacity.planned} MT/yr`}
              status="Expansion"
            />
          </div>

          {/* Features list */}
          <div className="max-w-3xl mx-auto bg-background rounded-xl border border-border p-8">
            <h3 className="font-display text-lg font-semibold text-text-primary mb-5">
              Key Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FACILITY_INFO.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-teal mt-2 shrink-0" aria-hidden="true" />
                  <span className="text-text-secondary text-sm">{feature}</span>
                </div>
              ))}
              {[
                'PTFE-lined reactors & components',
                'Advanced formulation lines',
                'Stability testing lab',
                'Quality control laboratory',
              ].map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-teal mt-2 shrink-0" aria-hidden="true" />
                  <span className="text-text-secondary text-sm">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership — I5 pending */}
      <section id="leadership" className="py-16 md:py-20 bg-background" aria-labelledby="leadership-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <h2 id="leadership-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
            Leadership Team
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-12">
            Our leadership brings decades of experience in pharmaceutical manufacturing
            and veterinary science.
          </p>

          <div className="text-center py-12 bg-white rounded-xl border border-border">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-mid/10 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-primary-mid/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <p className="text-text-primary font-semibold mb-1">Leadership profiles pending approval</p>
            <p className="text-sm text-text-muted">
              Executive bios and photographs are being finalised and will be published shortly.
            </p>
          </div>
        </div>
      </section>

      {/* Founding Story / Timeline */}
      <section id="story" className="py-16 md:py-20 bg-white" aria-labelledby="story-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <h2 id="story-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-12">
            Our Story
          </h2>

          <div className="max-w-2xl mx-auto">
            <TimelineEvent
              year={`${FOUNDING_YEARS.group}`}
              title="Group Establishment"
              description="Mr. R. Ananthaiah, a chemical engineer, founded the Siflon group with the manufacture of PTFE-lined components — the origin of the group's backward and forward vertical integration."
            />
            <TimelineEvent
              year={`${FOUNDING_YEARS.drugs}`}
              title="Siflon Drugs Division Launched"
              description="The veterinary pharmaceuticals division began operations, focusing on WHO certified manufacturing of active pharmaceutical ingredients (APIs) and formulations."
            />
            <TimelineEvent
              year="2006"
              title="Formulations Company Started"
              description="Siflon's group company Siflon Drugs & Pharmaceuticals Pvt. Ltd. began manufacturing veterinary formulations for sheep, goat, cattle and swine. This is a separate Siflon group entity, distinct from the Siflon Drugs API business."
            />
            {/* ⚑ The entity (Siflon Drugs & Pharmaceuticals Pvt. Ltd.) and the group's
                "5 major areas" listing are verified against the genuine Drugs source
                (about-us.html:233, www.siflondrugs.com crawl, 2026-12-05). The 2006 start
                year is NOT stated in the genuine source; it is retained from prior
                content and flagged pending confirmation — do not present it as verified. */}
            <TimelineEvent
              year="Present"
              title="Global Reach"
              description={`Today, Siflon Drugs operates manufacturing capacity of ${FACILITY_INFO.capacity.current} MT/yr with plans to scale to ${FACILITY_INFO.capacity.planned} MT/yr, exporting to ${EXPORT_INFO.countryCount} countries across five regions.`}
            />
          </div>

          {/* Group footprint — six businesses (source: Siflon Drugs About Us page,
              www.siflondrugs.com crawl, 2026-12-05, about-us.html:233). The source
              says "5 major areas" but lists six businesses — quirk documented,
              not silently corrected. */}
          <div className="max-w-3xl mx-auto mt-14">
            <h3 className="font-display text-lg font-semibold text-text-primary mb-5">
              Where the Siflon Group Operates
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { area: 'Veterinary APIs', entity: 'Siflon Drugs' },
                { area: 'Veterinary Formulations', entity: 'Siflon Drugs & Pharmaceuticals Pvt. Ltd.' },
                { area: 'Veterinary Pharmaceutical Franchise Outlets', entity: 'Siflon Vet Pharma' },
                { area: 'PTFE Components', entity: 'Siflon Polymers' },
                { area: 'Reactor & Equipment Manufacturing', entity: 'Siflon Engineering' },
                { area: 'Aloe Vera Healthcare', entity: 'Aloewell Herbals' },
              ].map((item) => (
                <div key={item.area} className="flex items-start gap-3 bg-background rounded-lg border border-border px-4 py-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-teal mt-2 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-text-primary text-sm font-medium">{item.area}</div>
                    <div className="text-text-muted text-xs mt-0.5">{item.entity}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quality philosophy */}
          <figure className="max-w-2xl mx-auto mt-12">
            <div className="relative bg-background rounded-xl border border-border p-8">
              <blockquote className="font-display text-xl md:text-2xl font-semibold text-primary-mid text-center">
                “Quality is our strength.”
              </blockquote>
              <figcaption className="text-sm text-text-muted text-center mt-3">
                “Quality is our strength” — Siflon group quality philosophy, verified
                against the genuine Siflon Drugs About Us page (about-us.html:237,
                www.siflondrugs.com crawl, 2026-12-05).
              </figcaption>
            </div>
          </figure>

          {/* Source attribution + verification note (Phase 8 — genuine-source re-attribution) */}
          <p className="text-xs text-text-muted italic max-w-3xl mx-auto mt-10 leading-relaxed border-t border-border pt-4">
            <span className="font-mono text-emerald-700 not-italic">✓ Verified against genuine source:</span>{' '}
            Group-history facts above (group founded 1996 by Mr. R. Ananthaiah; Siflon Drugs
            started 1999; PTFE component origin; group business areas; WHO certified
            facilities; 350 MT/yr with plans to 1000 MT/yr) are verified against the
            Siflon Drugs About Us page (www.siflondrugs.com crawl, 2026-12-05).
            Source defect noted, not corrected: the About Us page omits the founder’s
            name in the passage “dedication and commitment of , the founder and managing
            director of Siflon Drugs” (name is stated separately at about-us.html:231 as
            “Mr. R.Ananthaiah”). The formulations company (Siflon Drugs &amp;
            Pharmaceuticals Pvt. Ltd.) is a separate Siflon group entity and is not part
            of the Siflon Drugs API business; its capacity figures are not stated here.
            The 2006 start year for the formulations company remains flagged pending
            confirmation (not stated in the genuine source).
          </p>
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
  note?: string;
}) {
  return (
    <div>
      <div className="font-display text-2xl md:text-3xl font-bold text-primary-mid">
        {value}
      </div>
      <div className="text-sm text-text-muted mt-1">{label}</div>
      {note && <div className="text-xs text-amber-700 italic mt-1">{note}</div>}
    </div>
  );
}

function FacilityCard({
  name,
  location,
  capacity,
  plannedCapacity,
  status,
}: {
  name: string;
  location: string;
  capacity: string;
  plannedCapacity: string;
  status: string;
}) {
  const statusColor =
    status === 'Operational'
      ? 'bg-emerald-100 text-emerald-700'
      : 'bg-amber-100 text-amber-700';

  return (
    <div className="bg-background rounded-xl border border-border p-6 space-y-3">
      <div className="flex items-start justify-between">
        <h3 className="font-display font-semibold text-lg text-text-primary">{name}</h3>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor}`}>
          {status}
        </span>
      </div>
      <p className="text-sm text-text-muted">{location}</p>
      <div className="pt-3 border-t border-border flex gap-6 text-sm">
        <div>
          <span className="text-text-muted">Current:&nbsp;</span>
          <span className="font-mono text-text-primary font-semibold">{capacity}</span>
        </div>
        <div>
          <span className="text-text-muted">Planned:&nbsp;</span>
          <span className="font-mono text-text-primary font-semibold">{plannedCapacity}</span>
        </div>
      </div>
    </div>
  );
}

function TimelineEvent({
  year,
  title,
  description,
}: {
  year: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative pl-8 pb-10 last:pb-0">
      {/* Vertical line */}
      <div
        className="absolute left-[11px] top-2 bottom-0 w-px bg-border"
        aria-hidden="true"
      />
      {/* Dot */}
      <div
        className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-accent-teal/15 border-2 border-accent-teal flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-2 h-2 rounded-full bg-accent-teal" />
      </div>
      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 mb-1">
        <time className="font-mono text-sm text-accent-teal font-semibold w-24 shrink-0">
          {year}
        </time>
        <h3 className="font-display font-semibold text-text-primary">{title}</h3>
      </div>
      <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
    </div>
  );
}
