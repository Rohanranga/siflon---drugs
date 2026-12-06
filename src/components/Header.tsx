'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useCallback, useEffect, useRef } from 'react';
import { SITE_METADATA } from '@/lib/constants';

/* True when the OS/browser requests reduced motion (M-04: gate staggered
   nav animation). Falls back to false on SSR / unsupported envs. */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/quality', label: 'Quality' },
  { href: '/exports', label: 'Exports' },
  { href: '/contact', label: 'Contact' },
  { href: '/careers', label: 'Careers' },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (!mobileOpen) return;

    // Scroll-lock the background
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog on open
    const menu = menuRef.current;
    const focusables = menu
      ? Array.from(
          menu.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];
    (focusables[0] ?? menu)?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
        return;
      }
      // Focus trap: keep Tab/Shift+Tab cycling inside the dialog
      if (e.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        closeMenu();
      }
    };

    // Delay binding to avoid capturing the click that opened it
    const t = setTimeout(() => document.addEventListener('mousedown', handleClickOutside), 0);

    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      // Return focus to the menu trigger when the menu closes
      triggerRef.current?.focus();
    };
  }, [mobileOpen, closeMenu]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          aria-label={`${SITE_METADATA.name} home`}
          className="flex items-center gap-2 group"
        >
          {/* Website logo — Siflon Drugs primary lockup.
              public/images/logo/logo.png is byte-identical (SHA256 5fe86948…) to the
              owner-provided logo; treated as a horizontal symbol+wordmark lockup
              (182×85), so the separate text label is omitted. If the PNG proves to
              be symbol-only, add the text span back beside it. */}
          <Image
            src="/images/logo/logo.png"
            alt="Siflon Drugs"
            width={182}
            height={85}
            className="shrink-0 h-9 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-1"
          role="navigation"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <NavLink key={href} href={href} label={label} active={pathname === href || (href !== '/' && pathname.startsWith(href))} />
          ))}
        </nav>

        {/* CTA Button (desktop) */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent-teal text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-accent-teal-dark focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 transition-all"
          >
            Contact Sales
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {mobileOpen ? (
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <>
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile slide-in overlay */}
      {mobileOpen && (
        <div
          ref={menuRef}
          className="md:hidden fixed inset-0 top-16 z-40 bg-primary-dark/95 backdrop-blur-lg animate-fadein"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col px-6 py-8 gap-1 max-h-full overflow-y-auto">
            {NAV_LINKS.map(({ href, label }, i) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                className={`flex items-center py-3 px-4 rounded-md text-base font-medium transition-colors ${
                  pathname === href || (href !== '/' && pathname.startsWith(href))
                    ? 'bg-accent-teal/20 text-accent-teal'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
                style={prefersReducedMotion ? undefined : { animationDelay: `${i * 50}ms` }}
              >
                {label}
              </Link>
            ))}
            <div className="mt-6 pt-6 border-t border-white/10">
              <Link
                href="/contact"
                onClick={closeMenu}
                className="block w-full text-center bg-accent-teal text-white font-semibold px-4 py-3 rounded-md hover:bg-accent-teal-dark transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors ${
        active
          ? 'text-accent-teal'
          : 'text-text-secondary hover:text-text-primary'
      }`}
      aria-current={active ? 'page' : undefined}
    >
      {label}
      {active && (
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-accent-teal rounded-full"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
