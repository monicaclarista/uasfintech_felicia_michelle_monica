import { useState } from 'react';
import { NAV_ITEMS, ViewId } from '../data/caseStudyData';

interface HeaderProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
}

export function Header({ activeView, onSelectView }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeIndex = NAV_ITEMS.findIndex((item) => item.id === activeView);
  const progressRatio = ((activeIndex + 1) / NAV_ITEMS.length) * 100;

  const handleNavClick = (view: ViewId) => {
    onSelectView(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        {/* Brand Wordmark */}
        <a
          href="#judul"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('judul');
          }}
          className="flex items-center gap-gutter-sm text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-5 h-5 text-light-primary shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            <path d="M8 7h8M8 11h5" />
          </svg>
          <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
            Studi Kasus Starling Bank
          </span>
        </a>

        {/* Desktop 5-Menu Navbar */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg border-b-2 py-gutter-xs whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-t ${
                  isActive
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu-panel"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
        >
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Subtle Chapter Reading Progress Line */}
      <div
        aria-hidden="true"
        className="w-full h-[2px] bg-light-surface-container-highest overflow-hidden"
      >
        <div
          className="h-full bg-light-primary transition-all duration-300 ease-out"
          style={{ width: `${progressRatio}%` }}
        />
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          id="mobile-menu-panel"
          aria-label="Navigasi Seluler"
          className="md:hidden bg-light-surface-container-low border-t border-light-outline-variant px-gutter-md py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-lg rounded px-gutter-md py-gutter-sm transition-colors duration-state-change ease-state-change ${
                    isActive
                      ? 'text-light-primary bg-light-surface border border-light-outline-variant'
                      : 'text-light-on-surface hover:bg-light-surface'
                  }`}
                >
                  {item.mobileLabel}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
