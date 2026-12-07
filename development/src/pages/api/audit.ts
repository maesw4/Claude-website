import type { APIRoute } from 'astro';
import { validateAudit, sendAuditEmail } from '../../lib/audit.js';

// Runs on demand as a Vercel serverless function; every other page stays static.
export const prerender = false;

const env = (k: string): string | undefined => import.meta.env[k] ?? process.env[k];

// Best-effort per-instance rate limit (serverless instances are short-lived; this only blunts bursts).
const hits = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT;
}

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!(request.headers.get('content-type') ?? '').includes('application/json')) {
    return json(415, { ok: false, error: 'Send JSON.' });
  }
  const len = Number(request.headers.get('content-length') ?? 0);
  if (len > 20_000) return json(413, { ok: false, error: 'Request too large.' });

  let ip = 'unknown';
  try { ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || clientAddress; } catch { /* clientAddress unavailable */ }
  if (limited(ip)) return json(429, { ok: false, error: 'Too many requests. Please try again in a few minutes.' });

  let body: unknown;
  try { body = await request.json(); } catch { return json(400, { ok: false, error: 'Invalid request.' }); }

  const v = validateAudit(body);
  if (!v.ok) return json(422, { ok: false, error: v.error, field: v.field });
  if (v.spam) return json(200, { ok: true });

  const apiKey = env('SENDGRID_API_KEY');
  const to = env('AUDIT_TO_EMAIL');
  const from = env('AUDIT_FROM_EMAIL');

  if (!apiKey || !to || !from) {
    if (import.meta.env.DEV) {
      // Local development without credentials: accept and log so the UI can be exercised.
      console.info('[audit] DEV, SendGrid not configured; request accepted but not emailed:', v.data);
      return json(200, { ok: true, dev: true });
    }
    console.error('[audit] Missing SENDGRID_API_KEY / AUDIT_TO_EMAIL / AUDIT_FROM_EMAIL');
    return json(503, { ok: false, error: 'Our form is temporarily unavailable. Please book via the calendar instead.' });
  }

  try {
    await sendAuditEmail(v.data, { apiKey, to, from, fromName: env('AUDIT_FROM_NAME') });
    return json(200, { ok: true });
  } catch (e) {
    const err = e as Error & { status?: number; body?: string };
    console.error('[audit] SendGrid failed', err.status, err.body);
    return json(502, { ok: false, error: 'We couldn’t send your request just now. Please try again or book via the calendar.' });
  }
};

export const ALL: APIRoute = () => json(405, { ok: false, error: 'Method not allowed.' });
