import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import nodemailer from "nodemailer";
import { COMPANY } from "@/lib/site";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 200, company: 160, interest: 80, message: 4000 };

type Lead = {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
  receivedAt: string;
  ip: string;
  userAgent: string;
};

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

function withTimeout<T>(p: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    p.then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
  });
}

function renderEmail(lead: Lead) {
  const rows = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Company", lead.company || "—"],
    ["Interest", lead.interest],
    ["Received", lead.receivedAt],
  ]
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6f6f88">${k}</td><td style="padding:6px 0"><b>${escapeHtml(v)}</b></td></tr>`)
    .join("");

  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#12122b">
    <h2 style="margin:0 0 12px">New website enquiry</h2>
    <table style="border-collapse:collapse">${rows}</table>
    <p style="margin:18px 0 6px;color:#6f6f88">Message</p>
    <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(lead.message)}</p>
  </div>`;

  return {
    subject: `Website enquiry: ${lead.interest} — ${lead.name}`,
    html,
    text: `New website enquiry\n\nName: ${lead.name}\nEmail: ${lead.email}\nCompany: ${lead.company || "-"}\nInterest: ${lead.interest}\n\n${lead.message}`,
  };
}

/**
 * Delivery order (each is tried only if configured; the next is tried if the previous fails):
 *  1. SMTP (your existing mailbox, e.g. Zoho) when SMTP_USER/SMTP_PASS are set
 *  2. Resend over HTTPS when RESEND_API_KEY is set (works on hosts that block SMTP ports)
 *  3. none (lead is still stored on disk)
 */
async function sendEmail(lead: Lead): Promise<boolean> {
  const to = process.env.CONTACT_TO || COMPANY.email;
  const mail = renderEmail(lead);

  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    const host = process.env.SMTP_HOST || "smtp.zoho.com";
    // 587 (STARTTLS) by default: Hetzner and several other hosts block outbound 465.
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = port === 465;
    const from = process.env.CONTACT_FROM || `${COMPANY.name} Website <${process.env.SMTP_USER}>`;
    try {
      const transport = nodemailer.createTransport({
        host,
        port,
        secure,
        requireTLS: !secure,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        // Fail fast if the port is firewalled; never let the HTTP request hang.
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      });
      await withTimeout(transport.sendMail({ from, to, replyTo: lead.email, ...mail }), 15_000, "SMTP send");
      return true;
    } catch (err) {
      console.error(`[contact] SMTP error via ${host}:${port}:`, err instanceof Error ? err.message : err);
      // fall through to Resend if configured (e.g. host blocks outbound SMTP ports)
    }
  }

  const key = process.env.RESEND_API_KEY;
  if (key) {
    const from = process.env.RESEND_FROM || process.env.CONTACT_FROM || `${COMPANY.name} Website <onboarding@resend.dev>`;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: lead.email, ...mail }),
    });
    if (!res.ok) console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return res.ok;
  }

  return false;
}

async function appendTo(file: string, line: string): Promise<boolean> {
  try {
    await mkdir(dirname(file), { recursive: true });
    await appendFile(file, line, "utf8");
    return true;
  } catch (err) {
    console.error(`[contact] could not write ${file}:`, err instanceof Error ? err.message : err);
    return false;
  }
}

/**
 * Append the lead to LEADS_FILE. If that path is unwritable (typically a
 * root-owned bind mount), fall back to the OS temp dir and log the full
 * lead so it can still be recovered from `docker logs`.
 */
async function storeLead(lead: Lead): Promise<boolean> {
  const line = JSON.stringify(lead) + "\n";
  const primary = resolve(/* turbopackIgnore: true */ process.cwd(), process.env.LEADS_FILE || "data/leads.jsonl");
  if (await appendTo(primary, line)) return true;

  const fallback = join(tmpdir(), "zaimah-leads.jsonl");
  const ok = await appendTo(fallback, line);
  console.error(`[contact] LEAD STORED IN FALLBACK ONLY (${ok ? fallback : "nowhere"}). Fix LEADS_FILE permissions. Lead: ${line.trim()}`);
  return ok;
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  const rl = rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill every field. Pretend success so they move on.
  if (clean(body.website, 50)) return NextResponse.json({ ok: true });

  const lead: Lead = {
    name: clean(body.name, LIMITS.name),
    email: clean(body.email, LIMITS.email).toLowerCase(),
    company: clean(body.company, LIMITS.company),
    interest: clean(body.interest, LIMITS.interest),
    message: typeof body.message === "string" ? body.message.trim().slice(0, LIMITS.message) : "",
    receivedAt: new Date().toISOString(),
    ip,
    userAgent: req.headers.get("user-agent")?.slice(0, 200) ?? "",
  };

  if (lead.name.length < 2 || !EMAIL_RE.test(lead.email) || !lead.interest || lead.message.length < 10) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }

  const [emailed, stored] = await Promise.all([sendEmail(lead).catch(() => false), storeLead(lead)]);

  if (!emailed && !stored) {
    return NextResponse.json({ error: `We couldn't record your message. Please email ${COMPANY.email} directly.` }, { status: 500 });
  }
  if (!emailed) console.warn("[contact] email not sent (no SMTP/Resend configured, or delivery failed); lead stored on disk only.");

  return NextResponse.json({ ok: true });
}
