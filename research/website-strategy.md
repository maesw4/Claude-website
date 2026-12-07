# AutoFlow Studio: Website Strategy

## 1. The core problem to solve
AutoFlow sells two things that look unrelated at first glance: a **free CRM** (self-serve, product-led) and **custom engineering** (high-touch, sales-led). If both get equal weight in one hero, the visitor reads *agency that also has an app*, or *app company that also does services*. Neither feels premium.

**Resolution:** present them as one idea with two entry points.

> **Your business deserves better software.**
> Start on ours for free. When you need something no product sells, we engineer it.

The free CRM is the **floor**: anyone can have proper software today. The studio is the **ceiling**: systems built around one specific business. The same team, the same standards and the same codebase culture sit behind both. This is how Stripe treats Atlas and its enterprise tier, and how HubSpot treats its free CRM and premium hubs: one brand, a ladder of commitment.

## 2. Positioning

**Positioning statement (internal)**
For small and mid-sized businesses running on spreadsheets, inboxes and duct-taped tools, AutoFlow Studio is the software company that gives you a proper CRM for free and engineers the custom systems you can't buy. Automation agencies resell no-code platforms. We write real code, deploy it to your infrastructure, and hand you the keys.

**Pillars → proof**
| Pillar | What we say | Proof on the site |
|---|---|---|
| Engineering first | "We write code, not recipes." | Run logs, flow canvas, stack list, the "Platform or custom?" honesty section |
| Custom by default | "Built around how you already work." | Audit-first process; no templates |
| You own it | "Your code. Your data. Your repo." | Ownership principle; the Relay.app shutdown lesson, told without naming them |
| Invisible when it works | "Software that works in the background." | The FLOW step; monitoring and care plans |
| Free, actually | "No trial. No card. No expiry." | /crm and /pricing say exactly what's included |

**Voice**
- Short declaratives, numbers over adjectives, plain words.
- No "unlock", "revolutionize", "next level", "trusted partner" or "seamless".
- Headlines (Bebas) are short and confident. Body copy (Inter) explains one thing per sentence.

**Message house**
- Brand line: **Your business deserves better software.**
- CRM line: **The free CRM. No trial. No seat tax.**
- Studio line: **Business infrastructure, engineered around you.**
- Proof line: **Less manual work. Better systems. Measured in hours and euros.**
- Closing bookend (after Ramp): the homepage ends where it started, with *Your business deserves better software.*

## 3. The two journeys

```
                 ┌──────────────── Home ────────────────┐
                 │  Hero: brand line + two doors        │
                 └───────┬──────────────────────┬───────┘
       "Start free"      │                      │      "Book a free audit"
                         ▼                      ▼
   /crm ──► Pricing (Free) ──► Sign up     /solutions ──► /solutions/[x] ──► /work ──► /audit
       ▲                                        │
       └──── "Outgrown it? We'll build it." ◄───┘   (each side cross-links to the other)
```

- **Self-serve journey (CRM):** Home → /crm → (optional /pricing) → sign up at crm.autoflowstudio.net. One CTA: **Start free**. Nothing on /crm asks for a call except a quiet bridge near the end.
- **Sales journey (Studio):** Home → /solutions → solution page → /work → /audit. One CTA: **Book a free audit**.
- **Bridge:** /crm ends with "When the CRM isn't enough, we build what is." /solutions mentions that every custom build can start on the free CRM as its data layer.

## 4. Homepage logic (section by section)
| # | Section | Job | Inspired by |
|---|---|---|---|
| 1 | Hero: brand line, sub, two CTAs, live CRM mock | Say what we do and show the product in 5 seconds | Attio, Linear |
| 2 | Stack strip (models and platforms we build on) | Technical credibility | Stripe logo strip, existing partner row |
| 3 | Two doors: Free CRM / Custom Systems | Route the visitor | HubSpot dual CTA, Apple's two tiers |
| 4 | "Systems that never spoke" problem | Name the pain in concrete terms | Ramp, Twenty |
| 5 | Flow canvas + run log | Show what custom automation *does* | n8n, Close |
| 6 | Capabilities bento (6 tiles to solution pages) | Breadth without a wall of text | Stripe bento |
| 7 | Process ANALYZE → FLOW | De-risk; how it works | Vercel numbered steps |
| 8 | Results metric wall (real case numbers) | Proof | Webflow, Close |
| 9 | Principles (engineering-first, ownership…) | Differentiate from no-code agencies | Zapier honesty, n8n |
| 10 | "What do you want gone?" intake + final CTA | Convert; bookend headline | Clay, Ramp |

## 5. Conversion mechanics
- **One primary CTA per journey,** with the same wording everywhere: "Start free" and "Book a free audit".
- **Reassurance under every button:** "No credit card · No expiry" for the CRM, "30 minutes · No commitment · You keep the roadmap" for the audit.
- **Intake instead of a blank form:** the audit page opens with a multi-select "What do you want gone?" (Ramp/Clay), then team size (folk), then contact details. A 3-step progress bar and it can't fail on validation silently.
- **Proof next to claims:** each solution page carries its own metric and case study, not one testimonial block at the bottom (Clay).
- **Consistent numbers:** every figure comes from the case studies in one data file (`src/data/cases.js`). This avoids Make's contradictory-numbers trap.
- **A sticky nav CTA** that changes with context: the CRM pages show "Start free", everywhere else shows "Book audit".

## 6. Pages: purpose test
Every page below must pass "who is this for, and what do they do next?"

| Page | For | Next action | Keep? |
|---|---|---|---|
| Home | Everyone | Pick a door | ✅ |
| Free CRM | Owners without proper software | Start free | ✅ |
| Pricing | Price-checkers on both sides | Start free / Book audit | ✅ It answers "what's the catch?" and "what does custom cost?" (an engagement model, not a rate card) |
| Solutions | Buyers with a problem | Open a solution | ✅ |
| Solution × 6 | Buyers with a specific problem; SEO | Book audit | ✅ |
| Work (case studies) | Skeptics | Book audit | ✅ Five real cases already exist |
| About | People deciding who to trust | Book audit | ✅ |
| Audit / Contact | Ready buyers | Submit / book a slot | ✅ |
| Integrations | Technical evaluators | — | ❌ Folded into solution pages and the stack strip. A thin logo directory adds nothing for a studio. |
| Blog / Resources | SEO | — | ⏸ Keep the existing blog URL; redesign it later in the same layout. Not built in this prototype. |
| FAQ | Objections | — | ❌ No standalone page. FAQs live on /crm, /pricing and /audit, where the objection actually comes up. |

## 7. Technical strategy
- **Static-first (Astro):** every page is pre-rendered HTML. This fixes the current SPA's empty-HTML SEO problem and makes pages readable to AI search.
- Add `llms.txt` and per-page markdown at launch (Vercel/Zapier pattern).
- **Zero framework JS** on most pages. Interactivity (mock tabs, intake, run log) uses small vanilla scripts.
- **Content as data:** solutions, cases and navigation live in `src/data/*`, so new solution pages are one object each (the Gumloop template pattern).
