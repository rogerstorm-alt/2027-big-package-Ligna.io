import { useEffect, useState } from 'react';
import { Check, PhoneMissed, RotateCcw, Smartphone } from 'lucide-react';
import { IMAGES, SAMPLE_REVIEWS, SAMPLE_SOCIAL_POSTS } from '../data/offer';

type PreviewTab = 'missed-call' | 'social' | 'reviews' | 'report';
type ReviewTone = 'Warm' | 'Direct' | 'Local Owner';
type PostDecision = 'pending' | 'approved' | 'changes';

const PREVIEW_TABS: { id: PreviewTab; label: string }[] = [
  { id: 'missed-call', label: 'Missed-Call Text-Back' },
  { id: 'social', label: 'Social Approval' },
  { id: 'reviews', label: 'Review Replies' },
  { id: 'report', label: 'Plain-English Report' },
];

const SMS_STEPS = [
  {
    time: '0:00',
    actor: 'Incoming Call',
    title: 'Missed call from (555) 214-8890',
    body: 'You are on a job and cannot pick up. The call drops to voicemail.',
  },
  {
    time: '0:04',
    actor: 'Instant Owner Alert',
    title: 'Push & SMS alert dispatched',
    body: 'New missed call logged in your CRM under New Lead with caller number and timestamp.',
  },
  {
    time: '0:12',
    actor: 'Automated Text-Back',
    title: 'Message sent to caller',
    body: '"Sorry we missed your call — we are with a customer right now. How can we help? Reply here or pick a quick time on our calendar."',
  },
  {
    time: '0:47',
    actor: 'Caller Replies',
    title: 'Lead captured & booked',
    body: '"Looking for an estimate this Thursday morning." Appointment link sent and confirmation reminder queued.',
  },
];

export function InteractivePreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('missed-call');
  const [mobileImgFailed, setMobileImgFailed] = useState(false);

  // Missed-call simulation state
  const [simStep, setSimStep] = useState<number>(0);
  const [simRunning, setSimRunning] = useState(false);

  // Social post approval state
  const [decisions, setDecisions] = useState<Record<string, PostDecision>>({
    'post-1': 'pending',
    'post-2': 'pending',
    'post-3': 'pending',
  });

  // Review response tone state
  const [tone, setTone] = useState<ReviewTone>('Warm');
  const [selectedReviewIdx, setSelectedReviewIdx] = useState(0);

  useEffect(() => {
    if (!simRunning) return;
    if (simStep >= SMS_STEPS.length) {
      setSimRunning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setSimStep((prev) => prev + 1);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [simRunning, simStep]);

  const startSimulation = () => {
    setSimStep(1);
    setSimRunning(true);
  };

  const resetSimulation = () => {
    setSimRunning(false);
    setSimStep(0);
  };

  const approvedCount = Object.values(decisions).filter((d) => d === 'approved').length;
  const activeReview = SAMPLE_REVIEWS[selectedReviewIdx];

  return (
    <section id="preview" className="py-16 lg:py-24 bg-[#0F1318] border-b border-[#262E3B]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9CA3AF] mb-2">
              Interactive example previews
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#F9FAFB]">
              See how the finished system actually works.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Interactive deliverable previews"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#141920] border border-[#262E3B] rounded-md self-start lg:self-auto"
          >
            {PREVIEW_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border border-[#262E3B] rounded-lg bg-[#0B0D10] p-6 lg:p-8">
          {activeTab === 'missed-call' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F9FAFB]">
                    Missed-call text-back &amp; instant owner alerts
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    Run the step-by-step walkthrough to see what happens inside your CRM and on the caller&apos;s phone whenever a call goes unanswered.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={startSimulation}
                      disabled={simRunning}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
                    >
                      <PhoneMissed className="w-4 h-4" />
                      <span>{simRunning ? 'Running sequence...' : 'Simulate missed call'}</span>
                    </button>
                    {simStep > 0 && (
                      <button
                        type="button"
                        onClick={resetSimulation}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="w-full aspect-[4/3] max-h-[240px] overflow-hidden rounded-md bg-[#141920] border border-[#262E3B]">
                  {!mobileImgFailed ? (
                    <img
                      src={IMAGES.mobileBooking}
                      alt="Smartphone resting on a stone desk representing automated text-back and booking reminders"
                      referrerPolicy="no-referrer"
                      onError={() => setMobileImgFailed(true)}
                      className="w-full h-full object-cover brightness-90"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <Smartphone className="w-8 h-8 text-[#60A5FA] mb-2" />
                      <p className="text-sm font-medium text-[#F3F4F6]">
                        Automated SMS Follow-Up
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="bg-[#141920] border border-[#262E3B] rounded-md divide-y divide-[#262E3B]">
                  {SMS_STEPS.map((step, index) => {
                    const reached = simStep > index;
                    const showingIdle = simStep === 0 && index === 0;
                    return (
                      <div
                        key={step.time}
                        className={`p-5 transition-opacity duration-200 ${
                          reached || showingIdle ? 'opacity-100' : 'opacity-40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 text-xs mb-1">
                          <span className="font-medium text-[#9CA3AF]">
                            {step.actor}
                          </span>
                          <span className="font-mono tabular-nums text-[#60A5FA]">
                            +{step.time}s
                          </span>
                        </div>
                        <p className="font-display text-sm font-semibold text-[#F3F4F6]">
                          {step.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                          {step.body}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F9FAFB]">
                    30 days of social posts, ready for approval
                  </h3>
                  <p className="mt-1 text-sm text-[#9CA3AF]">
                    Nothing goes live without your say-so. Test approving or requesting changes on three sample posts from a 30-day launch batch.
                  </p>
                </div>
                <p className="font-mono text-sm tabular-nums text-[#F3F4F6] whitespace-nowrap shrink-0">
                  {approvedCount} / {SAMPLE_SOCIAL_POSTS.length} approved
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SAMPLE_SOCIAL_POSTS.map((post) => {
                  const decision = decisions[post.id];
                  return (
                    <div
                      key={post.id}
                      className="bg-[#141920] border border-[#262E3B] rounded-md p-5 flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-xs text-[#8B95A5]">{post.day}</p>
                        <h4 className="mt-1 font-display text-base font-semibold text-[#F3F4F6]">
                          {post.topic}
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                          {post.copy}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#262E3B] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setDecisions((prev) => ({ ...prev, [post.id]: 'approved' }))
                            }
                            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                              decision === 'approved'
                                ? 'bg-[#2563EB] text-white'
                                : 'bg-[#1F2937] text-[#F3F4F6] hover:bg-[#374151]'
                            }`}
                          >
                            {decision === 'approved' ? 'Approved' : 'Approve'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDecisions((prev) => ({ ...prev, [post.id]: 'changes' }))
                            }
                            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                              decision === 'changes'
                                ? 'bg-[#E5E7EB] text-[#0B0D10]'
                                : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                            }`}
                          >
                            {decision === 'changes' ? 'Edit noted' : 'Request edit'}
                          </button>
                        </div>
                        {decision === 'approved' && (
                          <Check className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-semibold text-[#F9FAFB]">
                  Personalized reply to every new review
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  Select a sample Google review and switch voice styles to see how we write natural, specific replies instead of generic copy-paste thank-yous.
                </p>

                <div className="mt-6 space-y-3">
                  {SAMPLE_REVIEWS.map((review, idx) => {
                    const selected = selectedReviewIdx === idx;
                    return (
                      <button
                        key={review.id}
                        type="button"
                        onClick={() => setSelectedReviewIdx(idx)}
                        className={`w-full text-left p-4 rounded-md border transition-colors ${
                          selected
                            ? 'bg-[#141920] border-[#3B82F6]'
                            : 'bg-[#141920] border-[#262E3B] hover:border-[#4B5563]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs text-[#8B95A5]">
                          <span>{review.reviewer} · {review.service}</span>
                          <span className="font-mono tabular-nums text-[#F3F4F6]">{review.rating}</span>
                        </div>
                        <p className="mt-2 text-sm text-[#CBD5E1] line-clamp-2">
                          &ldquo;{review.text}&rdquo;
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#141920] border border-[#262E3B] rounded-md p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#262E3B]">
                  <p className="text-xs font-medium text-[#9CA3AF]">
                    Customer review · {activeReview.reviewer} · {activeReview.rating}
                  </p>
                  <div className="inline-flex items-center gap-1 p-1 bg-[#1B212B] rounded-sm">
                    {(['Warm', 'Direct', 'Local Owner'] as ReviewTone[]).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setTone(option)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                          tone === option
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                  &ldquo;{activeReview.text}&rdquo;
                </p>

                <div className="mt-6 pt-5 border-t border-[#262E3B]">
                  <p className="text-xs font-medium text-[#60A5FA] mb-2">
                    Drafted response ({tone} tone)
                  </p>
                  <p className="text-sm leading-relaxed text-[#F3F4F6]">
                    {activeReview.responses[tone]}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'report' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[#262E3B]">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F9FAFB]">
                    Plain-English monthly report format
                  </h3>
                  <p className="mt-1 text-sm text-[#9CA3AF]">
                    Example template showing how we summarize your month without dashboards full of acronyms.
                  </p>
                </div>
                <span className="text-xs text-[#8B95A5]">Sample layout</span>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#141920] border border-[#262E3B] rounded-md p-5">
                  <p className="text-xs font-medium text-[#60A5FA]">1. Work completed this month</p>
                  <ul className="mt-3 space-y-2 text-sm text-[#E5E7EB]">
                    <li>30 new blog posts published</li>
                    <li>30 social posts approved &amp; posted</li>
                    <li>30 Google Business Profile posts live</li>
                    <li>100 backlink outreaches sent</li>
                    <li>Site updates applied for AI answers</li>
                  </ul>
                </div>

                <div className="bg-[#141920] border border-[#262E3B] rounded-md p-5">
                  <p className="text-xs font-medium text-[#60A5FA]">2. Where leads came from</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    Clear breakdown of total calls, missed-call text-backs recovered, quote forms submitted, AI chat captures, and booked calendar appointments — separate from Google and Facebook ad spend.
                  </p>
                </div>

                <div className="bg-[#141920] border border-[#262E3B] rounded-md p-5">
                  <p className="text-xs font-medium text-[#60A5FA]">3. Next month&apos;s plan</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    Plain summary of which ad topics produced real phone calls, which Google reviews came in, profile photos added, and any website changes you requested for next month.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
