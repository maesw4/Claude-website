# AutoFlow Studio: website prototype

A multi-page frontend built with **Astro 5**. Pages are pre-rendered static HTML, with small vanilla-JS interactions and no client framework. One route, `/api/audit`, runs on demand as a Vercel serverless function and emails audit requests through SendGrid. The research and strategy behind it are in `../research/`.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Vercel build output in .vercel/output/
```

`npm run dev` works without any credentials: audit requests are accepted and printed in the terminal instead of emailed. Put the variables from `.env.example` in a `.env` file to send real email locally.

## Audit form → email

```
/audit form (src/scripts/site.js)
  └─ POST /api/audit  JSON            src/pages/api/audit.ts   (prerender = false → serverless)
       ├─ validateAudit()              src/lib/audit.js   allow-listed goals/sizes, length caps, honeypot
       ├─ per-IP limit, 5 per 10 min   best-effort, per function instance
       └─ sendAuditEmail()             SendGrid v3 /mail/send, HTML + text, reply-to = the visitor
```

- **Replies:** each email's Reply-To is the visitor, so hitting Reply in your inbox answers them directly.
- **Failure handling:** on any error the form stays filled in, shows the reason and offers the booking calendar. A field error from the server takes the visitor back to that step.
- **Spam:** the hidden `website` field is a honeypot. Bots that fill it get a fake success and nothing is sent. If spam still gets through, add Cloudflare Turnstile.
- **Goal and size options** live in `src/lib/audit.js` (`GOALS`, `SIZES`). The form and the server validation share them.

## Deploy (Vercel)

1. **SendGrid:**
   - Create an API key with *Restricted Access → Mail Send* only.
   - Verify the sender address. A Single Sender works; domain authentication for autoflowstudio.net delivers better.
2. **Vercel:**
   - Import the repo and set **Root Directory** to `development`. The framework preset (Astro) is detected.
   - Add `SENDGRID_API_KEY`, `AUDIT_TO_EMAIL` and `AUDIT_FROM_EMAIL` (optionally `AUDIT_FROM_NAME`) for Production and Preview.
3. **Deploy:**
   - Deploy, then submit the form once on the preview URL and check the inbox.
   - Check the Vercel function logs for `[audit]` lines if nothing arrives.
4. **DNS:** point the domain at Vercel when you're ready to switch over.

## Structure

```
src/
  layouts/Base.astro          <head>, fonts, nav, footer, global script
  components/
    Nav.astro                 sticky nav, Solutions mega menu, mobile menu, context CTA
    Footer.astro
    Logo.astro                placeholder mark (swap for the official SVG)
    AppWindow.astro           interactive CRM mock: overview / pipeline (drag & drop,
                              keyboard ← →) / contacts (search + filter) / tasks
    RunLog.astro              timestamped execution log, plays on scroll, replayable
    FlowCanvas.astro          SVG workflow graph with approval gate (list view on mobile)
    Process.astro             ANALYZE → DESIGN → BUILD → DEPLOY → FLOW
    Metrics.astro             metric wall, generated from case data
    CaseCard.astro, FAQ.astro, CTA.astro, PageHero.astro, StackStrip.astro
  data/
    solutions.js              one object per solution → /solutions/[slug]
    cases.js                  case studies, the single source of truth for numbers
    crm-demo.js               fictional sample data for the CRM mock
    site.js                   external links, process steps, stack list
  lib/audit.js                audit validation + SendGrid email (framework-free)
  pages/
    api/audit.ts              POST endpoint, the only server-rendered route
    index, crm, pricing, work, about, audit, 404
    solutions/index, solutions/[slug]   (6 generated pages)
  scripts/site.js             reveal, nav, mega/mobile menu, CRM mock, run logs,
                              toggles, intake → /audit?need=…, 3-step audit form
  styles/                     base (tokens/type/buttons), chrome (nav/footer),
                              components, app (CRM mock), pages
```

**Adding a solution page:** add one object to `src/data/solutions.js`. The route, mega menu, footer, overview list and "related" links all pick it up automatically.

## To connect before launch

| Item | Where | Notes |
|---|---|---|
| SendGrid credentials | Vercel env vars (see `.env.example`) | The audit form is wired to email via SendGrid. It needs an API key and a verified sender before launch. |
| CRM sign-up deep link | `src/data/site.js → links.crmSignup` | Points to the crm.autoflowstudio.net root. If the app supports a `?signup` or register route, use it. |
| Official logo | `src/components/Logo.astro`, `public/favicon.svg` | The current mark is a stand-in drawn in SVG. |
| Privacy / cookie pages | `links.privacy`, `links.cookies` | Point to the existing site's URLs. Confirm they exist. |
| NL translations | — | The structure supports `/nl/*`. Copy is EN only. |
| Analytics, cookie banner | `Base.astro` | Not included. |
| `llms.txt`, sitemap | `public/` | Recommended for AI search (see research). |
