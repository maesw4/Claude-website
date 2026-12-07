# Design Direction

## The idea: "Engineered quiet"
AutoFlow's software is supposed to run invisibly in the background, so the site should feel the same way: calm, precise and confident, with everything aligned to a grid. Motion is used only where it explains something, such as data flowing, a run completing or a stage advancing. The aim is the restraint of Linear and Vercel. Our own identity comes through in three places:

1. **Bebas Neue at poster scale.** Our headlines are condensed, uppercase and very large, which nobody in the SaaS set does. It is the clearest single "this is AutoFlow" signal.
2. **Lilac as a signal colour.** Lilac (#D5C3F3) is not a background wash. It marks the thing that matters: the live state, the key number, the active step, the cursor. Think of it as the colour of "flow".
3. **Real software as the illustration.** There is no stock photography and there are no 3D blobs. Every visual is UI built in HTML: the CRM, a run log, a flow canvas, a terminal.

## Colour
| Token | Value | Use |
|---|---|---|
| `--black` | `#000000` | Page background |
| `--ink-1` | `#0A0A0B` | Raised surfaces (cards, app windows) |
| `--ink-2` | `#121214` | Inputs, inner panels |
| `--line` | `rgba(255,255,255,.08)` | 1px hairlines and grid |
| `--line-2` | `rgba(255,255,255,.14)` | Hover borders |
| `--white` | `#FFFFFF` | Headlines |
| `--text-2` | `rgba(255,255,255,.64)` | Body |
| `--text-3` | `rgba(255,255,255,.42)` | Meta, labels |
| `--lilac` | `#D5C3F3` | Signal: CTAs, live states, key numbers |
| `--lilac-deep` | `#8B6FD1` | Pressed states, chart secondary |
| Paper sections | `#FFFFFF` bg / `#000` text | 1–2 per page for rhythm (proof, pricing) |

**Gradients:** one, used sparingly. It is a low, wide lilac glow (`radial-gradient` at 8–14% opacity) behind hero product shots and the final CTA. There are no multicolour AI gradients.

## Typography
- **Display:** Bebas Neue, uppercase. Sizes are clamp(56px → 168px) for hero, 40–96px for section heads, line-height 0.88–0.95, letter-spacing 0.005em.
- **Body and UI:** Inter (variable). 17–19px for lead text, 15px for body, 13px for UI. Weights 400, 500 and 600.
- **Mono labels:** the system monospace stack, 11–12px, uppercase, 0.12em tracking. These are used for FIG. labels, eyebrows, timestamps and code.
- **Rule:** never set body copy in Bebas, and never set a headline in Inter at display size.

## Layout
- 12-column grid, 1240px max content width, 24px gutters (16px on mobile).
- **Hairline grid:** sections are separated by 1px lines, and bento tiles share borders (no gaps), as in a technical drawing.
- Corners are 10px on app windows and 6px on buttons. There are no pill-shaped cards and no heavily rounded blobs.
- Generous vertical rhythm: 160px section padding on desktop, 96px on mobile.
- Each section has a **FIG. label** (`FIG. 03 — PROCESS`) in mono at top-left, tying the page together like a spec sheet.

## Components
- **Buttons:** primary is lilac fill with black text, secondary is a 1px white-line outline. On hover, an arrow nudges 3px and the fill brightens. There are no shadows.
- **AppWindow:** macOS-style chrome (three dots, URL pill) and a sidebar. Tabs switch between Overview, Pipeline, Contacts and Tasks, all built on realistic sample data.
- **RunLog:** a timestamped list of steps that animate in one by one with a lilac "running" dot, ending with a success line ("Completed in 4.2s").
- **FlowCanvas:** an SVG node graph with named nodes and an approval diamond. A lilac pulse travels along the edges.
- **Bento:** tiles that share borders. Hovering a tile shows a lilac corner tick and moves the arrow.
- **Metric:** a big Bebas numeral with a mono caption and a footnote marker.

## Motion
- Reveal: 16px rise plus fade, 600ms, `cubic-bezier(.2,.7,.2,1)`, triggered once by IntersectionObserver.
- Product motion: the run log steps every ~700ms and the canvas pulse loops every 3.6s.
- Hover: 150–200ms transitions.
- All motion honours `prefers-reduced-motion`.

## Imagery
- No stock photos.
- People appear only on About, as real team photos. A typographic placeholder slot is used until the photos are supplied.
- Client logos appear only with permission. For now, case studies name only Homemade, which is already public on the current site.

## What we avoid
Purple gradient washes, glassmorphism everywhere, floating blobs, pill-shaped cards, emoji icons, "AI sparkle" iconography, carousels that hide content, and copy that could belong to any agency.
