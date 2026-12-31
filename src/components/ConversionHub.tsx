import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Trash2 } from 'lucide-react';
import { IMAGES } from '../data/offer';
import type { CrmRecord, PipelineStage } from '../types';

interface ConversionHubProps {
  refreshSignal: number;
  onRecordCreated: () => void;
  initialTab?: 'quote' | 'book';
  selectedPlan?: string;
}

const PLAN_LABELS: Record<string, string> = {
  'level-1': 'Level 1 — Lead Capture & Reputation Engine ($297/mo)',
  'level-2': 'Level 2 — Revenue & Reactivation System ($797/mo)',
  'level-3': 'Level 3 — All-In-One Omnipresence ($997/mo)',
};

type HubTab = 'quote' | 'book';

const STAGES: PipelineStage[] = ['New Lead', 'Quote Sent', 'Call Booked', 'Build Started'];

const TIME_SLOTS = [
  '9:30 AM',
  '11:00 AM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getUpcomingDates(): string[] {
  const dates: string[] = [];
  const start = new Date();
  let offset = 1;
  while (dates.length < 5) {
    const d = new Date(start);
    d.setDate(start.getDate() + offset);
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      dates.push(
        d.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        })
      );
    }
    offset += 1;
  }
  return dates;
}

export function ConversionHub({
  refreshSignal,
  onRecordCreated,
  initialTab = 'quote',
  selectedPlan = '',
}: ConversionHubProps) {
  const [tab, setTab] = useState<HubTab>(initialTab);
  const [upcomingDates] = useState<string[]>(() => getUpcomingDates());

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // Quote form state
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState('Home Services');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState(() =>
    selectedPlan && PLAN_LABELS[selectedPlan] ? `Interested in: ${PLAN_LABELS[selectedPlan]}` : ''
  );
  const [appointmentDate, setAppointmentDate] = useState(upcomingDates[0] || '');

  useEffect(() => {
    if (selectedPlan && PLAN_LABELS[selectedPlan]) {
      setMessage(`Interested in: ${PLAN_LABELS[selectedPlan]}`);
    }
  }, [selectedPlan]);
  const [appointmentTime, setAppointmentTime] = useState(TIME_SLOTS[1]);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  // CRM preview panel state
  const [showCrm, setShowCrm] = useState(false);
  const [records, setRecords] = useState<CrmRecord[]>([]);
  const [crmLoading, setCrmLoading] = useState(false);
  const [crmError, setCrmError] = useState('');

  const loadCrm = async () => {
    setCrmLoading(true);
    setCrmError('');
    try {
      const res = await fetch('/api/crm');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not load CRM records.');
      setRecords(Array.isArray(data.records) ? data.records : []);
    } catch (err) {
      setCrmError(err instanceof Error ? err.message : 'Unable to load pipeline right now.');
    } finally {
      setCrmLoading(false);
    }
  };

  useEffect(() => {
    void loadCrm();
  }, [refreshSignal]);

  const validate = (): string | null => {
    if (!name.trim() || !businessName.trim()) {
      return 'Please enter your name and business name.';
    }
    if (!EMAIL_RE.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 7) {
      return 'Please enter a valid phone number.';
    }
    if (tab === 'book' && (!appointmentDate || !appointmentTime)) {
      return 'Please choose a date and time slot.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setConfirmation('');

    const validationError = validate();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = tab === 'book' ? '/api/bookings' : '/api/leads';
      const payload =
        tab === 'book'
          ? { name, businessName, email, phone, industry, appointmentDate, appointmentTime, message }
          : { name, businessName, email, phone, industry, website, message, source: 'Quote Form', type: 'quote' };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed. Please try again.');
      }

      setConfirmation(data.confirmation || 'Your request is saved and follow-up has been queued.');
      setName('');
      setBusinessName('');
      setEmail('');
      setPhone('');
      setWebsite('');
      setMessage('');
      setShowCrm(true);
      onRecordCreated();
      await loadCrm();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStageChange = async (id: string, stage: PipelineStage) => {
    try {
      const res = await fetch(`/api/crm/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage }),
      });
      if (!res.ok) return;
      setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, stage } : r)));
    } catch {
      // Ignore transient stage update failures
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/crm/${id}`, { method: 'DELETE' });
      if (!res.ok) return;
      setRecords((prev) => prev.filter((r) => r.id !== id));
    } catch {
      // Ignore transient delete failures
    }
  };

  return (
    <section className="py-12 lg:py-16 bg-[#0F1318]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#CBD5E1]">
              Everything on this site — quote requests, appointment booking, email delivery to rogerstorm@aibystorm.com, and the CRM pipeline below — runs on the exact same system we build for your business.
            </p>

            <div className="mt-8 pt-6 border-t border-[#262E3B] space-y-3 text-sm text-[#CBD5E1]">
              <p className="flex justify-between">
                <span>One-time setup (live in 48 hours)</span>
                <span className="font-mono font-medium tabular-nums text-[#F9FAFB]">$497</span>
              </p>
              {selectedPlan && PLAN_LABELS[selectedPlan] ? (
                <p className="flex justify-between gap-4">
                  <span>Selected plan</span>
                  <span className="font-medium text-right text-[#60A5FA]">{PLAN_LABELS[selectedPlan]}</span>
                </p>
              ) : (
                <p className="flex justify-between">
                  <span>Monthly plans</span>
                  <span className="font-mono font-medium tabular-nums text-[#F9FAFB]">From $297/mo</span>
                </p>
              )}
              <p className="pt-2 text-xs leading-relaxed text-[#9CA3AF]">
                All plans include a 90-day initial term. Raw carrier SMS/email usage is billed directly at cost with zero agency markup.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-[#262E3B]">
              <div className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 overflow-hidden rounded-lg border border-[#262E3B] bg-[#141920]">
                <img
                  src={IMAGES.founderPhoto}
                  alt="AI by Storm founder portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-[#F9FAFB]">
                  Direct walkthrough with the founder
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                  Every site review, 48-hour launch, and monthly plain-English check-in is handled personally — no call centers or long-term lock-ins.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#141920] border border-[#262E3B] rounded-lg p-6 lg:p-8">
            <div
              role="tablist"
              aria-label="Choose lead capture or appointment booking"
              className="inline-flex items-center gap-1 p-1 bg-[#1B212B] rounded-md mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'quote'}
                onClick={() => {
                  setTab('quote');
                  setFormError('');
                  setConfirmation('');
                }}
                className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                  tab === 'quote'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                Request Build Quote
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'book'}
                onClick={() => {
                  setTab('book');
                  setFormError('');
                  setConfirmation('');
                }}
                className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                  tab === 'book'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                Book Walkthrough
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Your name
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Alvarez"
                    className="w-full h-10 px-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6] placeholder:text-[#6B7280]"
                  />
                </div>
                <div>
                  <label htmlFor="lead-business" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Business name
                  </label>
                  <input
                    id="lead-business"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Alvarez Roofing Co."
                    className="w-full h-10 px-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6] placeholder:text-[#6B7280]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-email" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@alvarezroofing.com"
                    className="w-full h-10 px-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6] placeholder:text-[#6B7280]"
                  />
                </div>
                <div>
                  <label htmlFor="lead-phone" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Mobile phone (for SMS updates)
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 204-9182"
                    className="w-full h-10 px-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6] placeholder:text-[#6B7280]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-industry" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Business type
                  </label>
                  <select
                    id="lead-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6]"
                  >
                    <option value="Home Services">Home Services (HVAC, Plumbing, Roofing)</option>
                    <option value="Dental & Medical">Dental, Chiro, or Medical Practice</option>
                    <option value="Auto & Detail">Auto Repair or Detailing</option>
                    <option value="Legal & Accounting">Legal, Tax, or Accounting</option>
                    <option value="Fitness & Wellness">Salon, Spa, or Fitness Studio</option>
                    <option value="Other Local Business">Other Local Business</option>
                  </select>
                </div>

                {tab === 'quote' ? (
                  <div>
                    <label htmlFor="lead-website" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                      Current website (optional)
                    </label>
                    <input
                      id="lead-website"
                      type="text"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://..."
                      className="w-full h-10 px-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6] placeholder:text-[#6B7280]"
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="book-date" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                      Preferred day
                    </label>
                    <select
                      id="book-date"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      className="w-full h-10 px-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6]"
                    >
                      {upcomingDates.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {tab === 'book' && (
                <div>
                  <p className="text-xs font-medium text-[#CBD5E1] mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                    <span>Choose a 15-minute slot</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setAppointmentTime(slot)}
                        className={`px-3 py-1.5 text-xs font-mono tabular-nums rounded-sm border transition-colors whitespace-nowrap ${
                          appointmentTime === slot
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-[#0B0D10] text-[#E5E7EB] border-[#313B4B] hover:border-[#60A5FA]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="lead-message" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Notes or goals (optional)
                </label>
                <textarea
                  id="lead-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your main service area or anything you want live in the first 48 hours."
                  className="w-full p-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6] placeholder:text-[#6B7280] resize-y"
                />
              </div>

              {formError && (
                <p role="alert" className="text-sm text-[#FCA5A5] bg-[#2B1416] border border-[#7F1D1D] rounded-md px-3 py-2">
                  {formError}
                </p>
              )}

              {confirmation && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 text-sm text-[#BFDBFE] bg-[#102038] border border-[#1E40AF] rounded-md px-3 py-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#60A5FA]" aria-hidden="true" />
                  <span>{confirmation}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
              >
                {submitting
                  ? 'Sending...'
                  : tab === 'book'
                    ? 'Confirm Walkthrough Slot'
                    : 'Request 48-Hour Build ($497)'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-[#262E3B]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F9FAFB]">
                Live CRM Pipeline
              </h3>
              <p className="text-sm text-[#9CA3AF]">
                Every quote request, booking, and chat lead submitted on this page appears here immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !showCrm;
                setShowCrm(next);
                if (next) void loadCrm();
              }}
              className="px-4 py-2 text-sm font-medium text-[#F3F4F6] bg-[#141920] border border-[#313B4B] hover:border-[#60A5FA] rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {showCrm ? 'Hide CRM' : `Open CRM (${records.length})`}
            </button>
          </div>

          {showCrm && (
            <div className="mt-6 bg-[#141920] border border-[#262E3B] rounded-lg overflow-hidden">
              {crmLoading ? (
                <div className="p-8 text-sm text-[#9CA3AF]">Loading pipeline records...</div>
              ) : crmError ? (
                <div className="p-8 text-sm text-[#FCA5A5]">{crmError}</div>
              ) : records.length === 0 ? (
                <div className="p-8 text-sm text-[#9CA3AF]">
                  No inquiries yet. Submit the form above or leave your details in the chat widget to see a live lead logged here.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#1B212B] border-b border-[#262E3B] text-xs font-medium text-[#9CA3AF]">
                        <th className="py-3 px-4">Contact</th>
                        <th className="py-3 px-4">Business</th>
                        <th className="py-3 px-4">Source / Details</th>
                        <th className="py-3 px-4">Stage</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#262E3B] text-sm">
                      {records.map((rec) => (
                        <tr key={rec.id} className="align-top">
                          <td className="py-3.5 px-4">
                            <p className="font-medium text-[#F3F4F6]">{rec.name}</p>
                            <p className="text-xs text-[#9CA3AF] mt-0.5">{rec.email}</p>
                            <p className="text-xs font-mono tabular-nums text-[#9CA3AF]">{rec.phone}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="font-medium text-[#F3F4F6]">{rec.businessName}</p>
                            <p className="text-xs text-[#9CA3AF] mt-0.5">{rec.industry}</p>
                          </td>
                          <td className="py-3.5 px-4 text-[#CBD5E1]">
                            <p className="text-xs text-[#8B95A5]">{rec.source}</p>
                            {rec.appointmentDate && rec.appointmentTime && (
                              <p className="text-xs font-mono tabular-nums text-[#60A5FA] mt-0.5">
                                {rec.appointmentDate} · {rec.appointmentTime}
                              </p>
                            )}
                            {rec.message && (
                              <p className="text-xs text-[#9CA3AF] mt-1 max-w-xs line-clamp-2">
                                {rec.message}
                              </p>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              aria-label={`Pipeline stage for ${rec.name}`}
                              value={rec.stage}
                              onChange={(e) =>
                                void handleStageChange(rec.id, e.target.value as PipelineStage)
                              }
                              className="text-xs font-medium bg-[#0B0D10] border border-[#313B4B] rounded-sm px-2 py-1.5 text-[#F3F4F6]"
                            >
                              {STAGES.map((stage) => (
                                <option key={stage} value={stage}>
                                  {stage}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              aria-label={`Remove ${rec.name}`}
                              onClick={() => void handleDelete(rec.id)}
                              className="inline-flex items-center justify-center w-8 h-8 text-[#9CA3AF] hover:text-[#FCA5A5] rounded-sm transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
