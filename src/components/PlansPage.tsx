import { ArrowRight, Check } from 'lucide-react';
import type { RoutePath } from '../lib/seo';

interface PlansSectionProps {
  onNavigate: (path: RoutePath, search?: string) => void;
  showHeading?: boolean;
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
    price: '$297',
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
      'Native Field Services (dispatch, territories, mobile checklists & invoicing)',
    ],
    cta: 'Lock In Level 2',
    featured: true,
    banner: 'MOST POPULAR — FASTEST ROI',
  },
  {
    id: 'level-3',
    level: 'Level 3',
    name: 'All-In-One Omnipresence',
    price: '$997',
    setup: '+ $497 one-time setup',
    summary: 'Dominate local visibility 365 days a year without hiring office staff.',
    leadIn: 'Everything in Levels 1 & 2, PLUS:',
    features: [
      'Daily Automated Social Media Posting (Facebook, LinkedIn, X & Google Business Profile)',
      'Ad-Ready Post Framework (Client pays ad spend directly at cost—zero agency markup)',
      'Multi-crew routing, custom project/build pipelines & priority migration',
    ],
    cta: 'Get Started with Level 3',
  },
];

const FIELD_SOFTWARE_POINTS = [
  'Keep dispatching and invoicing inside Jobber, Housecall Pro, or ServiceTitan.',
  'Plug in your existing customer list via a quick CSV export or automation.',
  'Capture missed calls, web chat, and quote requests automatically in one place.',
];

export function PlansSection({ onNavigate, showHeading = false }: PlansSectionProps) {
  return (
    <section
      id="pricing"
      className="py-12 lg:py-16 bg-[#0F1318] border-b border-[#262E3B]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        {showHeading && (
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs tabular-nums text-[#60A5FA]">
              $497 one-time setup · Live in 48 hours
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-bold tracking-tight text-[#F9FAFB]">
              Pick the level that fits your shop
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#9CA3AF]">
              Every plan begins with the same flat $497 one-time setup so your custom website and automated lead systems go live fast.
            </p>
          </div>
        )}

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
                  <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#F9FAFB]">
                    {plan.name}
                  </h3>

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

        <p className="mt-6 text-center text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
          All plans include a 90-day initial term. Raw carrier SMS/email usage is billed directly at cost with zero agency markup.
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-[#141920] border border-[#262E3B] border-l-4 border-l-[#EA580C]">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#FB923C]">
                Real-World Proof · Johnson &amp; Sons Plumbing
              </p>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-snug text-[#F9FAFB]">
                Why Level 2 pays for itself from your existing customer list
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                For a local service shop like Johnson &amp; Sons Plumbing, the fastest revenue isn&apos;t cold strangers — it&apos;s homeowners who already trust your work. Level 2 imports your past customer list, sends weekly automated nurture emails, runs quarterly seasonal promos and referral campaigns, and catches missed calls with 10-second text-back.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#E5E7EB] font-medium">
                At <span className="font-mono tabular-nums text-[#F9FAFB]">$797/month</span>, just one or two reactivated service calls a month covers the entire plan without adding office staff.
              </p>
            </div>

            <div className="mt-6">
              <a
                href="/start?plan=level-2"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start', '?plan=level-2');
                }}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB923C] hover:text-[#FDBA74] transition-colors"
              >
                <span>Lock In Level 2 ($797/mo)</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-[#141920] border border-[#262E3B] border-l-4 border-l-[#2563EB]">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                No Rip-and-Replace Required
              </p>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-snug text-[#F9FAFB]">
                Using Jobber or Housecall Pro?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                We don&apos;t force you to replace field-service software your techs already know. AI by Storm plugs into your existing customer list via CSV export or automation to run follow-ups, reviews, and lead capture alongside your current setup.
              </p>
              <ul className="mt-4 space-y-2.5">
                {FIELD_SOFTWARE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-snug text-[#E5E7EB]">
                    <span
                      className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#15803D] text-white shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <a
                href="/start?tab=book"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start', '?tab=book');
                }}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
              >
                <span>See how it connects to your shop</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PlansPage({ onNavigate }: { onNavigate: (path: RoutePath, search?: string) => void }) {
  return <PlansSection onNavigate={onNavigate} />;
}
