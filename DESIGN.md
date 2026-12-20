# Cygnus Ventures design system

Direction **B: obsidian, champagne gold and ivory**, approved by Zain on 19 Dec 2026 (Stage 2 decision).
Everything here is taken from the company letterhead (`agency/uploads/Cygnus-Ventures-Letterhead.pdf`) and the real logo. Nothing is invented.

Tokens live in `app/globals.css` (`@theme static`). Use the utilities and component classes below. Do not write raw hex values or `font-family` outside the token block.

## Status

| Stage | Scope | State |
| --- | --- | --- |
| 3 | Tokens, header, footer, homepage | Built on `claude/project-thread-4xbe9m` |
| 3b | Commercial refinement (20 Dec brief): service names, pricing presentation, sample findings, process, softer radii, hero art without rings | Built, waiting for visual and commercial approval |
| 4 | Blog index, blog post, contact page, draft legal pages | Built, waiting for approval. Legacy `brand-*` aliases removed |
| 4b | Release-candidate fixes (20 Dec review): fail-closed preview flag, Brevo enquiry backend, copy commitments, article corrections, 200% text | Built, waiting for independent review |
| 5 | Independent review of the exported redesign; selective integration (pill buttons, gold link hover, letterhead report sheet, founder statement, overflow fixes) | Built on `claude/stage-5-design-integration`, waiting for review. See design/STAGE5-COMPARISON.md |

## Unpublished content (fails closed)

`IS_PREVIEW` in `lib/site.ts` is true only when `VERCEL_ENV=preview` (Vercel preview deployments) or `SHOW_UNPUBLISHED=1` (local testing). Everything else, including production and a plain local build, hides unpublished work:

- Draft blog posts (`draft: true`): excluded from `/blog`, the homepage, `sitemap.xml`, `rss.xml`, the post route and its Open Graph image (all 404).
- `/privacy`, `/terms` (draft legal pages, also noindex) and their footer links: 404 in production.
- `/preview/hero-art`: 404 in production.
- Prices: `SHOW_PRICES` is preview or `PUBLISH_PRICES=1`. Production shows "Fixed fee" and "Monthly fee" until `PUBLISH_PRICES=1` is set and the site is rebuilt. JSON-LD prices follow the same flag.
- Founder statement (About section): `SHOW_FOUNDER_STATEMENT` is preview or `PUBLISH_FOUNDER_STATEMENT=1`. Production shows the founder card with the photograph, name and title only, until Zain approves the statement and the flag is set. The text lives in `FOUNDER_STATEMENT` in `lib/site.ts`.

robots.txt is not used as access control. Tested with `/tmp`-style scripts against production, preview and PUBLISH_PRICES builds (see design/REMEDIATION.md).

Registration numbers (SECP Inc. No. 0333221, NTN I879902) are not on the site at all.

## Enquiry form

`components/EnquiryForm.tsx` posts to `app/api/enquiry/route.ts`, which sends one notification email to contact@cygnusventures.dev through Brevo's transactional API (`POST https://api.brevo.com/v3/smtp/email`).

- From: `Cygnus Ventures website <contact@cygnusventures.dev>`; Reply-To: the visitor; To: contact@cygnusventures.dev. No email is sent to the visitor, so the form cannot be used to mail third parties. No new addresses.
- Validation (shared `lib/enquiry.ts`, run in the browser and again on the server): required name, email, engagement; length limits; domain must be a bare hostname; control characters stripped (no header injection).
- Spam and abuse: hidden honeypot field, minimum 3 s on the page, same-origin check, 16 KB body limit, per-IP 5 per 10 minutes and 60 per 10 minutes per instance. In-memory limits are per serverless instance; add a Vercel Firewall rate-limit rule on `/api/enquiry` for a durable limit.
- Submitted domains are never scanned or fetched.
- States: field errors with `aria-invalid` and an error summary that takes focus; "Sending…" with the button disabled while the request runs; success message only after Brevo returns a messageId; distinct messages for rate limiting, not configured and send failure.
- Without JavaScript the browser posts the form and the server redirects (303) to `/contact/sent` or `/contact/not-sent`.
- Environment variables are listed in `.env.example`. `BREVO_API_KEY` is required; without it the API answers 503 and the form tells visitors to email instead.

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
| `gold-wash` | #F0E3C6 | Link hover pill on ivory, paper and sand (gold-deep text on it 6.8:1) |
| `gold-wash-dark` | #2C261A | Link hover pill on obsidian (gold-pale text on it 8.7:1) |
| `error` | #9A2E1F | Form error text and invalid-field outline (7.4:1 on paper) |
| `chip-line` | #9A7B45 | Outline of `.link-chip` (3.9:1 on paper, 3.6:1 on ivory, so the pill is visible without colour vision) |
| `line`, `line-strong` | #E4DCCB, #CFC2A6 | Borders on light |
| `line-dark`, `line-dark-strong` | #2E2A22, #5A4E36 | Borders on dark |

Contrast rule: text must meet WCAG AA. Gold #B29255 is never body text on ivory; use `gold-ink`. axe-core reported 0 violations on the homepage at 390 and 1440 px.

## Type

| Role | Face | Class |
| --- | --- | --- |
| Display and headings | Cormorant Garamond 500/600 | `.type-display` (clamp 2.375 to 4.5rem), `.type-h2`, `.type-h3` |
| Pull quote | Cormorant Garamond 500 italic | `.pull-quote` (clamp 1.5 to 2rem), founder statement only |
| Body and UI | Inter | default `font-sans`, `.type-lede` |
| Wordmark | Montserrat 600, tracked | `.wordmark` (letterhead wordmark) |
| Technical lists | Geist Mono | `font-mono`, review check list and sample finding only |

All four load through `next/font/google` in `lib/fonts.ts`. Never use `font-[var(--x)]`: Tailwind v4 compiles that to `font-weight`, which is why Syne never rendered on the old site. Use `font-display`, `font-sans`, `font-mono`.

## Radius (Zain's spec, revised 20 Dec 2026; Stage 5: all buttons are pills)

| Token / class | Size | Use |
| --- | --- | --- |
| `rounded-control` / `.btn` / `.btn-lg` | 50% of height (9999px) | Every button, the header CTA, link hover pills, menu items, the skip link |
| `rounded-input` / `.field` | 20px (42% of 48px) | Inputs, selects, textarea |
| `rounded-menu` | 20px | Icon containers, dropdown menu |
| `rounded-ui-sm` | 10px | Tags, notices, small chips (about 40% of 28px) |
| `rounded-card` / `.card` | 28px | Blog, info, FAQ cards |
| `rounded-card-lg` / `.card-lg` | 32px | Service and pricing cards |
| `rounded-panel` / `.panel` | 38px | Featured Sprint panel, CTA panels |

Rounded cards are a deliberate brand choice. Buttons and link pills are fully round (50% of their height); inputs stay at about 42% so a field never reads as a button. Focus rings follow each element's own radius.

## Spacing and layout

- Container: `.container-site`, max 72rem, side padding `--spacing-gutter` (20 to 32px).
- Section rhythm: `py-section` (clamp 3.5 to 6.5rem).
- Header: `min-h-header` (4rem, in rem so it grows with large system text). `scroll-padding-top` keeps anchors clear of the sticky header.
- `overflow-x: clip` on `html` and `body` stays as a safety net, but nothing may rely on it: the page is tested with the clip switched off (see the checklist).
- A `.grid` with no `grid-cols-*` utility gets one `minmax(0, 1fr)` track (globals.css), so a long word cannot stretch a column past the screen. Multi-column grids use `minmax(0, …)` tracks.
- `body` has `overflow-wrap: break-word` (long email addresses and variable names wrap). Headings, buttons, tags and the register table use `overflow-wrap: anywhere`, which only breaks a word when it cannot fit its line, as with 200% text on a phone.

## Components

- `.btn` with `.btn-gold`, `.btn-dark`, `.btn-outline`, `.btn-outline-dark`, `.btn-compact`, `.btn-lg`. 44px minimum height (48px large), full pill, colour transitions only.
- Links have no underline. `.link-wash`: standalone links (header nav, footer, "See all contact options", "All insights", secondary service links). A light gold pill appears behind the link on hover; on obsidian it uses `gold-wash-dark` and gold-pale text. A negative inline margin keeps the text aligned with its column. `.link-wash-quiet` drops the weight to 400 (footer lists).
- `.link-chip`: a link that sits inside a sentence (enquiry form notes, the not-sent page). Without an underline it needs a cue that does not rely on colour alone (WCAG 1.4.1), so it is a small outlined pill that fills with gold on hover.
- Two places keep an underline on purpose: article body links (`.post-content a`) and the links in the form's error summary. Both are links inside running text where an outline pill would break reading; the underline is the accessible cue.
- `.gold-rule`: the letterhead rule (hairline, gold diamond, hairline); `.gold-rule-start` puts the diamond first. Used on the sample report, the founder statement and under the footer wordmark. Do not add it as decoration elsewhere.
- `.report-stack` / `.report-sheet`: the sample finding printed on letterhead (logo, wordmark, gold rule, a second sheet peeking out beneath, a footer line). The second sheet sits inside the first sheet's width, so nothing extends past the column.
- `.pull-quote`: the founder statement. The founder card is obsidian with the genuine photograph (`/founder-image.png` through `next/image`), never a monogram.
- `.card`, `.card-interactive`, `.card-dark`, `.panel`. Subtle border, restrained shadow, hover changes border and shadow only, no movement.
- `.tag`, `.tag-dark`, `.label-gold`, `.ticks`, `.diamond` (letterhead diamond bullet).
- `SiteHeader`: obsidian sticky bar with four links, Services (`/#services`), Insights (`/blog`), About (`/#about`) and Contact (`/contact`), plus the "Get Started" CTA to `/contact`. Native `<details>` mobile menu (works without JS; JS adds Escape, outside click and link-click closing). Breakpoints are container queries in rem (`@min-[52rem]` full nav, `@min-[30rem]` wordmark, `@min-[16.5rem]` header CTA), so enlarged text switches to the menu instead of overflowing. The CTA is visible at every width at normal text sizes; it moves into the menu only when enlarged text would wrap the sticky header onto two lines (320px at 130% text and above).
- `SiteFooter`: obsidian; one column, two from a 36rem container, five from 72rem (rem container queries, so enlarged text stacks the columns instead of squeezing them). Links use `.link-wash`. Draft legal links show on preview links only. No registration numbers and no personal social accounts without Zain's approval.
- `.field`, `.field-label`, `.field-hint`: 48px form fields (see "Enquiry form" above).
- `LogoMark` (`components/Brand.tsx`): the genuine mark, vectorised from `public/logo.png` with potrace (99.8% pixel match). Used in the header, footer and hero. Static copy at `public/brand/cygnus-mark.svg`.
- `Constellation` (`components/Brand.tsx`): traced from the letterhead's Cygnus constellation (Deneb, Sadr, Albireo and the two wing stars). Fine gold lines, no rings, disc or hatching. Do not replace it with a generic globe or a made-up star pattern.
- `HeroArt`: three reviewed treatments (a constellation, b logo, c logo with constellation). The homepage uses **b**, the gold mark over the letterhead diamond rule, chosen for clearest brand identity and the calmest composition. It is hidden below 768px so the hero stays short and the CTA stays in the first screen; the header already carries the mark on phones.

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
- Commitments (approved 20 Dec): mutual NDA on request on mutually agreed terms; temporary access revoked at handover with written confirmation; scheduled handover walkthrough; confidential handling subject to contractual and legal obligations. No same-day response promises: use "Available during US and EU business hours". The review returns "up to three prioritised, verified findings"; never manufacture findings.
- Service names: Complimentary External Security Review, Security Readiness Sprint, Continuous Security Advisory. Never "mini-audit" in customer-facing copy (`#mini-audit` survives only as an anchor alias).
- The complimentary review is passive public checks only. Never call it a penetration test, compliance audit or certification.
- Sample findings are illustrative and labelled so. Use `example-saas.com`, never a real company.
- No "most popular" labels, discounts, urgency, client counts or guaranteed outcomes.
- Registration numbers (SECP Inc. No. 0333221, NTN I879902, letter I) are on the letterhead but not on the site. Ask Zain before publishing them.
- Off-niche blog content is flagged for editorial review, not silently rewritten.
- The founder statement is Zain's own statement, attributed to him, never presented as a client testimonial. It stays behind `PUBLISH_FOUNDER_STATEMENT` until he approves the wording. No client quotes without the client's written permission.
- Navigation label "Insights" is the blog (`/blog`).

## Verification checklist (run before any merge)

Widths 320, 360, 390, 430, 768, 1024, 1440 on every page; 130% and 200% root font at the same widths plus 1280; no horizontal overflow **with `overflow-x: clip` switched off** (element boxes and text ranges); header one line; header CTA visible; JS off shows all content; reduced motion; keyboard tab order and menu; 44px targets; axe 0 violations (WCAG 2.2 AA and best practice); enquiry API battery; production build passes the exclusion checks; `npm run build` and `npm run lint` clean, no CSS warnings.
