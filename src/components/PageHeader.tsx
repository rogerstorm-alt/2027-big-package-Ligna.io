import type { RoutePath } from '../lib/seo';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  currentLabel: string;
  onNavigate: (path: RoutePath) => void;
}

export function PageHeader({ title, subtitle, currentLabel, onNavigate }: PageHeaderProps) {
  return (
    <div className="pt-10 pb-8 lg:pt-14 lg:pb-10 bg-[#0B0D10] border-b border-[#262E3B]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-[#8B95A5] mb-3 flex items-center gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#F3F4F6] transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#CBD5E1]">{currentLabel}</span>
        </nav>
        <h1 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight leading-tight text-[#F9FAFB] max-w-3xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#9CA3AF] max-w-2xl">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
