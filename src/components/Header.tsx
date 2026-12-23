import { useState } from 'react';
import { Aperture, Menu, Search, ShoppingBag, Truck, X } from 'lucide-react';
import { CategoryId } from '../data/catalog';
import { STORE, scrollToSection } from '../utils/format';

interface HeaderProps {
  activeNav: string;
  inquiryCount: number;
  onSelectCategory: (category: CategoryId, navKey: string) => void;
  onOpenSearch: () => void;
  onOpenInquiry: () => void;
}

const NAV_LINKS: { key: string; label: string; category?: CategoryId; section: string }[] = [
  { key: 'cameras', label: 'Cameras', category: 'mirrorless-bodies', section: 'featured-gear' },
  { key: 'lenses', label: 'Lenses', category: 'lenses', section: 'featured-gear' },
  { key: 'video-audio', label: 'Video & Audio', category: 'cinema-video', section: 'featured-gear' },
  { key: 'pre-owned', label: 'Pre-Owned', category: 'pre-owned', section: 'featured-gear' },
  { key: 'contact', label: 'Contact', section: 'contact' },
];

export function Header({
  activeNav,
  inquiryCount,
  onSelectCategory,
  onOpenSearch,
  onOpenInquiry,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (link: (typeof NAV_LINKS)[number]) => {
    setMobileMenuOpen(false);
    if (link.category) {
      onSelectCategory(link.category, link.key);
    }
    scrollToSection(link.section);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim announcement bar matching reference top orange strip */}
      <div className="bg-[#f58220] text-white">
        <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-center gap-2 px-4 text-xs font-medium tracking-[0.01em] sm:text-[13px]">
          <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">
            Same-Day Dispatch in Lagos
            <span className="mx-2 opacity-75" aria-hidden="true">|</span>
            Store Pickup Daily in {STORE.location}
          </span>
        </div>
      </div>

      {/* Main dark navigation bar matching reference */}
      <div className="border-b border-white/[0.08] bg-[#070b12]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Brand zone */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('all', 'home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b12]"
            aria-label={`${STORE.name} home`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#f58220]/70 text-[#f58220]">
              <Aperture className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className="text-[19px] font-bold tracking-[-0.02em] text-white">
              {STORE.name}
            </span>
          </a>

          {/* Center nav links */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.key;
              return (
                <button
                  key={link.key}
                  type="button"
                  onClick={() => handleLinkClick(link)}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:text-[#f58220] ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#f58220] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Right action zone */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220]"
              aria-label="Search gear"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenInquiry}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220]"
              aria-label={`Open inquiry list (${inquiryCount} items)`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
              {inquiryCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#f58220] px-1 text-[10px] font-bold leading-none text-white tabular-nums">
                  {inquiryCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectCategory('all', 'cameras');
                scrollToSection('featured-gear');
              }}
              className="hidden h-9 whitespace-nowrap shrink-0 items-center rounded-full bg-[#f58220] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#e06d0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b12] sm:inline-flex"
            >
              Shop Now
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white md:hidden"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-white/[0.08] bg-[#070b12] px-4 py-3 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.key}
                  type="button"
                  onClick={() => handleLinkClick(link)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    activeNav === link.key
                      ? 'bg-white/[0.06] text-[#f58220]'
                      : 'text-slate-200 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectCategory('all', 'cameras');
                  scrollToSection('featured-gear');
                }}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-[#f58220] px-5 text-sm font-semibold text-white hover:bg-[#e06d0e]"
              >
                Shop Now
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
