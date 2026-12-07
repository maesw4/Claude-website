// Audit request: validation + SendGrid email. Framework-free so it can be unit-tested with plain Node.

export const GOALS = [
  'Manual data entry', 'Chasing leads', 'Answering the same questions', 'Building reports',
  'Invoices & admin', 'Disconnected tools', 'Slow follow-ups', 'Something custom',
];
export const SIZES = ['Just me', '2–10', '11–50', '51–200', '200+'];

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const cleanMultiline = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max);

/** Returns { ok: true, data } or { ok: false, error, field } */
export function validateAudit(input) {
  if (!input || typeof input !== 'object') return { ok: false, error: 'Invalid request.' };

  // Honeypot: real people never see this field. Report success so bots learn nothing.
  if (clean(input.website, 200)) return { ok: true, spam: true };

  const goals = (Array.isArray(input.goals) ? input.goals : []).map((g) => clean(g, 60)).filter((g) => GOALS.includes(g));
  const size = clean(input.size, 20);
  const name = clean(input.name, 120);
  const email = clean(input.email, 200).toLowerCase();

  if (!goals.length) return { ok: false, field: 'goal', error: 'Pick at least one thing you want gone.' };
  if (!SIZES.includes(size)) return { ok: false, field: 'size', error: 'Choose your team size.' };
  if (name.length < 2) return { ok: false, field: 'name', error: 'Enter your name.' };
  if (!EMAIL_RE.test(email)) return { ok: false, field: 'email', error: 'Enter a valid work email.' };

  return {
    ok: true,
    data: {
      goals,
      size,
      name,
      email,
      company: clean(input.company, 160),
      phone: clean(input.phone, 40),
      details: cleanMultiline(input.details, 4000),
      page: clean(input.page, 300),
    },
  };
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function buildEmail(d, { receivedAt = new Date() } = {}) {
  const when = receivedAt.toLocaleString('en-GB', { timeZone: 'Europe/Amsterdam', dateStyle: 'medium', timeStyle: 'short' });
  const rows = [
    ['Name', d.name],
    ['Email', d.email],
    ['Company', d.company || '—'],
    ['Phone', d.phone || '—'],
    ['Team size', d.size],
    ['Wants gone', d.goals.join(', ')],
  ];
  const subject = `Audit request: ${d.name}${d.company ? ` (${d.company})` : ''}`.slice(0, 180);

  const text = [
    `New free-audit request, ${when} (Amsterdam)`,
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Details:',
    d.details || '—',
    '',
    d.page ? `Sent from: ${d.page}` : '',
    'Reply to this email to answer them directly.',
  ].join('\n');

  const html = `<!doctype html><html><body style="margin:0;background:#f4f2f8;font-family:-apple-system,Segoe UI,Inter,Arial,sans-serif;color:#111">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:10px;overflow:hidden">
<tr><td style="background:#000;padding:22px 28px;color:#fff;font-size:13px;letter-spacing:.12em;text-transform:uppercase">
<span style="color:#D5C3F3">●</span>&nbsp; New audit request</td></tr>
<tr><td style="padding:28px">
<p style="margin:0 0 4px;font-size:22px;font-weight:600">${esc(d.name)}</p>
<p style="margin:0 0 20px;color:#666;font-size:14px">${esc(when)} · Amsterdam</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;border-top:1px solid #eee">
${rows.map(([k, v]) => `<tr><td style="padding:10px 0;color:#888;width:120px;border-bottom:1px solid #eee;vertical-align:top">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #eee">${k === 'Email' ? `<a href="mailto:${esc(v)}" style="color:#5b3fb8">${esc(v)}</a>` : esc(v)}</td></tr>`).join('\n')}
</table>
<p style="margin:22px 0 6px;color:#888;font-size:13px">Details</p>
<div style="white-space:pre-wrap;background:#f7f5fb;border-radius:8px;padding:14px;font-size:14px;line-height:1.5">${esc(d.details || '—')}</div>
${d.page ? `<p style="margin:18px 0 0;color:#999;font-size:12px">Sent from ${esc(d.page)}</p>` : ''}
<p style="margin:18px 0 0;color:#999;font-size:12px">Reply to this email to answer ${esc(d.name.split(' ')[0])} directly.</p>
</td></tr></table></td></tr></table></body></html>`;

  return { subject, text, html };
}

/** Sends via SendGrid v3 REST API. Throws on failure. */
export async function sendAuditEmail(d, cfg, fetchImpl = fetch) {
  const { apiKey, to, from, fromName = 'AutoFlow Studio website' } = cfg;
  const { subject, text, html } = buildEmail(d);
  const res = await fetchImpl('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      personalizations: [{ to: to.split(',').map((e) => ({ email: e.trim() })).filter((x) => x.email) }],
      from: { email: from, name: fromName },
      reply_to: { email: d.email, name: d.name },
      subject,
      content: [
        { type: 'text/plain', value: text },
        { type: 'text/html', value: html },
      ],
      categories: ['audit-request'],
      tracking_settings: { click_tracking: { enable: false }, open_tracking: { enable: false } },
    }),
  });
  if (res.status !== 202 && !res.ok) {
    const body = await res.text().catch(() => '');
    const err = new Error(`SendGrid responded ${res.status}`);
    err.status = res.status;
    err.body = body.slice(0, 500);
    throw err;
  }
  return true;
}
