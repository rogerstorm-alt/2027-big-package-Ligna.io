import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES } from '../data/offer';
import type { RoutePath } from '../lib/seo';

interface HeaderProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, search?: string) => void;
}

const NAV_LINKS: Array<{ path: RoutePath; label: string }> = [
  { path: '/included', label: 'Included' },
  { path: '/launch', label: '48-Hour Launch' },
  { path: '/monthly', label: 'Monthly' },
  { path: '/plans', label: 'Plans' },
  { path: '/demo', label: 'Live Demo' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0D10]/95 backdrop-blur-sm border-b border-[#262E3B]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 h-[68px] sm:h-[72px] flex items-center justify-between gap-6 sm:gap-8">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          aria-label="AI by Storm home"
          className="flex items-center shrink-0 focus-visible:outline-offset-4"
        >
          <img
            src={IMAGES.logo}
            alt="AI by Storm"
            referrerPolicy="no-referrer"
            className="h-10 sm:h-12 w-auto object-contain mix-blend-screen select-none"
          />
        </a>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const active = currentPath === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLink(e, link.path)}
                className={`transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${
                  active
                    ? 'text-[#60A5FA] underline decoration-[#60A5FA]'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/start"
            onClick={(e) => handleLink(e, '/start')}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Start for $497
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F3F4F6] hover:bg-[#1B212B] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#262E3B] bg-[#0F1318] px-5 py-3">
          <nav aria-label="Mobile navigation" className="flex flex-col text-sm font-medium">
            <a
              href="/"
              aria-current={currentPath === '/' ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/')}
              className={`min-h-[44px] flex items-center border-b border-[#1E2631] ${
                currentPath === '/' ? 'text-[#60A5FA]' : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              Home
            </a>
            {NAV_LINKS.map((link) => {
              const active = currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLink(e, link.path)}
                  className={`min-h-[44px] flex items-center border-b border-[#1E2631] ${
                    active ? 'text-[#60A5FA]' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/start"
              onClick={(e) => handleLink(e, '/start')}
              className="mt-3 w-full min-h-[44px] flex items-center justify-center px-4 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors"
            >
              Start for $497
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
