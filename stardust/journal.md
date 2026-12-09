# Journal

## extract — bounded single capture (2026-12-09)
- Source: local file ~/Downloads/nsdde-homepage.html served at http://127.0.0.1:8790/ (bounded --single entry, slug `index`).
- 1/1 page captured live (playwright, 200). Census + cap-probe: content cap 1120px, fluid shell.
- Brand surface + current/design seeded; design-validate exit 0. No favicon on source.

## preserve-direction — verbatim promotion, empty register (2026-12-09)
- current/design promoted byte for byte to design/ (root DESIGN.md/PRODUCT.md symlinks, .hlxignore). direction.md written.
- Inconsistency register: empty — pure replica.
- Dynamics: 0 findings (static page, no JS); dynamic-features.md curated.

## recreate — index archetype authored (2026-12-09)
- stardust/prototypes/index-proposed.html + .css: clean semantic re-authoring, content verbatim, values lifted from source CSS + measured specs.
- Assets harvested as SVG files (logo, section drawing). Fonts: system stacks only, no substitution.
- source-spec compare exit 0 at 1440 and 360 (heights 2997/5743, 0 nodes off after matching the source logo flex-shrink at 360).

## source-fidelity-gate — index passes at 1440 and 360 (2026-12-09)
- iter1: nothing-lost 🟡 (hero drawing labels lost inside <img>) → SVG inlined. iter2/iter3: pixel 0.00%, failed only on the unrecorded/uncompared header contract → chrome-explore + chrome-compare (0 errors); decide extend; confirm round PASS at both widths.
- cap-probe PASS @2560; gate-all prototype tables 1 PASS each; motion: none on source, none implemented.

## handoff — deployed to EDS, one owner decision open (2026-12-09)
- Repo aemskunkworks/nsdde-replica (main), DA aemskunkworks/nsdde-replica: /index, /nav, /footer written, previewed, published. Media: nsdde/nsdde-logo.svg, nsdde/section-drawing.svg.
- Published gate pub2: pixel 0.08% @1440/@360, Δh 0, clipped 0, content-presence 0 missing. Remaining: nothing-lost 🟡 for the drawing labels (now inside the authored image). Accepting it is the owner's call — asked.

## handoff end — homepage gate PASS, inner pages live (2026-12-09)
- Owner accepted the hero drawing labels (stardust/replica/accepted.json, 8 entries). Published gate pub4 exit 0 at 1440 and 360: nothing-lost 0, clipped 0.
- Inner pages from _import live: /education, /credentials, two course pages, /my-learning (owner-supplied block; ALM sign-in integration pending, sample data until then).
