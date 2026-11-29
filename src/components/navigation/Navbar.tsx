import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useRouter } from '../../utils/router';
import { StudioLogo } from '../ui/StudioLogo';

const NAV_ITEMS = [
  { label: 'Projects', path: '/projects' },
  { label: '3D Studio', path: '/exploration' },
  { label: 'Drawings', path: '/drawings' },
  { label: 'Services', path: '/services' },
  { label: 'Studio', path: '/studio' },
] as const;

export const Navbar: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isActive = (itemPath: string) => {
    if (itemPath === '/projects') {
      return pathname === '/projects' || pathname.startsWith('/projects/');
    }
    return pathname === itemPath;
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        openBtnRef.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (path: string) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 w-full bg-[#F6F4EF] border-b border-[rgba(20,20,19,0.1)]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            aria-label="VELA ARCHITECTS Home"
            className="whitespace-nowrap shrink-0"
          >
            <StudioLogo tone="dark" />
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`editorial-link text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? 'text-[#1C3D6E] font-semibold'
                      : 'text-[#141413]/75 hover:text-[#141413]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action on desktop, Menu button on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/contact');
              }}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#F6F4EF] bg-[#141413] hover:bg-[#1C3D6E] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Enquire
            </a>

            <button
              ref={openBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-overlay"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141413] hover:bg-[#EAE6DD] transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Full-Screen Navigation Overlay */}
      {menuOpen && (
        <div
          id="mobile-navigation-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141413] text-[#F6F4EF] px-6 py-6 sm:px-10 overflow-y-auto"
        >
          <div className="flex items-center justify-between h-12">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/');
              }}
              aria-label="VELA ARCHITECTS Home"
            >
              <StudioLogo tone="light" />
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#F6F4EF] hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="my-10 flex flex-col gap-4">
            {[
              { label: 'Home', path: '/' },
              ...NAV_ITEMS,
              { label: 'Contact', path: '/contact' },
            ].map((item, idx) => {
              const active = item.path === '/' ? pathname === '/' : isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-baseline justify-between border-b border-white/10 pb-3 transition-colors ${
                    active ? 'text-[#D4C5A9]' : 'text-[#F6F4EF] hover:text-[#D4C5A9]'
                  }`}
                >
                  <span className="font-display text-3xl sm:text-4xl font-normal tracking-tight">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs text-white/50">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-[#B8B3A8]">
            <span>Zurich · Kyoto · London</span>
            <span>studio@vela-architects.example</span>
          </div>
        </div>
      )}
    </>
  );
};
