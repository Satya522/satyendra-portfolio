import { NextResponse } from 'next/server';
import { CONFIG } from '../../../data/portfolio';

interface ContactBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hasConfiguredProvider = () => {
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY || (CONFIG.web3formsAccessKey && !CONFIG.web3formsAccessKey.startsWith('YOUR_') ? CONFIG.web3formsAccessKey : '');
  const resendKey = process.env.RESEND_API_KEY || '';
  return Boolean(web3Key || resendKey);
};

export async function GET() {
  return NextResponse.json({ ok: true, configured: hasConfiguredProvider() });
}

export async function POST(req: Request) {
  let body: ContactBody;
  try {
    body = (await req.json()) as ContactBody;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const subject = (body.subject ?? '[Portfolio Inquiry]').trim();
  const message = (body.message ?? '').trim();

  if (name.length < 2) return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  if (message.length < 5) return NextResponse.json({ ok: false, error: 'Please write a short message.' }, { status: 400 });

  const web3Key = process.env.WEB3FORMS_ACCESS_KEY || (CONFIG.web3formsAccessKey && !CONFIG.web3formsAccessKey.startsWith('YOUR_') ? CONFIG.web3formsAccessKey : '');
  if (web3Key) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: web3Key, subject, name, email, message }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (data.success) {
        return NextResponse.json({ ok: true, delivered: true, provider: 'web3forms' });
      }
      return NextResponse.json({ ok: false, delivered: false, fallback: 'mailto', error: data.message || 'Web3Forms rejected request.' }, { status: 502 });
    } catch {
      return NextResponse.json({ ok: false, delivered: false, fallback: 'mailto', error: 'Could not reach email service.' }, { status: 502 });
    }
  }

  const resendKey = process.env.RESEND_API_KEY || '';
  if (resendKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>',
          to: [CONFIG.email],
          reply_to: email,
          subject,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });
      if (res.ok) {
        return NextResponse.json({ ok: true, delivered: true, provider: 'resend' });
      }
    } catch {
      // fall through to mailto fallback
    }
  }

  return NextResponse.json({
    ok: true,
    delivered: false,
    fallback: 'mailto',
    to: CONFIG.email,
    reason: 'Direct inbox API key (WEB3FORMS_ACCESS_KEY or RESEND_API_KEY) is not configured yet.',
  });
}
