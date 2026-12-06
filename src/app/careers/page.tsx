import Link from 'next/link';
import { CAREERS_INFO } from '@/lib/constants';
import type { Metadata } from 'next';

export function generateMetadata(): Metadata {
  return {
    title: 'Careers | Join Our Team',
    description:
      'Explore career opportunities at Siflon Drugs. We are building a world-class veterinary pharmaceutical team in India. View open positions and learn about our culture.',
    alternates: { canonical: '/careers' },
  };
}

export default function CareersPage() {
  const openings = CAREERS_INFO.openings ?? [];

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
            Careers
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-primary-mid/5 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12 md:py-20">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Build Your Career at Siflon Drugs
            </h1>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-6">
              Join a WHO certified manufacturing team dedicated to animal health,
              scientific excellence, and global impact. We invest in our people's growth,
              safety, and professional development.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#openings"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-mid text-white rounded-lg font-medium text-sm hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2"
              >
                View Open Roles
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <Link
                href="#culture"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-border text-text-primary rounded-lg font-medium text-sm hover:bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2"
              >
                Our Culture
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* Stats Band */}
        <section className="bg-primary-mid text-white py-10" aria-label="Company highlights">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <Stat value="WHO certified" label="Facilities" />
              <Stat value="32" label="Export Countries" />
              <Stat value="India" label="Headquartered" note="Hyderabad & Anantapur" />
              <Stat value="Est. 1996" label="Group Legacy" />
            </div>
          </div>
        </section>

        {/* Benefits / Culture */}
        <section id="culture" className="py-16 md:py-20 bg-white" aria-labelledby="benefits-heading">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <h2 id="benefits-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
              Why Work With Us
            </h2>
            <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-12">
              We offer a supportive environment where technical expertise and professional
              growth go hand in hand.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                {
                  title: 'Safety First',
                  desc: 'A strong safety culture across all facilities with ongoing training and modern PPE standards.',
                },
                {
                  title: 'Continuous Learning',
                  desc: 'Regular training programmes, workshops, and opportunities for professional certification.',
                },
                {
                  title: 'Global Impact',
                  desc: 'Contribute to products that reach 32 countries and improve animal health worldwide.',
                },
                {
                  title: 'Modern Facilities',
                  desc: 'WHO certified plants with PTFE-lined reactors and advanced analytical instrumentation.',
                },
                {
                  title: 'Collaborative Culture',
                  desc: 'Cross-functional teams working together on quality, innovation, and operational excellence.',
                },
                {
                  title: 'Growth Pathways',
                  desc: 'Clear progression routes from technician to senior roles with mentorship support.',
                },
              ].map((item) => (
                <BenefitCard key={item.title} {...item} />
              ))}
            </div>

            {/* Culture narrative — migrated in Phase 7 from Siflon group materials
                (siflonpharma.com careers page). Per the Phase 8 source audit, that
                crawl is NOT the authoritative source for Siflon Drugs; the narrative
                is retained below as group-level copy, explicitly flagged as
                unverified for Siflon Drugs pending management confirmation. */}
            <div className="max-w-3xl mx-auto mt-14">
              <h3 className="font-display text-lg font-semibold text-text-primary mb-5 text-center">
                Life at Siflon
              </h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Our people are our most valuable asset. Our culturally diverse
                workforce is one of our biggest strengths — the rich experience our
                colleagues bring, across varied skill-sets and backgrounds, is
                invaluable. We are proud that our workforce is bound together by
                our common values.
              </p>
              <p className="text-text-secondary leading-relaxed mb-4">
                We are committed to hiring exceptionally talented people and
                nurturing them professionally. Our multi-dimensional work
                environment offers high-growth opportunities through challenging
                roles with clear responsibilities, and employees are given
                opportunities to enhance their technical and soft skills through
                continuous training and development programmes.
              </p>
              <p className="text-text-secondary leading-relaxed">
                As an employee of Siflon, you will work with an inspiring,
                approachable and visionary leadership. Our open, enabling and
                trust-based culture offers an exciting environment to work and
                grow.
              </p>

              <p className="text-xs text-text-muted italic mt-10 leading-relaxed border-t border-border pt-4">
                <span className="font-mono text-amber-700 not-italic">
                  ⚑ Verification pending:
                </span>{' '}
                Culture statements above were migrated in Phase 7 from Siflon group
                materials (siflonpharma.com careers page). The Phase 8 source audit
                identified that crawl as a Siflon Pharma source — not the authority
                for Siflon Drugs — so these statements remain unverified for Siflon
                Drugs and await confirmation by Siflon management. The verified
                careers application channel for Siflon Drugs is the
                career@siflondrugs.com address shown above (genuine Siflon Drugs
                careers page, www.siflondrugs.com crawl, 2026-12-05).
              </p>
            </div>
          </div>
        </section>

        {/* Current Openings */}
        <section id="openings" className="py-16 md:py-20 bg-background" aria-labelledby="jobs-heading">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <h2 id="jobs-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
              Current Openings
            </h2>
            <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-10">
              Explore the latest opportunities to join our growing team.
            </p>

            {openings.length === 0 ? (
              <div className="max-w-xl mx-auto text-center py-16 bg-white rounded-xl border border-border">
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
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-text-primary text-lg mb-2">
                  No Active Vacancies
                </h3>
                <p className="text-sm text-text-muted max-w-sm mx-auto mb-6">
                  We do not currently have any open positions listed. New opportunities will be
                  posted here as they become available.
                </p>
                <p className="text-sm text-text-muted leading-relaxed">
                  Applications are sent with a detailed CV and cover letter, with
                  motivation to work for Siflon Drugs. Know more about careers:{' '}
                  <span className="font-mono text-text-primary">
                    career@siflondrugs.com
                  </span>{' '}
                  <span className="text-xs">
                    (verified from the genuine Siflon Drugs careers page,
                    www.siflondrugs.com crawl, 2026-12-05)
                  </span>
                  .
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
                {openings.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Application Process */}
        <section className="py-16 md:py-20 bg-white" aria-labelledby="process-heading">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <h2 id="process-heading" className="font-display text-2xl md:text-3xl font-bold text-text-primary text-center mb-4">
              How to Apply
            </h2>
            <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto text-center mb-12">
              Our recruitment process is straightforward and transparent.
            </p>

            <div className="max-w-2xl mx-auto">
              <ProcessStep number={1} title="Submit Your Application" desc="Send your resume and a cover letter through our contact form or via email." />
              <ProcessStep number={2} title="Initial Review" desc="Our HR team reviews applications and matches skills to open requirements." />
              <ProcessStep number={3} title="Interview" desc="Shortlisted candidates are invited for a technical and cultural fit interview." />
              <ProcessStep number={4} title="Offer & Onboarding" desc="Successful candidates receive an offer and begin structured onboarding." />
            </div>

            <p className="text-center text-xs text-text-muted mt-8">
              Approval workflow details are pending stakeholder confirmation (H4).
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-primary-mid text-white" aria-labelledby="cta-heading">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6 text-center">
            <h2 id="cta-heading" className="font-display text-2xl md:text-3xl font-bold mb-4">
              Ready to Make an Impact?
            </h2>
            <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-8">
              Even if there are no current openings, we welcome unsolicited applications
              from talented individuals who share our commitment to quality and animal health.
            </p>
            <Link
              href="/contact?department=careers"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-mid rounded-lg font-semibold text-sm hover:bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-primary-mid"
            >
              Contact Our Team
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

/* ─── Sub-components ──────────────────────────────────────────── */

function Stat({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div>
      <div className="font-display text-2xl md:text-3xl font-bold">{value}</div>
      <div className="text-sm text-white/70 mt-1">{label}</div>
      {note && <div className="text-xs text-white/50 mt-0.5">{note}</div>}
    </div>
  );
}

function BenefitCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-background rounded-xl border border-border p-6">
      <h3 className="font-display font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
    </div>
  );
}

function JobCard({ job }: { job: { id: string; title: string; location: string; department: string } }) {
  return (
    <div className="bg-white rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-display font-semibold text-text-primary">{job.title}</h3>
      </div>
      <div className="flex flex-wrap gap-2 text-xs text-text-muted mb-4">
        <span className="px-2 py-0.5 bg-background rounded-full">{job.location}</span>
        <span className="px-2 py-0.5 bg-background rounded-full">{job.department}</span>
      </div>
      <Link
        href={`/careers/${job.id}`}
        className="text-sm text-accent-teal font-medium hover:underline"
      >
        View Details →
      </Link>
    </div>
  );
}

function ProcessStep({
  number,
  title,
  desc,
}: {
  number: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-4 mb-8 last:mb-0">
      <div className="w-8 h-8 rounded-full bg-accent-teal/15 border-2 border-accent-teal flex items-center justify-center shrink-0">
        <span className="font-mono text-sm font-bold text-accent-teal">{number}</span>
      </div>
      <div>
        <h3 className="font-display font-semibold text-text-primary mb-1">{title}</h3>
        <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
