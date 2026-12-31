import { ArrowRight } from 'lucide-react';
import { Hero } from './Hero';
import { PlansSection } from './PlansPage';
import { IMAGES } from '../data/offer';
import type { RoutePath } from '../lib/seo';

interface HomePageProps {
  onNavigate: (path: RoutePath, search?: string) => void;
}

const OVERVIEW_CARDS: Array<{
  path: RoutePath;
  kicker: string;
  title: string;
  description: string;
  cta: string;
}> = [
  {
    path: '/included',
    kicker: '14 built-in systems',
    title: 'What’s included in every build',
    description:
      'Mobile-friendly website, real quote forms, CRM pipeline, missed-call text-back, instant alerts, automated follow-up, booking, reminders, AI chat, and Google review tools.',
    cta: 'View all 14 systems',
  },
  {
    path: '/launch',
    kicker: '$497 one-time setup',
    title: '48-hour launch plan',
    description:
      'Custom website with real lead forms, a blog with 34 launch posts, 30 days of social posts for approval, the Engagement Pixel, and your own App Studio app after review.',
    cta: 'See the 48-hour timeline',
  },
  {
    path: '/monthly',
    kicker: 'Plans from $297/mo',
    title: 'Monthly growth & unlimited edits',
    description:
      'Google and Facebook ads managed, 30 new blog posts, 30 social posts, 30 Google posts, profile fixes, review replies, 100 backlink outreaches, AI-answer fixes, and plain-English reporting.',
    cta: 'See monthly deliverables',
  },
  {
    path: '/demo',
    kicker: 'Try before you start',
    title: 'Live interactive previews',
    description:
      'Test the missed-call text-back sequence, approve sample social posts, switch Google review reply tones, and inspect the plain-English monthly report format.',
    cta: 'Open interactive demos',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <Hero
        onStartClick={() => onNavigate('/start')}
        onDemoClick={() => onNavigate('/demo')}
        onPlansClick={() => onNavigate('/plans')}
      />

      <section className="py-14 lg:py-20 border-b border-[#262E3B]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-bold tracking-tight text-[#F9FAFB]">
              Everything organized clearly.
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#9CA3AF]">
              Jump straight to the section you want — no endless scrolling to find the details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OVERVIEW_CARDS.map((card) => (
              <a
                key={card.path}
                href={card.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(card.path);
                }}
                className="group flex flex-col justify-between p-6 rounded-lg bg-[#141920] border border-[#262E3B] hover:border-[#3B82F6] transition-colors"
              >
                <div>
                  <p className="font-mono text-xs tabular-nums text-[#60A5FA]">
                    {card.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F9FAFB] group-hover:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {card.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#E5E7EB] group-hover:text-[#60A5FA] transition-colors">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <PlansSection onNavigate={onNavigate} showHeading />

      <section className="py-14 lg:py-20 bg-[#0B0D10]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 p-6 sm:p-8 rounded-lg bg-[#141920] border border-[#262E3B]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 max-w-2xl">
              <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 overflow-hidden rounded-lg border border-[#313B4B] bg-[#0B0D10]">
                <img
                  src={IMAGES.founderPhoto}
                  alt="AI by Storm founder portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F9FAFB]">
                  Ready to launch in 48 hours?
                </h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#9CA3AF]">
                  Request your $497 one-time build, compare Level 1, 2 &amp; 3 plans, or schedule a quick 15-minute walkthrough directly.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href="/start"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
              >
                Start for $497
              </a>
              <a
                href="/start?tab=book"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start', '?tab=book');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#F3F4F6] bg-[#0B0D10] border border-[#313B4B] hover:border-[#60A5FA] rounded-md transition-colors whitespace-nowrap"
              >
                Book Walkthrough
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
