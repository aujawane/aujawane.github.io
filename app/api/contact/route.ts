import { NextResponse } from "next/server";

/**
 * Receives the Get in touch form and emails it to you through Resend.
 *
 * To turn sending on in Vercel, add these environment variables:
 *   RESEND_API_KEY    your Resend API key
 *   CONTACT_TO_EMAIL  where messages should arrive (e.g. your Gmail)
 *   CONTACT_FROM      optional sender, e.g. "Portfolio <hello@yourdomain.com>"
 *                     (defaults to Resend's onboarding@resend.dev test sender)
 * Until they are set, the form shows a friendly error with your email address.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 120, email: 200, company: 160, message: 5000 };

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const company = clean(body.company, LIMITS.company);
  const message = clean(body.message, LIMITS.message);

  if (!name || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.warn("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set, message not sent.");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const header = [`Name: ${name}`, `Email: ${email}`];
  if (company) header.push(`Company: ${company}`);
  const text = `${header.join("\n")}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Contact form: Resend returned", res.status, await res.text());
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
