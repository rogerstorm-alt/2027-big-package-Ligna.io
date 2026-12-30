import { useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { IMAGES } from '../data/offer';

interface HeroProps {
  onStartClick: () => void;
}

export function Hero({ onStartClick }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-[#262E3B]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#9CA3AF] mb-4">
              One complete package · Everything built in · No contract
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#F9FAFB] max-w-xl">
              Become the Undisputed First Choice in Your Local Market. Live in 48 hours!
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#CBD5E1] max-w-xl">
              Every build ships with all 14 core lead-capture and review systems, a custom website with real forms, 34 launch blog posts, 30 days of social posts for approval, the Engagement Pixel, and your own App Studio app after you review the site.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartClick}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start Your 48-Hour Build</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#preview"
                className="text-sm font-medium text-[#E5E7EB] underline underline-offset-4 hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
              >
                Try the live demos
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] overflow-hidden rounded-lg bg-[#141920] border border-[#262E3B]">
              {!imgFailed ? (
                <img
                  src={IMAGES.heroWorkspace}
                  alt="Modern desk with a laptop showing a clean local business website"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover brightness-95"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141920] to-[#1B212B] p-8 text-center">
                  <Globe className="w-10 h-10 text-[#60A5FA] mb-3" />
                  <p className="font-display text-lg font-semibold text-[#F3F4F6]">
                    Custom Local Business Build
                  </p>
                  <p className="text-sm text-[#9CA3AF] mt-1">
                    Website · 14 Core Systems · Ready in 48 Hours
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#262E3B] grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#F9FAFB]">
              $497
            </p>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              One-time setup, everything included
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#F9FAFB]">
              $497/mo
            </p>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              Month-to-month, no contract
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#F9FAFB]">
              48 hrs
            </p>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              Custom build live for your review
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#F9FAFB]">
              34 + 30
            </p>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              Launch blog posts &amp; social posts ready
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
