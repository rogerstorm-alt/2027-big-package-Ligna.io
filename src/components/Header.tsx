import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES } from '../data/offer';

interface HeaderProps {
  onStartClick: () => void;
}

const NAV_LINKS = [
  { href: '#included', label: 'Included' },
  { href: '#launch', label: '48-Hour Launch' },
  { href: '#monthly', label: 'Monthly' },
  { href: '#preview', label: 'Live Demo' },
  { href: '#get-started', label: 'Book Call' },
];

export function Header({ onStartClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0B0D10]/95 backdrop-blur-sm border-b border-[#262E3B]">
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
        <a
          href="#top"
          aria-label="AI by Storm home"
          className="flex items-center shrink-0 focus-visible:outline-offset-4"
        >
          <img
            src={IMAGES.logo}
            alt="AI by Storm"
            referrerPolicy="no-referrer"
            className="h-12 w-auto object-contain mix-blend-screen select-none"
          />
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9CA3AF]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F3F4F6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Start for $497
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#F3F4F6] hover:bg-[#1B212B] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#262E3B] bg-[#0F1318] px-6 py-4">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#CBD5E1]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 hover:text-white border-b border-[#1E2631] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartClick();
              }}
              className="mt-2 w-full py-2.5 px-4 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors"
            >
              Start for $497
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
