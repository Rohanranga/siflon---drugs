import Link from 'next/link';
import { NEWS_ARTICLES } from '@/lib/constants';
import type { Metadata } from 'next';

export function generateMetadata(): Metadata {
  return {
    title: 'News & Updates',
    description:
      'Stay up to date with the latest announcements, events, and milestones from Siflon Drugs.',
    alternates: { canonical: '/news' },
  };
}

export default function NewsPage() {
  const articles = NEWS_ARTICLES ?? [];

  // Always render the page — never use `notFound()` even when empty
  // Article data (T10) drives conditional display of content vs. empty state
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
            News
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-primary-mid/5 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            News &amp; Updates
          </h1>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
            The latest announcements, event participation, and milestones from Siflon Drugs.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {articles.length === 0 ? (
          /* T10 is empty — show empty state rather than hiding the page */
          <section className="py-20 md:py-28 bg-white" aria-labelledby="news-empty-heading">
            <div className="max-w-screen-xl mx-auto px-4 md:px-6 text-center">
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
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  />
                </svg>
              </div>
              <h2
                id="news-empty-heading"
                className="font-display font-semibold text-text-primary text-lg mb-2"
              >
                No Articles Published Yet
              </h2>
              <p className="text-sm text-text-muted max-w-md mx-auto mb-6">
                Our news section is currently being prepared. New articles, event coverage, and
                announcements will appear here as they are approved for publication.
              </p>
              <p className="text-xs text-text-muted/70 italic">
                T10 — News article metadata pending stakeholder submission.
              </p>
            </div>
          </section>
        ) : (
          <section className="py-12 md:py-16 bg-background">
            <div className="max-w-screen-xl mx-auto px-4 md:px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

/* ─── Sub-components ──────────────────────────────────────────── */

function ArticleCard({
  article,
}: {
  article: {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    category?: string;
  };
}) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className="block bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow group"
    >
      <div className="aspect-[16/9] bg-primary-mid/5 flex items-center justify-center">
        <svg
          className="w-12 h-12 text-primary-mid/20 group-hover:text-primary-mid/30 transition-colors"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M3 21h18v-2H3v2zm0-4h18v-2H3v2zm0-4h18v-2H3v2zm0-4h18V7H3v2zM9 3H3v2h6V3z" />
        </svg>
      </div>
      <div className="p-5">
        {article.category && (
          <span className="inline-block text-xs font-medium text-accent-teal mb-2 uppercase tracking-wide">
            {article.category}
          </span>
        )}
        <h3 className="font-display font-semibold text-text-primary group-hover:text-primary-mid transition-colors mb-2">
          {article.title}
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed mb-3 line-clamp-3">
          {article.excerpt}
        </p>
        <time className="text-xs text-text-muted font-mono">{article.date}</time>
      </div>
    </Link>
  );
}
