import { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import { IMAGES } from '../data/offer';
import type { ChatMessage } from '../types';

interface AiChatWidgetProps {
  onLeadCaptured: () => void;
}

const STARTER_PROMPTS = [
  'What is included in the $497 setup?',
  'Compare Level 1, Level 2, and Level 3',
  'What happens after I review the site?',
];

export function AiChatWidget({ onLeadCaptured }: AiChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Hi — ask anything about the $497 48-hour setup, the 14 included systems, or our Level 1 ($447/mo), Level 2 ($797/mo), and Level 3 ($1,097/mo) plans.',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  // Inline lead capture inside the AI chat widget
  const [showCapture, setShowCapture] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadBusiness, setLeadBusiness] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [capturing, setCapturing] = useState(false);

  const sendMessage = async (textToSend?: string) => {
    const text = (textToSend ?? input).trim();
    if (!text || sending) return;

    setError('');
    setInput('');
    const nextHistory: ChatMessage[] = [...messages, { role: 'user', text }];
    setMessages(nextHistory);
    setSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-6),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach the assistant right now.');
      }
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSending(false);
    }
  };

  const handleCaptureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setCapturing(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadName,
          businessName: leadBusiness,
          email: leadEmail,
          phone: leadPhone,
          industry: 'Local Service',
          source: 'AI Website Chat',
          type: 'chat',
          message: 'Captured directly from the AI website chat widget.',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Please check your contact details.');
      }
      setShowCapture(false);
      setLeadName('');
      setLeadBusiness('');
      setLeadEmail('');
      setLeadPhone('');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Got it — ${data.confirmation || 'Your details are saved in our CRM.'}`,
        },
      ]);
      onLeadCaptured();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save your details.');
    } finally {
      setCapturing(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] border border-[#3B82F6]/40 rounded-md shadow-lg transition-colors whitespace-nowrap"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Ask a question</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="AI by Storm website chat assistant"
          className="w-[min(370px,calc(100vw-2.5rem))] h-[500px] max-h-[calc(100vh-3rem)] bg-[#141920] border border-[#313B4B] rounded-lg shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3 bg-[#0B0D10] border-b border-[#262E3B] text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={IMAGES.founderPhoto}
                alt="AI by Storm"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover object-top border border-[#313B4B] shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold truncate">AI by Storm</p>
                <p className="text-xs text-[#9CA3AF]">Questions &amp; lead capture</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="w-8 h-8 inline-flex items-center justify-center rounded-sm text-[#9CA3AF] hover:text-white hover:bg-[#1B212B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0F1318]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-md text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#1B212B] border border-[#2A3342] text-[#F3F4F6]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {sending && (
              <div className="text-xs text-[#9CA3AF] px-1">Thinking...</div>
            )}

            {messages.length === 1 && !showCapture && (
              <div className="pt-2 space-y-2">
                {STARTER_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendMessage(q)}
                    className="block w-full text-left px-3 py-2 text-xs font-medium text-[#E5E7EB] bg-[#141920] border border-[#2A3342] hover:border-[#60A5FA] rounded-md transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {showCapture && (
              <form
                onSubmit={handleCaptureSubmit}
                className="bg-[#141920] border border-[#313B4B] rounded-md p-3 space-y-2.5"
              >
                <p className="text-xs font-semibold text-[#F3F4F6]">Leave your details</p>
                <input
                  type="text"
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Your name"
                  className="w-full h-9 px-2.5 text-xs bg-[#0B0D10] text-[#F3F4F6] placeholder:text-[#6B7280] border border-[#313B4B] rounded-sm"
                />
                <input
                  type="text"
                  required
                  value={leadBusiness}
                  onChange={(e) => setLeadBusiness(e.target.value)}
                  placeholder="Business name"
                  className="w-full h-9 px-2.5 text-xs bg-[#0B0D10] text-[#F3F4F6] placeholder:text-[#6B7280] border border-[#313B4B] rounded-sm"
                />
                <input
                  type="email"
                  required
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full h-9 px-2.5 text-xs bg-[#0B0D10] text-[#F3F4F6] placeholder:text-[#6B7280] border border-[#313B4B] rounded-sm"
                />
                <input
                  type="tel"
                  required
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  placeholder="Mobile phone"
                  className="w-full h-9 px-2.5 text-xs bg-[#0B0D10] text-[#F3F4F6] placeholder:text-[#6B7280] border border-[#313B4B] rounded-sm"
                />
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={capturing}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-sm"
                  >
                    {capturing ? 'Saving...' : 'Send to CRM'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCapture(false)}
                    className="px-2 py-1.5 text-xs text-[#9CA3AF] hover:text-[#F3F4F6]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {error && (
              <p role="alert" className="text-xs text-[#FCA5A5] bg-[#2B1416] border border-[#7F1D1D] rounded-sm px-2.5 py-2">
                {error}
              </p>
            )}
          </div>

          <div className="border-t border-[#262E3B] bg-[#141920] p-3">
            {!showCapture && (
              <button
                type="button"
                onClick={() => setShowCapture(true)}
                className="mb-2 text-xs font-medium text-[#60A5FA] hover:underline underline-offset-2"
              >
                Leave my details for a callback
              </button>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                aria-label="Message the assistant"
                className="flex-1 h-10 px-3 text-sm bg-[#0B0D10] border border-[#313B4B] rounded-md text-[#F3F4F6] placeholder:text-[#6B7280]"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="h-10 w-10 inline-flex items-center justify-center rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-40 text-white transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
