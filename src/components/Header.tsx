import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, buildSmsHref } from '../data/salmeronData';

const NAV_LINKS = [
  { label: 'CUSTOM BUILDER', href: '#builder' },
  { label: 'PACKAGES', href: '#packages' },
  { label: 'STANDARDS', href: '#standards' },
  { label: 'BOOKING', href: '#booking' },
] as const;

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const quickSmsHref = buildSmsHref(
    'Hi Salmeron Auto Spa! I would like to schedule a hand wash or detail in Porter, TX.'
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0C] border-b-2 border-[#27272A]">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Geometric Badge + Single-Line Brand Wordmark */}
        <a
          href="#top"
          onClick={() => setDrawerOpen(false)}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label="Salmeron Auto Spa Home"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border-2 border-[#EAB308] bg-[#EAB308] text-[#0B0B0C] transition-colors duration-150 group-hover:bg-white group-hover:border-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.75"
              strokeLinecap="square"
            >
              <path d="M18 6H9L6 9.5L9 12H15L18 14.5L15 18H6" />
            </svg>
          </span>
          <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white uppercase whitespace-nowrap shrink-0">
            SALMERON AUTO SPA
          </span>
        </a>

        {/* Zone 2: Monospace Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs font-semibold tracking-wider text-zinc-300 hover:text-[#EAB308] underline-offset-8 hover:underline decoration-2 decoration-[#EAB308] transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Signal Yellow Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#EAB308] px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-[#0B0B0C] hover:bg-[#FACC15] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[42px]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>CALL {BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden items-center justify-center rounded-[4px] border-2 border-[#27272A] bg-[#141417] text-white hover:border-[#EAB308] hover:text-[#EAB308] transition-colors duration-150 min-h-[44px] min-w-[44px]"
          >
            {drawerOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#0B0B0C] border-t-2 border-[#27272A] border-b-2 border-b-[#EAB308]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y-2 divide-[#27272A]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-between px-5 py-4 font-mono text-sm font-semibold tracking-wider text-white hover:bg-[#141417] hover:text-[#EAB308] transition-colors min-h-[52px]"
              >
                <span>{link.label}</span>
                <span className="text-zinc-500" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>

          <div className="p-4 sm:p-5 bg-[#121215] border-t-2 border-[#27272A] space-y-3">
            <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
              <span>{BUSINESS_INFO.shortLocation}</span>
              <span>{BUSINESS_INFO.hoursMono}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#EAB308] px-3 py-3 font-mono text-xs font-bold tracking-wider text-[#0B0B0C] hover:bg-[#FACC15] min-h-[44px] whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>CALL NOW</span>
              </a>
              <a
                href={quickSmsHref}
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border-2 border-white bg-[#0B0B0C] px-3 py-3 font-mono text-xs font-bold tracking-wider text-white hover:bg-white hover:text-[#0B0B0C] min-h-[44px] whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>TEXT NOW</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
