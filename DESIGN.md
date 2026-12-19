# Cygnus Ventures design system

Direction **B: obsidian, champagne gold and ivory**, approved by Zain on 19 Dec 2026 (Stage 2 decision).
Everything here is taken from the company letterhead (`agency/uploads/Cygnus-Ventures-Letterhead.pdf`) and the real logo. Nothing is invented.

Tokens live in `app/globals.css` (`@theme static`). Use the utilities and component classes below. Do not write raw hex values or `font-family` outside the token block.

## Status

| Stage | Scope | State |
| --- | --- | --- |
| 3 | Tokens, header, footer, homepage | Built on `claude/project-thread-4xbe9m`, waiting for approval |
| 4 | Blog index, blog posts, contact, legal pages | Not started. Blog still uses the legacy `brand-*` aliases, which now map to B colours |
| 5 | Independent review | Not started |

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `obsidian` | #0B0B0B | Header, hero, footer, dark panels |
| `obsidian-raised` | #141414 | Raised surface on dark |
| `ivory` | #F7F3EA | Page background |
| `paper` | #FFFDF8 | Cards, menu panel |
| `sand` | #EFE9DC | Alternate section band |
| `ink` | #0B0B0B | Body text on light |
| `slate` | #3F434E | Secondary text on light (letterhead slate) |
| `mist` | #B6B0A6 | Secondary text on dark |
| `gold` | #B29255 | Primary buttons, rules, constellation (letterhead gold) |
| `gold-light` / `gold-pale` | #C9AE78 / #D9C39A | Hover, labels and focus ring on dark |
| `gold-ink` | #7A5F32 | Gold text on light. The letterhead label gold #886D3F fails AA on ivory, so it is darkened |
| `gold-deep` | #5E4824 | Pressed and hover on light |
| `line`, `line-strong` | #E4DCCB, #CFC2A6 | Borders on light |
| `line-dark`, `line-dark-strong` | #2E2A22, #5A4E36 | Borders on dark |

Contrast rule: text must meet WCAG AA. Gold #B29255 is never body text on ivory; use `gold-ink`. axe-core reported 0 violations on the homepage at 390 and 1440 px.

## Type

| Role | Face | Class |
| --- | --- | --- |
| Display and headings | Cormorant Garamond 500/600 | `.type-display` (clamp 2.375 to 4.5rem), `.type-h2`, `.type-h3` |
| Body and UI | Inter | default `font-sans`, `.type-lede` |
| Wordmark | Montserrat 600, tracked | `.wordmark` (letterhead wordmark) |
| Technical lists | Geist Mono | `font-mono`, mini-audit check list only |

All four load through `next/font/google` in `lib/fonts.ts`. Never use `font-[var(--x)]`: Tailwind v4 compiles that to `font-weight`, which is why Syne never rendered on the old site. Use `font-display`, `font-sans`, `font-mono`.

## Radius (Zain's spec)

| Token | Size | Use |
| --- | --- | --- |
| `rounded-ui-sm` | 8px | Tags, small elements |
| `rounded-control` | 12px | Buttons, inputs |
| `rounded-menu` | 16px | Icon containers, menus |
| `rounded-card` | 24px | Service and blog cards |
| `rounded-panel` | 32px | Featured and CTA panels |

Rounded cards are a deliberate brand choice. No pill buttons.

## Spacing and layout

- Container: `.container-site`, max 72rem, side padding `--spacing-gutter` (20 to 32px).
- Section rhythm: `py-section` (clamp 3.5 to 6.5rem).
- Header: `min-h-header` (4rem, in rem so it grows with large system text). `scroll-padding-top` keeps anchors clear of the sticky header.
- `overflow-x: clip` on `html` and `body`. Grids with images use `minmax(0, 1fr)`.

## Components

- `.btn` with `.btn-gold`, `.btn-dark`, `.btn-outline`, `.btn-outline-dark`, `.btn-compact`. 44px minimum height, 12px radius, colour transitions only.
- `.card`, `.card-interactive`, `.card-dark`, `.panel`. Subtle border, restrained shadow, hover changes border and shadow only, no movement.
- `.tag`, `.tag-dark`, `.label-gold`, `.ticks`, `.diamond` (letterhead diamond bullet).
- `SiteHeader`: obsidian sticky bar, one-line CTA, native `<details>` mobile menu below `lg` (works without JS; JS adds Escape, outside click and link-click closing).
- `SiteFooter`: obsidian, five columns at `lg`, two below. Legal links return only once approved legal pages exist.
- `Constellation` / `Orbit` (`components/Constellation.tsx`): traced from the letterhead's Cygnus constellation (Deneb, Sadr, Albireo and the two wing stars). Do not replace it with a generic globe or a made-up star pattern.

## Logo

Transparent marks in `public/brand/cygnus-mark-{white,ink,obsidian}.png`, made from `public/Cygnus_Ventures_Logo-2.png` (white tile removed). Use the white mark on obsidian, the ink mark on ivory.

## Motion and states

- `:focus-visible` shows a 2px ring instantly. `.on-dark` switches the ring to `gold-pale`.
- Only colour, border and shadow transitions. Never `transition: all`; never animate size or position.
- `prefers-reduced-motion: reduce` turns transitions and animations off.
- Content is visible without JavaScript. The `html.js` class is set by an inline script and is the only hook for JS-dependent styling.

## Hallmark waivers

- 54/67: tracked uppercase gold labels in the footer, a letterhead element approved with B.
- 58: the hero headline is the company one-liner, kept verbatim.

Impeccable was not available in the cloud session; Hallmark was used as guidance only. Zain's brand preferences override both.

## Content rules

- Never invent clients, testimonials, certifications, statistics or results.
- Registration numbers (SECP Inc. No., NTN) are on the letterhead but not on the site. Ask Zain before publishing them.
- Off-niche blog content is flagged for editorial review, not silently rewritten.

## Verification checklist (run before any merge)

Widths 320, 360, 390, 430, 768, 1024, 1440; 360x640 at 130% root font; no horizontal overflow; header one line; JS off shows all content; reduced motion; keyboard tab order and menu; 44px targets; axe 0 violations; `npm run build` and `npm run lint` clean.
