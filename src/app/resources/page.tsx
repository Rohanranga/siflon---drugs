import Link from 'next/link';
import { SITE_METADATA } from '@/lib/constants';
import type { Metadata } from 'next';

export function generateMetadata(): Metadata {
  return {
    title: 'Resources',
    description:
      'Access technical documents, product literature, regulatory guides, and other downloadable resources from Siflon Drugs.',
    alternates: { canonical: '/resources' },
  };
}

// Placeholder resource categories — populated when TDS/documents are approved
const RESOURCE_CATEGORIES = [
  { id: 'tds', label: 'Technical Data Sheets', count: 0 },
  { id: 'brochures', label: 'Product Brochures', count: 0 },
  { id: 'regulatory', label: 'Regulatory Documents', count: 0 },
  { id: 'certificates', label: 'Certificates', count: 0 },
  { id: 'presentations', label: 'Presentations', count: 0 },
] as const;

interface ResourceDoc {
  id: string;
  title: string;
  category: string;
  date: string;
  format: string;
  size: string;
}

// Empty until stakeholders upload approved documents.
// Phase 7 (Batch 5): the six PDFs in the siflonpharma.com crawl are Siflon-Pharma
// formulation documents — not Siflon Drugs TDS/CEP/brochures. They were NOT
// migrated here (see PHASE-7-SOURCE-INVENTORY.md §2.7). This page keeps a clear
// empty state with no fake download links.
const RESOURCES: ResourceDoc[] = [];

export default function ResourcesPage() {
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
            Resources
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-primary-mid/5 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Resources
          </h1>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
            Download technical documentation, regulatory certificates, and product
            literature. All documents are subject to stakeholder approval before publication.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* Category Filter */}
        <section className="py-8 bg-white border-b border-border" aria-label="Resource categories">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <div className="flex flex-wrap gap-2">
              {RESOURCE_CATEGORIES.map((cat) => (
                <span
                  key={cat.id}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-sm text-text-secondary"
                >
                  {cat.label}
                  <span className="text-xs text-text-muted font-mono">({cat.count})</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Document List */}
        <section className="py-16 md:py-20 bg-background" aria-labelledby="docs-heading">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <h2 id="docs-heading" className="sr-only">Available Documents</h2>

            {RESOURCES.length === 0 ? (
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
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-text-primary text-lg mb-2">
                  No Documents Available Yet
                </h3>
                <p className="text-sm text-text-muted max-w-sm mx-auto mb-6">
                  Technical data sheets, certificates, and brochures are being prepared for
                  upload. Check back soon or contact us for specific documentation requests.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-mid text-white rounded-lg font-medium text-sm hover:bg-primary-dark transition-colors"
                >
                  Request Documentation
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                {RESOURCES.map((doc) => (
                  <ResourceCard key={doc.id} doc={doc} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Need help section */}
        <section className="py-12 bg-white border-t border-border" aria-labelledby="help-heading">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6 text-center">
            <h2 id="help-heading" className="font-display text-xl font-bold text-text-primary mb-2">
              Need Specific Documentation?
            </h2>
            <p className="text-text-secondary text-sm mb-4">
              If you need a document that is not listed above, please contact our team.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm text-accent-teal font-medium hover:underline"
            >
              Go to Contact Page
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

function ResourceCard({ doc }: { doc: ResourceDoc }) {
  const formatIcon = (fmt: string) => {
    if (fmt.includes('PDF') || fmt.includes('pdf')) return 'pdf';
    if (fmt.includes('DOC') || fmt.includes('doc')) return 'doc';
    return 'file';
  };

  return (
    <div className="bg-background rounded-xl border border-border p-4 flex items-start gap-4 hover:shadow-md transition-shadow">
      <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
        <svg
          className="w-5 h-5 text-red-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          {formatIcon(doc.format) === 'pdf' ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-3 3v-6m4 0H9a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2h-5M9 7l3-3 3 3"
            />
          )}
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-text-primary text-sm truncate">{doc.title}</p>
        <div className="flex items-center gap-3 mt-1 text-xs text-text-muted">
          <span>{doc.category}</span>
          <span>·</span>
          <span>{doc.date}</span>
          <span>·</span>
          <span className="font-mono">{doc.size}</span>
        </div>
      </div>
      <Link
        href="#"
        className="shrink-0 px-3 py-1.5 text-xs font-medium text-primary-mid border border-primary-mid/30 rounded-lg hover:bg-primary-mid hover:text-white transition-colors"
        aria-label={`Download ${doc.title}`}
      >
        Download
      </Link>
    </div>
  );
}
