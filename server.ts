import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'crm.json');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface CrmRecord {
  id: string;
  type: 'quote' | 'booking' | 'chat';
  name: string;
  businessName: string;
  email: string;
  phone: string;
  industry: string;
  website?: string;
  message?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  stage: 'New Lead' | 'Quote Sent' | 'Call Booked' | 'Build Started';
  source: string;
  alertSentAt: string;
  createdAt: string;
}

interface StoreShape {
  records: CrmRecord[];
}

function ensureStore(): StoreShape {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial: StoreShape = { records: [] };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.records)) {
      return parsed;
    }
  } catch {
    // Fall back to empty in-memory array on corrupt read
  }
  return { records: [] };
}

function saveStore(store: StoreShape): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist CRM store:', err);
  }
}

let store: StoreShape = ensureStore();

const VALID_STAGES = new Set(['New Lead', 'Quote Sent', 'Call Booked', 'Build Started']);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const OFFER_SYSTEM_INSTRUCTION = `You are the live website assistant for AI by Storm. Speak in clear, direct, plain English — no hype, no buzzwords, no robotic jargon. Keep replies concise (2 to 4 short sentences, or brief bullet lines when listing deliverables).

Here is the exact AI by Storm offer (never invent pricing, guarantees, or features outside this list):
- One-time setup: $497 (live in 48 hours).
- Three monthly plan levels (all start with the $497 one-time setup):
  * Level 1 — Lead Capture & Reputation Engine ($297/month + $497 setup): Best for stopping missed-call leaks & building 5-star Google reviews. Includes High-Converting Website & Hosting, 10-Second Missed-Call Text-Back, 24/7 Web Chat & Auto-Booking Calendar, Automated Google Review Requests, and Full CRM Mobile App & Lead Pipeline.
  * Level 2 — Revenue & Reactivation System ($797/month + $497 setup, Most Popular — Fastest ROI): Everything in Level 1, PLUS Weekly Automated Past-Customer Nurture Emails, Quarterly Seasonal Promo & Referral Campaigns, Done-For-You Database Import & Setup, and Native Field Services (dispatch, territories, mobile checklists & invoicing).
  * Level 3 — All-In-One Omnipresence ($997/month + $497 setup): Everything in Levels 1 & 2, PLUS Daily Automated Social Media Posting (Facebook, LinkedIn, X & Google Business Profile), Ad-Ready Post Framework (client pays ad spend directly at cost—zero agency markup), and Multi-crew routing, custom project/build pipelines & priority migration.
- Terms & usage: All plans include a 90-day initial term. Raw carrier SMS/email usage is billed directly at cost with zero agency markup.
- Existing field-service software (Jobber, Housecall Pro, ServiceTitan): Shops do NOT have to rip out software their techs already know. AI by Storm plugs into their existing customer list via CSV export or automation to run follow-ups, reviews, and reactivation alongside their current dispatch system.
- Real-world proof context (Johnson & Sons Plumbing): Level 2 pays for itself quickly by putting past customers back on the schedule through automated nurture emails, seasonal promos, referrals, and missed-call text-back — just one or two reactivated service calls a month covers the $797/month plan. Never invent specific unverified dollar revenue numbers or fake testimonials.

Included in every build (all 14 core systems):
1. Professional, mobile-friendly website
2. Lead capture forms and quote requests
3. CRM to organize contacts and opportunities
4. Missed-call text-back
5. Instant alerts for new inquiries
6. Automated text and email follow-up
7. Appointment booking
8. Appointment confirmations and reminders
9. AI website chat for questions and lead capture
10. Automated Google review requests
11. Personalized Google review responses
12. Past-customer reactivation workflows
13. Google Business Profile and website alignment
14. Lead tracking and performance reporting

One-time 48-hour launch deliverables ($497 setup):
- Custom website with real lead forms
- Blog with 34 posts ready at launch
- 30 days of social posts for approval
- The Engagement Pixel installed
- Their own App Studio app after they review the site
- Live in 48 hours

Ongoing monthly growth services available:
- Google and Facebook ads managed (client pays their own ad spend directly at cost—zero agency markup)
- 30 new blog posts
- 30 social posts
- 30 Google Business Profile posts
- Google profile fixes and new photos
- A reply to every new review
- 100 backlink outreaches
- Site fixes for AI answers
- A plain-English monthly report
- Every change they ask for

If a visitor wants to start, compare plans, or book a call, answer their question and invite them to visit the Plans page (/plans), click "Leave my details" below, or use the booking form on /start.`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/crm', (_req, res) => {
    const sorted = [...store.records].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    res.json({ records: sorted });
  });

  const DEFAULT_RECIPIENT = 'rogerstorm@aibystorm.com';

  function escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  async function sendLeadEmail(record: CrmRecord): Promise<{ sent: boolean; reason?: string }> {
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.LEAD_NOTIFICATION_EMAIL || DEFAULT_RECIPIENT;
    const fromEmail = process.env.EMAIL_FROM || 'AI by Storm <onboarding@resend.dev>';

    if (!apiKey) {
      console.warn('Email skipped: RESEND_API_KEY is not configured.');
      return { sent: false, reason: 'missing_key' };
    }

    const isBooking = record.type === 'booking';
    const subject = isBooking
      ? `New Walkthrough Booking: ${record.businessName} (${record.appointmentDate} ${record.appointmentTime})`
      : record.type === 'chat'
        ? `New AI Chat Lead: ${record.businessName}`
        : `New 48-Hour Build Quote Request: ${record.businessName}`;

    const rows: Array<[string, string]> = [
      ['Source', record.source],
      ['Name', record.name],
      ['Business', record.businessName],
      ['Email', record.email],
      ['Phone', record.phone],
      ['Business Type', record.industry],
    ];
    if (record.website) rows.push(['Website', record.website]);
    if (record.appointmentDate && record.appointmentTime) {
      rows.push(['Requested Slot', `${record.appointmentDate} at ${record.appointmentTime}`]);
    }
    if (record.message) rows.push(['Notes', record.message]);
    rows.push(['Submitted', new Date(record.createdAt).toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })]);

    const textBody = rows.map(([label, val]) => `${label}: ${val}`).join('\n');
    const htmlRows = rows
      .map(
        ([label, val]) =>
          `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#374151;vertical-align:top;width:150px;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#111827;white-space:pre-wrap;">${escapeHtml(val)}</td></tr>`
      )
      .join('');
    const htmlBody = `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#111827;"><h2 style="margin:0 0 16px;font-size:20px;">${escapeHtml(subject)}</h2><table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;">${htmlRows}</table><p style="margin-top:16px;font-size:12px;color:#6b7280;">Reply directly to this email to respond to ${escapeHtml(record.name)}.</p></div>`;

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: record.email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error('Resend email error:', response.status, errText);
        return { sent: false, reason: 'provider_error' };
      }

      return { sent: true };
    } catch (err) {
      console.error('Failed to send lead email:', err);
      return { sent: false, reason: 'network_error' };
    }
  }

  app.post('/api/leads', async (req, res) => {
    const name = cleanString(req.body?.name, 120);
    const businessName = cleanString(req.body?.businessName, 160);
    const email = cleanString(req.body?.email, 160);
    const phone = cleanString(req.body?.phone, 40);
    const industry = cleanString(req.body?.industry, 100) || 'Local Service';
    const website = cleanString(req.body?.website, 240);
    const message = cleanString(req.body?.message, 1000);
    const source = cleanString(req.body?.source, 80) || 'Quote Form';
    const type: 'quote' | 'chat' = req.body?.type === 'chat' ? 'chat' : 'quote';

    if (!name || !businessName) {
      res.status(400).json({ error: 'Please enter your name and business name.' });
      return;
    }
    if (!email || !EMAIL_RE.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }

    const now = new Date().toISOString();
    const record: CrmRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      type,
      name,
      businessName,
      email,
      phone,
      industry,
      website,
      message,
      stage: 'New Lead',
      source,
      alertSentAt: now,
      createdAt: now,
    };

    store.records.unshift(record);
    saveStore(store);

    const recipient = process.env.LEAD_NOTIFICATION_EMAIL || DEFAULT_RECIPIENT;
    const emailResult = await sendLeadEmail(record);
    const confirmation = emailResult.sent
      ? `Received for ${businessName} and emailed directly to ${recipient}.`
      : emailResult.reason === 'missing_key'
        ? `Saved for ${businessName} in the CRM pipeline. To turn on email delivery to ${recipient}, add RESEND_API_KEY in Settings > Secrets.`
        : `Saved for ${businessName} in the CRM pipeline, though the email to ${recipient} could not be delivered right now.`;

    res.status(201).json({
      record,
      emailSent: emailResult.sent,
      confirmation,
    });
  });

  app.post('/api/bookings', async (req, res) => {
    const name = cleanString(req.body?.name, 120);
    const businessName = cleanString(req.body?.businessName, 160);
    const email = cleanString(req.body?.email, 160);
    const phone = cleanString(req.body?.phone, 40);
    const industry = cleanString(req.body?.industry, 100) || 'Local Service';
    const appointmentDate = cleanString(req.body?.appointmentDate, 40);
    const appointmentTime = cleanString(req.body?.appointmentTime, 40);
    const message = cleanString(req.body?.message, 1000);

    if (!name || !businessName) {
      res.status(400).json({ error: 'Please enter your name and business name.' });
      return;
    }
    if (!email || !EMAIL_RE.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }
    if (!appointmentDate || !appointmentTime) {
      res.status(400).json({ error: 'Please choose a preferred date and time slot.' });
      return;
    }

    const now = new Date().toISOString();
    const record: CrmRecord = {
      id: `apt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      type: 'booking',
      name,
      businessName,
      email,
      phone,
      industry,
      message,
      appointmentDate,
      appointmentTime,
      stage: 'Call Booked',
      source: 'Appointment Scheduler',
      alertSentAt: now,
      createdAt: now,
    };

    store.records.unshift(record);
    saveStore(store);

    const recipient = process.env.LEAD_NOTIFICATION_EMAIL || DEFAULT_RECIPIENT;
    const emailResult = await sendLeadEmail(record);
    const confirmation = emailResult.sent
      ? `Walkthrough booked for ${appointmentDate} at ${appointmentTime} and emailed directly to ${recipient}.`
      : emailResult.reason === 'missing_key'
        ? `Walkthrough booked for ${appointmentDate} at ${appointmentTime} and saved in the CRM pipeline. To turn on email delivery to ${recipient}, add RESEND_API_KEY in Settings > Secrets.`
        : `Walkthrough booked for ${appointmentDate} at ${appointmentTime} and saved in the CRM pipeline, though the email to ${recipient} could not be delivered right now.`;

    res.status(201).json({
      record,
      emailSent: emailResult.sent,
      confirmation,
    });
  });

  app.patch('/api/crm/:id', (req, res) => {
    const id = cleanString(req.params.id, 80);
    const stage = cleanString(req.body?.stage, 40);
    if (!VALID_STAGES.has(stage)) {
      res.status(400).json({ error: 'Invalid pipeline stage.' });
      return;
    }
    const target = store.records.find((r) => r.id === id);
    if (!target) {
      res.status(404).json({ error: 'Record not found.' });
      return;
    }
    target.stage = stage as CrmRecord['stage'];
    saveStore(store);
    res.json({ record: target });
  });

  app.delete('/api/crm/:id', (req, res) => {
    const id = cleanString(req.params.id, 80);
    const before = store.records.length;
    store.records = store.records.filter((r) => r.id !== id);
    if (store.records.length === before) {
      res.status(404).json({ error: 'Record not found.' });
      return;
    }
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req, res) => {
    const message = cleanString(req.body?.message, 800);
    if (!message) {
      res.status(400).json({ error: 'Please type a message.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'The chat service is unavailable right now because the API key is not configured.',
      });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const safeHistory = rawHistory
      .slice(-8)
      .map((item: unknown) => {
        if (!item || typeof item !== 'object') return null;
        const entry = item as { role?: unknown; text?: unknown };
        const role = entry.role === 'assistant' ? 'Assistant' : 'Visitor';
        const text = cleanString(entry.text, 600);
        if (!text) return null;
        return `${role}: ${text}`;
      })
      .filter(Boolean);

    const prompt =
      safeHistory.length > 0
        ? `Previous conversation:\n${safeHistory.join('\n')}\n\nVisitor: ${message}\nAssistant:`
        : `Visitor: ${message}\nAssistant:`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: OFFER_SYSTEM_INSTRUCTION,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'No response returned from the assistant. Please try again.' });
        return;
      }

      res.json({ reply });
    } catch (err) {
      console.error('Gemini chat error:', err);
      const statusCode =
        typeof err === 'object' && err !== null && 'status' in err && typeof err.status === 'number'
          ? err.status
          : 500;
      const errMsg =
        statusCode === 403 || statusCode === 400
          ? 'The chat assistant could not authenticate with the Gemini API key. Check Settings > Secrets.'
          : statusCode === 429
            ? 'The chat assistant is busy right now. Please wait a moment and try again.'
            : 'Unable to reach the assistant right now. Please try again or use the form on the page.';
      res.status(statusCode >= 400 && statusCode < 600 ? statusCode : 500).json({ error: errMsg });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI by Storm server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
