import '@/styles/globals.css';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SITE_METADATA } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_METADATA.name,
  url: SITE_METADATA.url,
};

/*
 * The site serves a per-request CSP nonce (see src/middleware.ts) that is
 * stamped onto the inline flight/bootstrap scripts Next.js renders. A nonce
 * is only meaningful when the HTML is rendered at request time, so these
 * segments must render on demand rather than as static files — otherwise the
 * baked HTML carries no nonce and the browser's `script-src 'self'
 * 'nonce-…'` policy still blocks the inline scripts (breaking client-side
 * hydration: mobile-nav focus trap, product search, contact form states).
 *
 * `sitemap.ts` and `robots.ts` are top-level metadata routes, NOT descendants
 * of this layout, so they remain static.
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    default: 'Siflon Drugs — Veterinary Pharmaceuticals, Scientifically Delivered',
    template: '%s | Siflon Drugs',
  },
  description: 'Veterinary pharmaceutical manufacturer with documented quality standards. Producing active pharmaceutical ingredients for animal health worldwide.',
  openGraph: {
    type: 'website',
    siteName: SITE_METADATA.name,
    locale: 'en_US',
    url: SITE_METADATA.url,
    images: [
      {
        url: '/images/hero/og-social-1200x630.jpg',
        width: 1200,
        height: 630,
        alt: 'Siflon Drugs — Veterinary Pharmaceuticals, Scientifically Delivered',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.name,
    site: SITE_METADATA.name,
    images: ['/images/hero/og-social-1200x630.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        {/* Fonts are preloaded automatically by next/font/google above */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="antialiased bg-background text-text-primary flex flex-col min-h-screen">
        <a
          href="#main-content"
          className="skip-link focus:not-sr-only focus:absolute focus:z-[60] top-0 left-0"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
