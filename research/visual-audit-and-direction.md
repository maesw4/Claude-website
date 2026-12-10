# Visual audit, creative direction and design principles

The companion to [human-design-research.md](human-design-research.md). This audit was done on the site as of commit 5c5ea3b (9 Dec 2026), at 1440×900 and 375×812.

---

## 1. Creative direction: "Software, specified"

AutoFlow is an engineering studio that also ships a product. So the site should look the way engineering firms present work: **as drawings and specifications of real things.**

**The idea.** Every page is a sheet in one drawing set. Real software is the subject, and it is annotated the way an industrial designer annotates a product. Numbered balloons point at actual parts of the actual CRM and the actual run logs, a legend explains each one, and each figure carries a caption.

**The signature marks** (recognisable without the logo):

1. **Title block.** A thin mono row at the top of every page: `AutoFlow Studio — Sheet 03 — Solutions — Rev. 12.2026`. It's the box in the corner of a technical drawing, run across the top.
2. **Section marks.** `§ 02 — How we build` in mono, with a hairline rule. These replace the round number pills.
3. **Balloons and legends.** Small black circles with a number, placed on the product and explained in a legend under the figure.
4. **Figure captions.** `Fig. 1 — …` in mono under each real visual.
5. **The highlighter.** Lilac appears as a flat marker band behind black words, used once per hero and nowhere else in text.

**Type.**
- Headlines are Inter in sentence case: large, tight (−0.045em) and set as full sentences.
- The explanatory half of a headline is grey, not purple ("Seven tools, zero conversations. *Here's what that costs.*").
- Mono is the second voice, for labels, numbers and annotations.
- Bebas Neue stays for the wordmark and the big figures (€80K+, −70%, €0), where a condensed numeral is functional.

**Colour.**
- **White** carries most of the page.
- **Black** carries weight: the app, the logs and the final call to action.
- **Lilac** is the highlighter plus one flat block per page at most. There are no gradients, no glows and no tinted shadows.

**Motion.** Motion only happens when something real happens: a run log executes, an automated task gets struck through, a balloon is placed. Each plays once, finishes in under a second per step, and stops. Nothing floats, pulses or loops on its own.

---

## 2. Design principles

1. **Show the thing.** If a visual doesn't depict the real product, real work or real people, it goes.
2. **One idea per section.** One headline, one visual and one action at most.
3. **Annotate, don't decorate.** To make a visual "technical", label what's in it.
4. **Tables over cards.** Comparisons, steps and specs are typeset as ledgers with hairline rules.
5. **Asymmetry on a grid.** Unequal columns, figures that bleed off one edge, copy that hangs left.
6. **Colour has a job.** Black = product, lilac = "look here", white = room to think.
7. **Motion has a cause.** Ask "what happened?" If nothing happened, nothing moves.
8. **Fewer reveals.** Content is simply there. Only headlines get a short, single reveal.
9. **Leave space empty.** An empty column is a decision, not a gap to fill.

---

## 3. Site-wide findings

| Element | Where | Problem | Decision |
|---|---|---|---|
| 3D hub-and-spoke scene (logo core, 7 floating cards, lines, dots, lighting) | Home hero, Solutions hero | Textbook generated "ecosystem" graphic, and 500 KB of three.js for it | **Remove** (and remove three.js). Replace with the annotated product figure on Home; the Solutions hero becomes typographic, with the solution index as its visual |
| Radial lilac glows + dotted grid | Every page hero, CTA | A mood with no meaning | **Remove** |
| Converging bezier "rays" | Closing CTA on every page | Decorative line field | **Remove**; the CTA becomes a plain black typographic block |
| Lilac gradient sections | 13 sections across pages | Lilac as wallpaper | **White with hairline rules**; one flat-lilac block per page at most |
| Purple box-shadows | Cards, forms, app frames | Fake depth | Neutral, tight shadows or none |
| Uppercase Bebas on every heading, line two in lilac | All pages | Same volume everywhere; template tic | Sentence-case Inter; grey continuation; highlighter in heroes only |
| Fade-and-rise on every block | All pages | Uniform "builder" motion | Off for body content; short reveal on headings only |
| Round numbered pills (`01`) | All section labels | Generic | `§ 01 — label` with hairline |
| Glowing "last step" dots on step rails | CRM, Solutions, About | Glow as emphasis | Flat black dot, lilac fill for the final step |

## 4. Page-by-page

### Homepage
| Finding | Type | Decision |
|---|---|---|
| 3D ecosystem hero | Generic graphic | **New hero: "Fig. 1"**. The real CRM (pipeline view) bleeds off the right edge. Overlapping its corner is the real run log of a custom automation writing into it. Three balloons and a legend explain what you're looking at: the free product, the custom engineering, and the logging. |
| "Seven tools → hub" scroll scene | Hub-and-spoke cliché, 2,300 px of sticky scroll | **Replace with a ledger**: "An ordinary week". Five real-world chores, the tool they happen in, and the hours each takes (illustrative). When the table is in view each row is struck through in turn and marked "automated", and the total drops. The motion is the message. |
| Workflow node rail with travelling packet, looping every 2 s | Endless loop, generic nodes | **Remove** (the hero run log now tells this story once). The section keeps the workflow film and turns the four principles into a spec table. |
| "AI agent" star diagram with pulsing edges | Hub-and-spoke cliché | **Remove**; the studio card keeps the invoice-flow log, which is real output |
| "What we build" fake bar chart, skeleton app cards, dot on a line | Fake data / empty UI | **Replace with spec sheets**: for each capability, Input → What it does → Output → You approve → Typical build, plus one concrete example line |
| Process track: giant ghost numbers, lilac card | Card cliché | Keep the scroll-driven track (it is a real sequence) but drop the cards: columns on a hairline, small mono numbers, and a black bar that fills to the current step |
| Film, client story, metrics, team | Real material | **Keep**. The team becomes the page's single flat-lilac block. |
| CTA glow and rays | Decoration | Plain black, big type; the intake form stays |

### Free CRM
- The hero app window is real product UI: keep it, with a figure caption.
- The "replaces" strike-through is meaningful motion: keep it.
- The lilac "See it in motion" section becomes white; the CRM demo stays (real UI).
- "Why free" becomes the one flat-lilac block. "Included" loses its tinted panel and becomes a ledger. The FAQ goes white.

### Solutions
- Remove the 3D hero. The hero is typographic, and the solution index right under it is the page's visual (set like a table of contents).
- The process track goes on white; the honest-fit comparison stays on black.

### Solution pages (×6)
- The hero run log is real output: keep it, with a caption.
- The problem tiles become a numbered ledger, and the lilac sections become white.
- The job descriptions stay as cards: these are genuinely documents, styled as spec sheets (hairline, no shadow).

### Work
- Black numbers wall (Bebas figures are functional), the client film and the case studies, now on white.

### About
- **Remove** the "floor/ceiling" growing bar charts (fake data). These become two typographic columns, one white and one black.
- The team becomes the flat-lilac block; "Studio" goes white.

### Pricing
- Remove the free plan's gradient and glow. The price "€0" gets the highlighter. The studio plan stays black. Compare stays on black and the FAQ goes white.

### Audit
- The hero goes white. The form card gets a hairline border and no purple shadow.

### 404
- White, with the terminal kept: it is on-brand and says something.
