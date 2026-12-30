import { useState } from 'react';
import { Check, MapPin, Monitor } from 'lucide-react';
import { IMAGES, LAUNCH_TIMELINE, MONTHLY_DELIVERABLES } from '../data/offer';

interface LaunchAndMonthlyProps {
  onStartClick: () => void;
}

const SETUP_CHECKLIST = [
  'Custom website with real lead forms',
  'Blog with 34 posts published at launch',
  '30 days of social posts ready for your approval',
  'Engagement Pixel installed and tracking',
  'Your own App Studio app after you review the site',
  'Live in 48 hours from onboarding',
];

export function LaunchAndMonthly({ onStartClick }: LaunchAndMonthlyProps) {
  const [reviewImgFailed, setReviewImgFailed] = useState(false);
  const [storefrontImgFailed, setStorefrontImgFailed] = useState(false);

  return (
    <>
      <section id="launch" className="py-16 lg:py-24 bg-[#0F1318] border-b border-[#262E3B]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#9CA3AF] mb-3">
                  One-time setup · $497
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#F9FAFB]">
                  Live in 48 hours. Ready for your review.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
                  One flat setup fee builds the entire foundation. You review the live website, approve your social posts, and receive your own App Studio app right after review.
                </p>

                <ul className="mt-8 space-y-3 border-t border-[#262E3B] pt-6">
                  {SETUP_CHECKLIST.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm text-[#E5E7EB]">
                      <Check className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#262E3B]">
                <button
                  type="button"
                  onClick={onStartClick}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
                >
                  Reserve Your 48-Hour Slot — $497
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="w-full aspect-[4/3] max-h-[340px] overflow-hidden rounded-lg bg-[#141920] border border-[#262E3B]">
                {!reviewImgFailed ? (
                  <img
                    src={IMAGES.launchReview}
                    alt="Business owner and designer reviewing a custom website layout on a studio monitor"
                    referrerPolicy="no-referrer"
                    onError={() => setReviewImgFailed(true)}
                    className="w-full h-full object-cover brightness-95"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141920] to-[#1B212B] p-6 text-center">
                    <Monitor className="w-9 h-9 text-[#60A5FA] mb-2" />
                    <p className="font-display text-base font-semibold text-[#F3F4F6]">
                      48-Hour Site Review &amp; Handoff
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#262E3B] pt-6">
                {LAUNCH_TIMELINE.map((step) => (
                  <div key={step.hour}>
                    <p className="font-mono text-xs font-medium tabular-nums text-[#60A5FA]">
                      {step.hour}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#F3F4F6]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="monthly" className="py-16 lg:py-24 border-b border-[#262E3B]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#9CA3AF] mb-3">
                Ongoing monthly · $497 / month · No contract
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#F9FAFB]">
                Every month, we run the marketing and updates for you.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#9CA3AF] max-w-2xl">
                Keep growing without hiring an agency team or signing a 12-month retainer. Everything below happens every single month for one flat rate, and you can cancel anytime.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="w-full aspect-[4/3] max-h-[260px] overflow-hidden rounded-lg bg-[#141920] border border-[#262E3B]">
                {!storefrontImgFailed ? (
                  <img
                    src={IMAGES.storefront}
                    alt="Sunlit storefront of a local service business aligned with its Google Business Profile"
                    referrerPolicy="no-referrer"
                    onError={() => setStorefrontImgFailed(true)}
                    className="w-full h-full object-cover brightness-95"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141920] to-[#1B212B] p-6 text-center">
                    <MapPin className="w-9 h-9 text-[#60A5FA] mb-2" />
                    <p className="font-display text-base font-semibold text-[#F3F4F6]">
                      Google Business Profile Alignment
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-[#141920] border border-[#262E3B] rounded-lg overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 px-6 py-3 bg-[#1B212B] border-b border-[#262E3B] text-xs font-medium text-[#9CA3AF]">
              <div className="col-span-2">Cadence</div>
              <div className="col-span-4">Deliverable</div>
              <div className="col-span-6">What we handle</div>
            </div>

            <div className="divide-y divide-[#262E3B]">
              {MONTHLY_DELIVERABLES.map((row) => (
                <div
                  key={row.item}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-6 py-4 items-baseline"
                >
                  <div className="sm:col-span-2 font-mono text-xs font-medium tabular-nums text-[#60A5FA]">
                    {row.volume}
                  </div>
                  <div className="sm:col-span-4 font-display text-sm font-semibold text-[#F3F4F6]">
                    {row.item}
                  </div>
                  <div className="sm:col-span-6 text-sm leading-relaxed text-[#9CA3AF]">
                    {row.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-6 bg-[#1B212B] border-t border-[#262E3B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-base font-semibold text-[#F9FAFB]">
                  <span className="font-mono tabular-nums">$497</span> setup once ·{' '}
                  <span className="font-mono tabular-nums">$497</span>/month after launch
                </p>
                <p className="text-sm text-[#9CA3AF] mt-0.5">
                  No long-term contract. Ad spend is billed directly to you by Google and Facebook.
                </p>
              </div>
              <button
                type="button"
                onClick={onStartClick}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Get Started Today
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
