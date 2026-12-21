import { NextResponse, type NextRequest } from "next/server";
import { validate, type EnquiryInput } from "@/lib/enquiry";
import { CONTACT_EMAIL } from "@/lib/site";

// Server-side enquiry handler. Sends one notification email to the company inbox through
// Brevo's transactional email API. No confirmation email is sent to the visitor (so the form
// cannot be used to send mail to third parties), and submitted domains are never scanned.
//
// Environment (see DESIGN.md, "Enquiry form"):
//   BREVO_API_KEY        required, Brevo API v3 key (server only, never NEXT_PUBLIC_)
//   ENQUIRY_TO           optional, defaults to contact@cygnusventures.dev
//   BREVO_SENDER_EMAIL   optional, defaults to contact@cygnusventures.dev (must be a verified Brevo sender)
//   BREVO_API_URL        optional, only for tests against a mock server

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;
const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const PER_IP_LIMIT = 5;
const GLOBAL_LIMIT = 60;

// Best-effort, per-instance limits. Serverless instances do not share memory, so pair this
// with a Vercel Firewall rate-limit rule on /api/enquiry for a durable limit.
const hits = new Map<string, number[]>();
let globalHits: number[] = [];

function rateLimited(ip: string, now: number): boolean {
  globalHits = globalHits.filter((t) => now - t < WINDOW_MS);
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= PER_IP_LIMIT || globalHits.length >= GLOBAL_LIMIT) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  globalHits.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

function clientIp(req: NextRequest): string {
  return req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Some privacy tools strip Origin; the other checks still apply.
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function emailBody(d: EnquiryInput) {
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Work email", d.email],
    ["Company", d.company || "(not given)"],
    ["Primary domain", d.domain || "(not given)"],
    ["Engagement", d.engagement],
    ["Timeline", d.timeline || "(not given)"],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${d.message || "(none)"}\n\nSent from the enquiry form on cygnusventures.dev. Reply to this email to answer the sender.`;
  const html = `<table cellpadding="4">${rows.map(([k, v]) => `<tr><th align="left">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join("")}</table><p><strong>Message</strong></p><p style="white-space:pre-wrap">${escapeHtml(d.message || "(none)")}</p><p style="color:#666">Sent from the enquiry form on cygnusventures.dev. Reply to this email to answer the sender.</p>`;
  return { text, html };
}

type Outcome =
  | { status: 200; ok: true }
  | { status: 400; ok: false; error: "invalid"; errors: Record<string, string> }
  | { status: 403 | 413 | 415 | 429 | 502 | 503; ok: false; error: string };

function respond(req: NextRequest, isForm: boolean, outcome: Outcome) {
  if (isForm) {
    const to = outcome.ok ? "/contact/sent" : `/contact/not-sent?reason=${outcome.error}`;
    return NextResponse.redirect(new URL(to, req.url), 303);
  }
  const { status, ...body } = outcome;
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const type = req.headers.get("content-type") ?? "";
  const isForm = type.startsWith("application/x-www-form-urlencoded");
  const isJson = type.startsWith("application/json");
  if (!isForm && !isJson) return respond(req, false, { status: 415, ok: false, error: "unsupported" });
  if (!sameOrigin(req)) return respond(req, isForm, { status: 403, ok: false, error: "forbidden" });

  const length = Number(req.headers.get("content-length") ?? "0");
  if (length > MAX_BODY_BYTES) return respond(req, isForm, { status: 413, ok: false, error: "too-large" });
  const rawText = await req.text();
  if (rawText.length > MAX_BODY_BYTES) return respond(req, isForm, { status: 413, ok: false, error: "too-large" });

  let raw: Record<string, unknown>;
  try {
    raw = isJson ? (JSON.parse(rawText) as Record<string, unknown>) : Object.fromEntries(new URLSearchParams(rawText));
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("bad body");
  } catch {
    return respond(req, isForm, { status: 400, ok: false, error: "invalid", errors: {} });
  }

  // Spam checks: a hidden field people never fill, and a minimum time on the page (JS only).
  const now = Date.now();
  const startedAt = Number(raw.startedAt);
  const tooFast = Number.isFinite(startedAt) && startedAt > 0 && now - startedAt < MIN_FILL_MS;
  if ((typeof raw.website === "string" && raw.website.trim() !== "") || tooFast) {
    // Look successful to the bot, send nothing.
    return respond(req, isForm, { status: 200, ok: true });
  }

  if (rateLimited(clientIp(req), now)) return respond(req, isForm, { status: 429, ok: false, error: "rate-limited" });

  const { data, errors } = validate(raw);
  if (Object.keys(errors).length > 0) return respond(req, isForm, { status: 400, ok: false, error: "invalid", errors });

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error("enquiry: BREVO_API_KEY is not set; enquiry not sent");
    return respond(req, isForm, { status: 503, ok: false, error: "not-configured" });
  }

  const to = process.env.ENQUIRY_TO || CONTACT_EMAIL;
  const sender = process.env.BREVO_SENDER_EMAIL || CONTACT_EMAIL;
  const { text, html } = emailBody(data);
  try {
    const res = await fetch(process.env.BREVO_API_URL || "https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "Cygnus Ventures website", email: sender },
        to: [{ email: to, name: "Cygnus Ventures" }],
        replyTo: { email: data.email, name: data.name },
        subject: `Website enquiry: ${data.engagement} (${data.company || data.name})`.slice(0, 200),
        textContent: text,
        htmlContent: html,
        tags: ["website-enquiry"],
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const body = (await res.json().catch(() => ({}))) as { messageId?: string };
    if (!res.ok || !body.messageId) {
      console.error(`enquiry: Brevo rejected the message (HTTP ${res.status})`);
      return respond(req, isForm, { status: 502, ok: false, error: "send-failed" });
    }
    return respond(req, isForm, { status: 200, ok: true });
  } catch (err) {
    console.error(`enquiry: Brevo request failed (${err instanceof Error ? err.name : "error"})`);
    return respond(req, isForm, { status: 502, ok: false, error: "send-failed" });
  }
}
