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
