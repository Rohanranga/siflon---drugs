import Link from 'next/link';
import Image from 'next/image';
import { LEGAL_ENTITY_NAME, FOUNDING_YEARS } from '@/lib/constants';
import { PRODUCTS } from '@/data/products';

const FOOTER_LINKS = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Story', href: '/about#story' },
    { label: 'Our Mission', href: '/about#mission' },
    { label: 'Careers', href: '/careers' },
  ],
  products: [
    { label: 'All Products', href: '/products' },
    ...PRODUCTS.map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
  ],
  quality: [
    { label: 'Certifications', href: '/quality#certifications' },
    { label: 'Quality Assurance', href: '/quality#certifications' },
    { label: 'Quality Policy', href: '/quality#policy' },
  ],
  about: [
    { label: 'Manufacturing', href: '/about#manufacturing' },
    { label: 'Global Presence', href: '/exports' },
    { label: 'Leadership', href: '/about#leadership' },
  ],
  contact: [
    { label: 'Contact Form', href: '/contact' },
    { label: 'Address', href: '/contact#info-heading' },
    { label: 'Phone', href: '/contact#info-heading' },
  ],
  legal: [],
};

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white" role="contentinfo">
      {/* Main footer grid */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Column 1: Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <FooterBrand />
          </div>

          {/* Columns 2–6: Link groups */}
          {Object.entries(FOOTER_LINKS).map(([key, links]) => (
            <FooterColumn key={key} title={footerTitle(key)} links={links} />
          ))}
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/60">
          <p>
            &copy; {LEGAL_ENTITY_NAME === '[CONTENT_PENDING_APPROVAL]'
              ? '[LEGAL_ENTITY]'
              : LEGAL_ENTITY_NAME}{' '}
            {FOUNDING_YEARS.drugs}-{CURRENT_YEAR}. All rights reserved.
          </p>
          <p>
            Veterinary Pharmaceuticals, Scientifically Delivered
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterBrand() {
  return (
    <div>
      <Link
        href="/"
        aria-label="Siflon Drugs home"
        className="inline-block mb-3"
      >
        {/* Website logo (footer instance).
            public/images/logo/logo.png is byte-identical (SHA256 5fe86948…) to the
            owner-provided logo. It is a blue lockup on a transparent background,
            which would be low-contrast on this dark footer (bg-primary-dark
            #0B1D2A); the filter renders it white so it matches the footer's
            white text. Verified in a browser on the next fresh build. */}
        <Image
          src="/images/logo/logo.png"
          alt="Siflon Drugs"
          width={182}
          height={85}
          className="h-8 w-auto"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
      </Link>
      <p className="text-sm text-white/70 leading-relaxed">
        Veterinary pharmaceutical manufacturer with documented quality standards.
        Scientifically delivered solutions for animal health worldwide.
      </p>
      <div className="mt-4 text-xs text-white/50 space-y-1">
        <p>Plot 76 &amp; 77, Madinaguda</p>
        <p>Hyderabad, Telangana, India</p>
        {/* Phase 7 (C1): shown from legacy Siflon-Pharma contact block in Siflon group materials */}
        <p className="text-white/40">⚑ C1: address pending business verification</p>
      </div>
    </div>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-3 font-mono">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map(({ label, href }) => (
          <li key={`${label}-${href}`}>
            <Link
              href={href}
              className="text-sm text-white/70 hover:text-accent-teal transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function footerTitle(key: string): string {
  const map: Record<string, string> = {
    company: 'Company',
    products: 'Products',
    quality: 'Quality',
    about: 'About',
    contact: 'Contact',
    legal: 'Legal',
  };
  return map[key] ?? key;
}

// Use constants from lib for legal entity and founding year
