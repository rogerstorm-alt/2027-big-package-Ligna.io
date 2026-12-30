import { IMAGES } from '../data/offer';

export function Footer() {
  return (
    <footer className="border-t border-[#262E3B] bg-[#0F1318] py-10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col items-start gap-2">
          <img
            src={IMAGES.logo}
            alt="AI by Storm"
            referrerPolicy="no-referrer"
            className="h-12 w-auto object-contain mix-blend-screen"
          />
          <p className="text-xs text-[#8B95A5]">
            $497 one-time setup · $497/month · No contract · Live in 48 hours
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#9CA3AF]">
          <a href="#included" className="hover:text-[#F3F4F6] transition-colors">
            Included
          </a>
          <a href="#launch" className="hover:text-[#F3F4F6] transition-colors">
            48-Hour Launch
          </a>
          <a href="#monthly" className="hover:text-[#F3F4F6] transition-colors">
            Monthly
          </a>
          <a href="#preview" className="hover:text-[#F3F4F6] transition-colors">
            Live Demo
          </a>
          <a href="#get-started" className="hover:text-[#F3F4F6] transition-colors">
            Book Call
          </a>
        </nav>

        <p className="text-xs text-[#8B95A5]">
          &copy; {new Date().getFullYear()} AI by Storm
        </p>
      </div>
    </footer>
  );
}
