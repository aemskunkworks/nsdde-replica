---
name: "National Society for Deep-Dish Engineering"
colors:
  background: "#f7f3ea"
  surface: "#ffffff"
  text: "#1c2530"
  primary: "#1f3a5f"
  primary-deep: "#142842"
  accent: "#c8102e"
  secondary: "#c99a3b"
  muted: "#55606e"
  border: "#d8d2c4"
  hero-text: "#e8eef6"
  footer-text: "#c9d3e0"
typography:
  h1:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "54.4px"
    fontWeight: 700
    lineHeight: 1.2
  h2:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "30.4px"
    fontWeight: 700
    lineHeight: 1.2
  h3:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "19.2px"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "\"Helvetica Neue\", Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  primary: "4px"
spacing:
  "12": "12px"
  "24": "24px"
  "40": "40px"
  "64": "64px"
  "72": "72px"
  section: "64px"
  gap: "24px"
---

# National Society for Deep-Dish Engineering

Descriptive record of the current site (captured 2026-12-09 from the source served at `http://127.0.0.1:8790/`). Every value cites `stardust/current/_computed-styles.json` or `_brand-extraction.json`.

## Overview

A "standards body" look: a blueprint-navy engineering drawing aesthetic set on warm off-white paper. The page reads like a standards document: monospace clause eyebrows ("Clause 1 · Purpose"), serif headings and ruled cards. One accent (tomato red) carries the call to action and clause labels; a crust gold marks the credential tier and the hero eyebrow.

## Colors

- **Paper** `#f7f3ea`: the page background and the card fill inside white sections.
- **Surface** `#ffffff`: the header, alternating sections and cards on paper.
- **Blueprint** `#1f3a5f`: headings, links, the hero field and the card top rule; **Blueprint deep** `#142842` is the footer.
- **Tomato** `#c8102e`: the primary button, clause eyebrows and the blockquote rule.
- **Crust** `#c99a3b`: the credential-tier rule and the hero eyebrow.
- **Ink** `#1c2530` body text; **Muted** `#55606e` meta and citations; **Line** `#d8d2c4` borders.

## Typography

Georgia for h1–h3 (h1 `clamp(2.2rem, 5vw, 3.4rem)`, white on the hero; h2 1.9rem; h3 1.2rem; all 700, line-height 1.2). Helvetica Neue / Arial for body at 17px / 1.6. A monospace stack for the clause eyebrows (0.8rem, uppercase, 0.06em tracking), credential post-nominals and citations. No web fonts: every family is a system stack.

## Layout

Content is capped at 1120px with 24px gutters (`stardust/replica/sizing.json`). Sections pad 64px vertically; the hero pads 72px. Grids: a 1.1fr/0.9fr hero split, three-column card grids with a 24px gap, two-column 1fr/1fr splits with a 40px gap. Everything collapses to one column at 820px and below.

## Components

- **Button**: tomato fill, white 700 text, 12px 22px padding, 4px radius. The secondary variant is transparent with a 2px blueprint border.
- **Card**: white (paper inside `.alt` sections), 1px line border, 4px blueprint top rule, 24px padding; the tier variant has a crust top rule.
- **Blockquote**: serif 1.1rem on paper, a 4px tomato left rule and a monospace citation.
- **Header**: white with a bottom line; an inline-SVG roundel logo plus the serif wordmark, and three bold nav links.
- **Footer**: blueprint-deep, light text, with a ruled disclaimer line.

## Motion

None observed: no transitions, animations or hover states captured.
