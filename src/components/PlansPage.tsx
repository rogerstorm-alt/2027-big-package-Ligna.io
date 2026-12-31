import { Check } from 'lucide-react';
import type { RoutePath } from '../lib/seo';

interface PlansPageProps {
  onNavigate: (path: RoutePath, search?: string) => void;
}

interface TierPlan {
  id: string;
  level: string;
  name: string;
  price: string;
  setup: string;
  summary: string;
  leadIn?: string;
  features: string[];
  cta: string;
  featured?: boolean;
  banner?: string;
}

const PLANS: TierPlan[] = [
  {
    id: 'level-1',
    level: 'Level 1',
    name: 'Lead Capture & Reputation Engine',
    price: '$447',
    setup: '+ $497 one-time setup',
    summary: 'Best for stopping missed-call leaks & building 5-star Google reviews.',
    features: [
      'High-Converting Website & Hosting',
      '10-Second Missed-Call Text-Back',
      '24/7 Web Chat & Auto-Booking Calendar',
      'Automated Google Review Requests',
      'Full CRM Mobile App & Lead Pipeline',
    ],
    cta: 'Get Started with Level 1',
  },
  {
    id: 'level-2',
    level: 'Level 2',
    name: 'Revenue & Reactivation System',
    price: '$797',
    setup: '+ $497 one-time setup',
    summary: 'Fastest ROI: Monetize your existing customer list immediately.',
    leadIn: 'Everything in Level 1, PLUS:',
    features: [
      'Weekly Automated Past-Customer Nurture Emails',
      'Quarterly Seasonal Promo & Referral Campaigns',
      'Done-For-You Database Import & Setup',
    ],
    cta: 'Lock In Level 2',
    featured: true,
    banner: 'MOST POPULAR — FASTEST ROI',
  },
  {
    id: 'level-3',
    level: 'Level 3',
    name: 'All-In-One Omnipresence',
    price: '$1,097',
    setup: '+ $497 one-time setup',
    summary: 'Dominate local visibility 365 days a year without hiring office staff.',
    leadIn: 'Everything in Levels 1 & 2, PLUS:',
    features: [
      'Daily Automated Social Media Posting (Facebook, LinkedIn, X & Google Business Profile)',
      'Ad-Ready Post Framework (Client pays ad spend directly at cost—zero agency markup)',
    ],
    cta: 'Get Started with Level 3',
  },
];

export function PlansPage({ onNavigate }: PlansPageProps) {
  return (
    <section className="py-12 lg:py-16 bg-[#0F1318]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-xl overflow-hidden transition-colors ${
                plan.featured
                  ? 'bg-[#181512] border-2 border-[#EA580C]'
                  : 'bg-[#141920] border border-[#262E3B]'
              }`}
            >
              <div>
                {plan.featured && plan.banner && (
                  <div className="bg-[#EA580C] text-white text-center text-xs font-semibold tracking-wide py-2 px-4">
                    {plan.banner}
                  </div>
                )}

                <div className={`p-6 sm:p-7 ${plan.featured ? 'pt-6' : 'pt-7 lg:pt-9'}`}>
                  <p className="text-xs font-medium text-[#9CA3AF]">
                    {plan.level}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#F9FAFB]">
                    {plan.name}
                  </h2>

                  <div className="mt-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-4xl sm:text-[2.6rem] font-bold tracking-tight tabular-nums text-[#F9FAFB]">
                        {plan.price}
                      </span>
                      <span className="text-sm font-medium text-[#9CA3AF]">
                        / month
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#9CA3AF]">
                      {plan.setup}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    {plan.summary}
                  </p>

                  <div className="my-6 border-t border-[#262E3B]" />

                  {plan.leadIn && (
                    <p className="mb-3.5 text-sm font-semibold text-[#F9FAFB]">
                      {plan.leadIn}
                    </p>
                  )}

                  <ul className="space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-snug text-[#E5E7EB]">
                        <span
                          className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#15803D] text-white shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 sm:p-7 pt-2">
                <a
                  href={`/start?plan=${plan.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/start', `?plan=${plan.id}`);
                  }}
                  className={`w-full inline-flex items-center justify-center min-h-[46px] px-5 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                    plan.featured
                      ? 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
                      : 'bg-transparent border border-[#CBD5E1]/40 hover:border-[#60A5FA] hover:bg-[#1B212B] text-[#F9FAFB]'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
