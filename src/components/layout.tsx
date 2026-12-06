import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { SITE_METADATA } from '@/lib/constants';

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary">
            {SITE_METADATA.name}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <NavigationItem href="/" label="Home" active={pathname === '/'} />
            <NavigationItem href="/about" label="About" active={pathname === '/about'} />
            <NavigationItem href="/products" label="Products" active={pathname.startsWith('/products')} />
            <NavigationItem href="/quality" label="Quality" active={pathname === '/quality'} />
            <NavigationItem href="/exports" label="Exports" active={pathname === '/exports'} />
            <NavigationItem href="/contact" label="Contact" active={pathname === '/contact'} />
            <NavigationItem href="/careers" label="Careers" active={pathname === '/careers'} />
          </nav>

          {/* Mobile Menu Button */}
          <MobileMenuButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Company Info */}
            <div>
              <h3 className="font-bold text-lg mb-3">{SITE_METADATA.name}</h3>
              <p className="text-sm opacity-90">
                © {new Date().getFullYear()} [CONTENT_PENDING_APPROVAL]
              </p>
              <p className="text-xs mt-1">
                Plot 76 & 77, Madinaguda, Hyderabad
              </p>
              {/* Phase 7 (C1): shown from legacy Siflon-Pharma contact block in Siflon group materials */}
              <p className="text-xs mt-1 text-white/50">
                ⚑ C1: address pending business verification
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="hover:underline">About Us</Link></li>
                <li><Link href="/products" className="hover:underline">Products</Link></li>
                <li><Link href="/quality" className="hover:underline">Quality</Link></li>
                <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-3">Contact</h4>
              <p className="text-sm">Phone: +91-40-32573153</p>
              <p className="text-sm">Email: info@siflondrugs.com</p>
            </div>
          </div>

          <div className="border-t border-white/20 mt-6 pt-4 text-center text-xs opacity-80">
            <p>
              This website is under construction. Content pending stakeholder approval.
              All product data, certifications, and company information placeholders
              will be updated upon formal sign-off.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavigationItem({
  href,
  label,
  active
}: {
  href: string;
  label: string;
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={`transition-colors ${
        active
          ? 'text-primary font-semibold border-b-2 border-primary'
          : 'text-text-secondary hover:text-primary'
      }`}
    >
      {label}
    </Link>
  );
}

function MobileMenuButton() {
  const [open, setOpen] = useState(false);

  return (
    <button
      aria-label="Toggle menu"
      aria-expanded={open}
      onClick={() => setOpen(!open)}
      className="md:hidden p-2 rounded-md hover:bg-gray-100"
    >
      {open ? '✕' : '☰'}
    </button>
  );
}