# What makes a website feel designed, not generated

Research for the AutoFlow Studio redesign, 9 December 2026.

**How this was done.** Sites marked **(live)** were opened in a browser at 1440×900 today, scrolled, and looked at section by section. Sites marked **(memory)** were not opened today: their sites are heavy WebGL pieces or were blocked by region and consent pop-ups, so the notes come from earlier familiarity with them and should be read as such.

---

## 1. Sites researched

### Software and technology

| Site | What it does that a generator wouldn't |
|---|---|
| **Linear** (live) | The hero is mostly empty black. The page earns attention with one real product screenshot, shown large and with nothing around it. Headlines run as one sentence in two tones: white for the claim, grey for the explanation ("A new species of product tool. *Purpose-built for…*"). There's one typeface, the hierarchy comes from weight and colour, and there is no gradient on the type. |
| **Stripe** (live) | The headline is left-aligned and runs long. Body-size copy sits inside the headline as grey text. Product visuals are **real UI at real scale**: a terminal, a checkout, a dashboard, each cropped like a photo. The only expressive gesture is the one gradient "wave", and it is used once. |
| **Vercel** (live) | One object (the triangle) in a dark field. The hero has three short labelled lines on the right ("For coding agents / To ship apps…"), set in small type like a spec. The rest of the page is real screenshots of real customers' products. |
| **Oxide Computer** (live) | This is the closest reference for "engineering first". It shows photographs of the **actual machine**, a real terminal prompt, mono labels, hairline rules and a green that only appears where the hardware has green LEDs. Colour comes from the product, not from the theme. |
| **Apple, product pages** (live, partly) | One idea per screen. Very large type with very short lines. Motion is tied to the product: it rotates, opens and reveals something. The footnotes are typeset with as much care as the hero. |
| **Arc** (live) | The current page is a farewell letter: a serif headline, handwritten signatures as texture, then a plain timeline. It is a reminder that tone of voice is a design decision. |
| **Nothing** (live, consent-gated) | Dot-matrix type is used as **identity**, not decoration: you recognise a Nothing page from the type alone. Everything is monochrome and the red only appears on the product. |

### Industrial design, type, architecture and studios

| Site | What it does |
|---|---|
| **Teenage Engineering** (live) | The page is a grid of soft white physical objects, with numbers in the corners like a parts catalogue. There is no gradient and no glow. The objects are the art direction, and the **index numbers** are the identity. |
| **Pentagram** (live) | The work is the interface. Full-bleed images and huge custom type sit on top of each project. The chrome is a black nav bar and one sentence ("We design *Everything* for *Everyone*") whose words are dropdowns. |
| **Klim Type Foundry** (live) | It shows one object at a time, full screen, on a flat, saturated field. The navigation is a single black line, and the scrubber at the bottom is the only interaction. |
| **Snøhetta** (live) | Architecture practice. Photographs are set in an uneven horizontal strip, so the crops differ in size, and the captions sit under the images in small type. The mission sentence is set as the headline in sentence case. |
| **Locomotive** (live) | Big serif lowercase titles split by hairline rules. Project names are typeset like a table of contents, and the motion is smooth scroll rather than effects. |
| **Studio Freight** (live) | A loose scatter of real project thumbnails around one serif line. The asymmetry is deliberate and every thumbnail is real work. Mono metadata sits in the corners: "01 / 11", the time, the city. |
| **Aesop** (memory: region gate) | Warm, restrained and literary. Long-form copy is set like a book, and photography of shops and materials carries the mood. |
| **Resn, Active Theory** (memory) | These are spectacle studios: WebGL worlds, but each world **is the concept** of the campaign it promotes. The lesson is not "add 3D". It is that their 3D always depicts a specific idea and never a generic "network". |

---

## 2. What these sites have in common

1. **One idea per screen.** Each section says one thing and shows one thing. Composition is mostly about what's left out.
2. **Real material.** They show the real product, real work, real photographs and real hardware. Even the decoration is made of the product (Oxide's LEDs, Nothing's dot-matrix, Teenage Engineering's objects).
3. **Typography does the hierarchy.** Most use one or two families, with contrast from size, weight and *colour of text* (black / grey) rather than from boxes, badges and gradients. Headlines are often sentence case and set as **full sentences**.
4. **A system of small marks.** Index numbers, figure captions, coordinates, dates, mono labels. These details make a page recognisable without its logo: Teenage Engineering's part numbers, Studio Freight's "01 / 11", Oxide's mono specs.
5. **Asymmetry with a grid underneath.** Content hangs off a strict column grid but rarely sits centred. Images bleed off one edge, and columns are unequal (7/5, 8/4).
6. **Restraint with colour.** There is usually one accent, used for one job. White space and black text do the rest.
7. **Motion that belongs to an object.** Things move because the product does something: a window opens, a value updates, a row gets completed. Nothing floats on its own. Reveals are short (200–400 ms) and happen once.
8. **Imperfection on purpose.** An uneven photo strip, a handwritten signature, a crop that cuts off a word. These are choices a template wouldn't make.
9. **The footer and the small print are designed too.** Care is consistent all the way down.

---

## 3. Patterns that read as "AI-generated" in 2026

| Pattern | Why it reads as generated |
|---|---|
| **Hub-and-spoke diagrams**: a logo in the middle, floating labelled cards around it, curved lines and dots between them | It's the default answer to "show an ecosystem". It carries no information: any company could put its logo in the middle. |
| **Purple radial glows**, blurred blobs and a dotted grid fading under the hero | It's a "tech" mood with nothing behind it. It is the single most common generator background. |
| **Converging line fields** ("rays", stacked bezier curves) behind CTAs | Same as above. It's decoration standing in for an idea. |
| **Every heading split into two colours**, with line two in the accent colour | Once is emphasis; on every section it becomes a template tic. |
| **Uppercase condensed headlines everywhere** | It shouts at the same volume all the way down the page, so nothing stands out. |
| **Everything fades and slides up 12 px on scroll** | It's uniform, and it says "website builder". The reader waits for content that is already there. |
| **Rounded card grids** (3 or 4 equal cards, icon, title, two lines) | This is the default component, and it usually hides the fact that there was no layout decision. |
| **Fake charts**: bars with invented heights, a sparkline going up and to the right | It's data-shaped decoration, and readers increasingly spot it. |
| **Floating dashboard fragments**: skeleton cards and grey bars standing in for UI | It's an interface with nothing in it. |
| **Pulse dots and particles travelling along lines** | This is motion without a message. |
| **Purple box-shadows under white cards** | Tinted glow is used as a substitute for real depth. |

---

## 4. What AutoFlow should adopt

- **The drawing sheet as identity.** AutoFlow is an engineering studio, so pages should look *specified*. That means a title-block row at the top of every page (sheet number, title, revision date), figure numbers on visuals ("Fig. 2 — lead-flow, example run"), hairline rules and mono annotations. You could recognise this without the logo.
- **Real software, annotated.** Show the actual CRM and the actual run logs, and point at real things with numbered callouts, the way an industrial designer annotates a product drawing. This replaces imaginary ecosystems.
- **Typography with two voices.** Use a big, tight Inter for headlines in sentence case, with the grey continuation pattern for the explanatory half, and a mono voice for labels, numbers and annotations. Keep Bebas Neue for the wordmark and the big figures (€80K+, −70%), where its condensed form is functional.
- **Lilac as a highlighter.** Lilac becomes a *marker*: a flat band behind black words, like a highlighter pen on a printout. Use it once per hero, and as the one coloured element in a figure. Flat lilac fields are used rarely, as a deliberate block, never as a gradient.
- **White first, black for weight.** Most of the page is white. Black is reserved for the places where the product lives (the app, the terminal, the run log) and for the final call to action.
- **Motion with a cause.** Motion should show a lead moving through a pipeline, a task getting struck through as it's automated, or a callout drawn to the thing it labels. It plays once, in under a second, and stops.
- **Tables, ledgers, specs.** Engineering firms communicate in tables. Use typeset ledgers (task, hours, status) instead of card grids.

## 5. What AutoFlow should eliminate

- The 3D hub-and-spoke hero (central logo, floating cards, lines, dots, lighting) on the homepage and Solutions.
- The "seven tools around a hub" problem diagram.
- The "AI agent in the middle with six pulsing edges" studio diagram.
- Fake bar charts and skeleton dashboard cards in "What we build".
- All radial glows, the dotted backgrounds and the converging line field behind the CTA.
- Lilac gradient section backgrounds, and purple-tinted shadows.
- The fade-and-slide-up on every block. Keep reveals only where they carry meaning.
- Two-colour uppercase headings on every section.
- Big rounded "step cards" with giant ghost numbers.
