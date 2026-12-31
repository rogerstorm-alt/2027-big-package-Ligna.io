import { IMAGES } from '../data/offer';
import type { RoutePath } from '../lib/seo';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

const FOOTER_LINKS: Array<{ path: RoutePath; label: string }> = [
  { path: '/', label: 'Home' },
  { path: '/included', label: 'Included' },
  { path: '/launch', label: '48-Hour Launch' },
  { path: '/monthly', label: 'Monthly' },
  { path: '/plans', label: 'View Plans' },
  { path: '/demo', label: 'Live Demo' },
  { path: '/start', label: 'Book Call' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#262E3B] bg-[#0F1318] pt-10 pb-24 sm:pb-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col items-start gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            aria-label="AI by Storm home"
          >
            <img
              src={IMAGES.logo}
              alt="AI by Storm"
              referrerPolicy="no-referrer"
              className="h-11 w-auto object-contain mix-blend-screen"
            />
          </a>
          <p className="text-xs text-[#8B95A5]">
            $497 one-time setup · Live in 48 hours
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[#9CA3AF]">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.path);
              }}
              className={`transition-colors py-1 ${
                link.path === '/plans'
                  ? 'text-[#60A5FA] hover:text-[#93C5FD] font-semibold'
                  : 'hover:text-[#F3F4F6]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-[#8B95A5]">
          &copy; {new Date().getFullYear()} AI by Storm ·{' '}
          <a
            href="https://aibystormgroup.com"
            className="text-[#CBD5E1] hover:text-[#60A5FA] transition-colors underline underline-offset-4"
          >
            aibystormgroup.com
          </a>
        </p>
      </div>
    </footer>
  );
}
