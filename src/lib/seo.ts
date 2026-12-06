import { SITE_METADATA } from './constants';

export interface SEOProps {
  title: string;
  description?: string;
  canonical?: string;
  openGraph?: {
    images?: Array<{ url: string; alt?: string }>;
  };
}

export function generateSEOMetadata({
  title,
  description = SITE_METADATA.description,
  canonical,
  openGraph,
}: SEOProps) {
  const url = canonical || SITE_METADATA.url;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_METADATA.name,
      locale: 'en_US',
      ...openGraph,
    },
    alternates: {
      languages: {
        en: '/en',
      },
    },
  };
}

export const DEFAULT_SEO = {
  title: SITE_METADATA.name,
  description: SITE_METADATA.description,
};