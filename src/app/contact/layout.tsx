import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact Us | Get in Touch',
  description:
    'Reach out to Siflon Drugs for product enquiries, technical support, or export inquiries. Corporate office in Hyderabad, India.',
  alternates: {
    canonical: `${SITE_METADATA.url}/contact`,
  },
};

/*
 * Server-component layout exists solely to export route metadata for
 * /contact (the contact page.tsx is a client component and cannot export
 * metadata). Pass-through only — no DOM wrapper is added.
 */
export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
