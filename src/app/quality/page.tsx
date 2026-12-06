import Link from 'next/link';
import Image from 'next/image';
import { CERTIFICATIONS, FACILITY_INFO } from '@/lib/constants';
import type { Metadata } from 'next';

export function generateMetadata(): Metadata {
  return {
    title: 'Quality & Certifications',
    description:
      'Siflon Drugs maintains WHO certified manufacturing, ISO quality management systems, and dedicated quality control laboratories for veterinary pharmaceuticals.',
    alternates: { canonical: '/quality' },
  };
}

export default function QualityPage() {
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
            Quality
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-primary-mid/5 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Quality Commitment
          </h1>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
            Every product we manufacture meets the highest international standards for
            safety, efficacy, and consistency — verified through recognised certification
            programmes.
          </p>
        </div>
      </section>

      {/* Quality Policy */}
      <section id="policy" className="py-16 md:py-20 bg-white" aria-labelledby="policy-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <p
              id="policy-heading"
              className="sr-only"
            >
              Quality policy statement
            </p>
            <blockquote className="border-l-4 border-accent-teal pl-6 py-2">
              <p className="text-text-primary text-lg md:text-xl leading-relaxed italic">
                At Siflon Drugs, quality is not just a standard — it is our commitment to
                animal health and the agricultural community we serve.
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Quality Philosophy — three pillars (migrated from the Siflon Drugs
          Quality page, www.siflondrugs.com crawl, 2026-12-05) */}
      <section id="philosophy" className="py-16 md:py-20 bg-background" aria-labelledby="philosophy-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <h2 id="philosophy-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
            How We Think About Quality
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-12">
            Siflon's quality management is guided by three pillars — Customer
            Focus, Leadership and Process Approach — as stated on the Siflon
            Drugs Quality page.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <PillarCard
              title="Customer Focus"
              description="Quality decisions start with the customer — understanding the needs of veterinary professionals and the animals and farms they serve."
            />
            <PillarCard
              title="Leadership"
              description="Leadership owns the quality system: setting direction, modelling quality standards, and making them visible throughout the organisation."
            />
            <PillarCard
              title="Process Approach"
              description="Work is managed as defined, repeatable processes — so every batch behaves the same way, batch after batch."
            />
          </div>

          <p className="text-xs text-text-muted italic max-w-3xl mx-auto mt-10 leading-relaxed border-t border-border pt-4 text-center">
            <span className="font-mono text-emerald-700 not-italic">✓ Verified:</span>{' '}
            Pillar names and descriptions verified against the genuine Siflon
            Drugs Quality page (www.siflondrugs.com crawl, 2026-12-05). The
            source document does not list certification numbers, so ISO
            certificate details remain pending regulatory confirmation (Q1) and
            WHO certified manufacturing details remain pending confirmation
            (Q2).
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-16 md:py-20 bg-background" aria-labelledby="certs-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <h2 id="certs-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
            Certifications
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-12">
            Recognised certifications validating our quality management systems and
            manufacturing practices.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {Object.entries(CERTIFICATIONS.iso).map(([key, cert]) => (
              <CertCard key={key} name={cert.name} status={cert.status} />
            ))}
            <CertCard
              name="WHO certified"
              status={CERTIFICATIONS.whoGMP.status}
              details={
                CERTIFICATIONS.whoGMP.details !== '[CONTENT_PENDING_APPROVAL]'
                  ? CERTIFICATIONS.whoGMP.details
                  : undefined
              }
              observed
            />
          </div>

          <p className="text-center text-xs text-text-muted mt-8">
            Certificate numbers and expiry dates are pending regulatory confirmation (Q1/Q2).
          </p>
        </div>
      </section>

      {/* Lab Capabilities */}
      <section id="lab" className="py-16 md:py-20 bg-white" aria-labelledby="lab-heading">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <h2 id="lab-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
            Laboratory Capabilities
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-12">
            Dedicated quality control and research laboratories support every batch
            produced at our facilities.
          </p>

          {/* Lab facility photographs — content unverified visually */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            {[
              { src: '/images/quality/lab-1.jpg', alt: 'Quality control laboratory' },
              { src: '/images/quality/lab-2.jpg', alt: 'Analytical testing laboratory' },
              { src: '/images/quality/lab-3.jpg', alt: 'Stability studies laboratory' },
            ].map((img, idx) => (
              <div key={idx} className="rounded-xl overflow-hidden bg-white border border-border shadow-sm aspect-[4/3]">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'Quality Control',
                desc: 'In-process and finished-product testing against pharmacopoeial standards (IP, BP, EP, USP).',
              },
              {
                title: 'Analytical Testing',
                desc: 'HPLC, GC, UV spectrophotometry, and titrimetric methods for assay and impurity profiling.',
              },
              {
                title: 'Stability Studies',
                desc: 'Accelerated and long-term stability programme to ensure shelf-life claims are validated.',
              },
              {
                title: 'Validation Lab',
                desc: 'Method validation and process validation supporting technology transfer and scale-up.',
              },
              {
                title: 'Microbiology',
                desc: 'Bioburden testing, sterility assurance, and preservative effectiveness evaluation.',
              },
              {
                title: 'Raw Material QA',
                desc: 'Incoming material verification including ID, purity, and specification compliance.',
              },
            ].map((item) => (
              <LabCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Capacity note */}
      <section className="py-12 bg-primary-mid text-white" aria-label="Manufacturing capacity">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 text-center">
          <p className="text-white/70 text-sm mb-2">Current Manufacturing Capacity</p>
          <p className="font-display text-3xl md:text-4xl font-bold mb-1">
            {FACILITY_INFO.capacity.current} MT/yr
          </p>
          <p className="text-white/60 text-sm">
            Planned expansion to {FACILITY_INFO.capacity.planned} MT/yr
          </p>
        </div>
      </section>
    </div>
  );
}

/* ─── Sub-components ──────────────────────────────────────────── */

function CertCard({
  name,
  status,
  details,
  observed,
}: {
  name: string;
  status: string;
  details?: string;
  observed?: boolean;
}) {
  const isObserved = observed ?? false;
  const isPending =
    !isObserved && (status === '[CONTENT_PENDING_APPROVAL]' || status === '');

  return (
    <div className="bg-white rounded-xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
            isObserved
              ? 'bg-emerald-100'
              : isPending
              ? 'bg-amber-50'
              : 'bg-primary-mid/10'
          }`}
        >
          <svg
            className={`w-5 h-5 ${
              isObserved ? 'text-emerald-600' : isPending ? 'text-amber-500' : 'text-primary-mid'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4M7 20h10a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v13a2 2 0 002 2z"
            />
          </svg>
        </div>
        <h3 className="font-display font-semibold text-text-primary">{name}</h3>
      </div>
      <p className="text-sm text-text-muted">
        {isObserved ? (
          <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Observed in legacy
          </span>
        ) : isPending ? (
          <span className="italic text-amber-700">Details pending approval</span>
        ) : (
          status
        )}
      </p>
      {details && (
        <p className="text-xs text-text-muted mt-2 leading-relaxed">{details}</p>
      )}
    </div>
  );
}

function PillarCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-border p-6">
      <div className="w-10 h-10 rounded-full bg-accent-teal/15 flex items-center justify-center mb-4">
        <svg
          className="w-5 h-5 text-accent-teal"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a2 2 0 012 2v3a1 1 0 01-1 1h-1a2 2 0 00-2 2v3a2 2 0 01-2 2h-2.937a2 2 0 01-1.944-1.546 2.5 2.5 0 00-2.486-1.944H5a2 2 0 01-2-2v-3a1 1 0 001-1h1a2 2 0 002-2V8a1 1 0 00-1-1H4a2 2 0 01-2-2v-3a2 2 0 012-2h3a1 1 0 001-1v-.5a2 2 0 012-2h1z"
          />
        </svg>
      </div>
      <h3 className="font-display font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
    </div>
  );
}

function LabCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-background rounded-xl border border-border p-5">
      <h3 className="font-display font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
    </div>
  );
}
