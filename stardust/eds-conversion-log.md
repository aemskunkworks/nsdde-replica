# EDS conversion log — NSDDE homepage (replica)

## Blocks and decode tiers
| Section | Model | Tier |
|---|---|---|
| Header | `/nav` document (brand section, link list) → `blocks/header` | template-slotted; no menu toggle (header contract: 0 controls) |
| Hero | `hero` block (eyebrow, h1, lede, primary CTA, drawing) | template-slotted |
| Clause 1, 2, 4 | section head as default content + `cards` block (`tier` variant for clause 2) | reconstructive (one row per card) |
| Clause 3, 5 | `columns` block: prose cell + quote cell (last paragraph = citation) | template-slotted |
| Alternating white bands | section-metadata `style: alt` | — |
| Footer | `/footer` document (main band, disclaimer band) → `blocks/footer` | template-slotted |

## Decisions
- No web fonts (system stacks): boilerplate Roboto files and `fonts.css` faces removed.
- No favicon on source: boilerplate `favicon.ico` removed rather than shipping a default icon (WARNING: the site serves no favicon, same as the source).
- Hero: `.hero p` in the source outranks the eyebrow/button sizes, so eyebrow, lede and CTA all render at 1.15rem (caught by block-roundtrip ROLE SWAP).
- The source logo flex-shrinks to 16px at 360 — replicated (`min-width: 0`).
- The header block has no `.header-wrapper` in EDS: the bottom rule lives on `header .header` (published gate offset −1px at y=72, fixed).
- Hero drawing is an authored DA image (pure-vector SVG, 1.6 KB); its SVG text labels are no longer DOM text — open owner decision (see journal).

## Gates
- block-roundtrip (whole page, --ew): 0 structural 🔴; EW editable 48/48.
- davids-model-lint: PASS (0 🔴; 🟡 D1 on cards — justified: repeating units; 🟡 D4 SVG media — verified pure-vector).
- Published origin (main--nsdde-replica--aemskunkworks.aem.page), pub2: pixel 0.08% @1440 and @360, Δh 0, clipped 0, content-presence missing/hidden 0; content-diff nothing-lost 🟡 1 (drawing labels) pending owner decision.

## Inner pages from _import/content (2026-12-09)
- Deployed + published: /education, /credentials, /education/load-bearing-crust-fundamentals, /education/licensed-deep-dish-line-cook-exam-prep. Not uploaded: index (live homepage kept), nav and footer (live documents match the mock: logo + wordmark, three links, no sign-in button; footer carries the disclaimer). /my-learning held until blocks/my-learning/my-learning.js is supplied.
- New blocks: `table`, `accordion` (AEM Block Collection markup, adapted to MOVE authored nodes — no innerHTML re-parse).
- Content change: the course pages nested a `table` block in a `columns` cell (D2 🔴). Course facts re-authored as `<li><strong>Label</strong> value</li>` in the same cell, styled like the table block; the table's "Detail | (empty)" header row was dropped.
- cards: bold-paragraph titles supported (runtime button classes removed from the title link); section labels marked by the block (`.eyebrow`), replacing the global default-content `p` rule.
- Adjacent paper sections drop their second top padding; homepage re-gated at 1440: pixel 0.08 %, Δh 0.
- /my-learning: previewed only (not published). blocks/my-learning/my-learning.js supplied by the owner (one line wrapped for max-len); my-learning.css written with tokens. Signed-out render = the block's sample data + "Sample courses shown" note. Page opens with a default-content h1, so styles.css gives that section the inner-hero band. 360px overflow sweep: every page scrollWidth = 360.
