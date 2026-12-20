# Remediation register

Status of every finding raised since the Stage 1 audit. "Verified" means checked in a rendered browser (Playwright, Chromium, axe-core 4.14.1) on a local production build, not read from CSS.

## Stage 1 and 2 foundation defects (still holding, re-verified 20 Dec 2026)

| # | Finding | Status | Evidence |
| --- | --- | --- | --- |
| F1 | Headings rendered in Inter, not the display face (`font-[var()]` compiled to font-weight) | Fixed | h1 computes to Cormorant Garamond at 320 to 1440 px |
| F2 | Header 81 to 97 px on phones, CTA wrapping to 2 to 3 lines | Fixed | Header 65 px, CTA on one line at all widths; 84 px at 130% text |
| F3 | No mobile navigation | Fixed | Native `<details>` menu, 6 links at 44 px, Escape closes and returns focus |
| F4 | Nav collision at 768 px | Fixed | 0 header overlaps at all widths |
| F5 | 40 reveal blocks hidden without JavaScript | Fixed | JS off: 0 hidden text nodes on every page |
| F6 | Reduced motion ignored | Fixed | 0 running animations with `prefers-reduced-motion: reduce` |
| F7 | Anchors hidden under the sticky header | Fixed | `#services` and legacy `#mini-audit` land 88 px down, header ends at 65 |
| F8 | Primary CTA below the fold at 360x640 | Fixed | CTA bottom 517 px at 360x640 |
| F9 | Decorative numerals failing contrast | Fixed | axe 0 violations |
| F10 | Horizontal overflow | Fixed | 0 px at 320 to 1440 on every page |

## 20 December brief

| # | Item | Status | Evidence |
| --- | --- | --- | --- |
| C1 | "Mini-audit" in customer-facing copy | Fixed | No occurrences in app, components, lib, metadata, structured data or mailto subjects |
| C2 | Service names and CTA labels | Done | Complimentary External Security Review, Security Readiness Sprint, Continuous Security Advisory; header CTA "Get Started" |
| C3 | Softer radii | Done | Header CTA fully round; buttons 20 px; inputs 20 px; menus 20 px; cards 28/32 px; panels 38 px. Checked in screenshots |
| C4 | Orbit rings, disc and hatching around the constellation | Removed | Three alternatives at `/preview/hero-art`; homepage uses B (logo) |
| C5 | Pricing presentation | Done, preview only | Prices show on preview links only; production shows "Fixed fee" / "Monthly fee" |
| C6 | Direct path to a paid consultation | Done | "Already know what you need?" box in Services, contact page route, FAQ answer |
| C7 | Illustrative sample finding with prioritisation | Done | `#sample`, labelled "Illustrative example, not from a client engagement" |
| C8 | Engagement process and buyer concerns | Done | `#how-it-works` (4 steps), FAQ covers access, duration, deliverables, confidentiality, limits |
| C9 | Blog and post pages on legacy purple styles | Fixed | Restyled with B tokens; legacy aliases deleted |
| C10 | Off-niche blog post ("clinics, law firms", WordPress) and "builds and secures websites" CTA | Rewritten | Post rewritten for SaaS buyers' reviews, still `draft: true`; CTA replaced |
| C11 | Legal pages missing | Drafted, unpublished | `/privacy`, `/terms` on preview links only, noindex, placeholders for unconfirmed terms |
| C12 | Founder photo shipped as a 2.2 MB PNG | Fixed | Served through `next/image`; header and footer logo now inline SVG |

## 20 December review (release-candidate fixes)

| # | Finding | Status | Evidence |
| --- | --- | --- | --- |
| R1 | `IS_PREVIEW` failed open when `VERCEL_ENV` was absent | Fixed | Now true only for `VERCEL_ENV=preview` or `SHOW_UNPUBLISHED=1`. Plain production build: 14 of 14 exclusion checks pass |
| R2 | Blog drafts used the same fail-open logic | Fixed | `showDrafts = IS_PREVIEW` |
| R3 | Draft post's Open Graph image served on production (found by the new test) | Fixed | `opengraph-image` returns 404 for hidden posts |
| R4 | Same-day response promises | Removed | "Available during US and EU business hours" on home and contact; no "same day" left in app, components or lib |
| R5 | Guaranteed three findings | Fixed | "Up to three prioritised, verified findings" in hero, services, contact, JSON-LD, article |
| R6 | Contact form had no real backend | Fixed | `/api/enquiry` via Brevo; tested against a local mock of the Brevo API (see below). Real delivery not yet tested |
| R7 | Header overflowed at 200% text | Fixed | rem container queries; no overflow at 640 and 1280 px with 200% text |
| R8 | Error summary links under 24 px (axe target-size) | Fixed | axe 0 in error, success, menu-open, not-sent, terms states |
| R9 | Article claims (CT, DMARC p=none, "most fixes under a day", three findings) | Corrected | Qualified wording and 8 references; still `draft: true` |

### Enquiry API tests (local, production build, mock Brevo server)

Valid JSON 200 and one Brevo request with sender, reply-to and subject correct; invalid fields 400 with per-field messages; name over 100 chars 400; honeypot and under-3-second submissions 200 with nothing sent; CR/LF in name neutralised; malformed JSON 400; 20 KB body 413; text/plain 415; foreign Origin 403; GET 405; 7 posts from one IP gave 200 x5 then 429 x2; no-JS post 303 to /contact/sent, invalid no-JS post 303 to /contact/not-sent?reason=invalid; Brevo 500 or unreachable 502 "send-failed"; no API key 503 "not-configured". Browser: error summary focused with aria-invalid fields, "Sending…" while in flight, success focused only after a 200.

## Stage 5: selective integration of the exported redesign (20 Dec 2026)

The exported zip and patch were reviewed against Stage 4 (PR #2 head eb29787) and not applied. Full comparison: design/STAGE5-COMPARISON.md (E1 to E18 are regressions in the export, none of which reached this branch). Only the visual improvements were ported by hand.

### Integrated

| # | Item | Status | Evidence |
| --- | --- | --- | --- |
| S1 | Fully rounded pill buttons | Done | Computed `border-radius: 9999px` on every `.btn`; 44 px tall (48 px large) |
| S2 | Gold hover wash instead of underlines | Done | `.link-wash`: hover background #F0E3C6 with gold-deep text (6.8:1), on obsidian #2C261A with gold-pale (8.7:1); `text-decoration: none`. Header nav, footer, standalone links |
| S3 | Links inside sentences | Done | `.link-chip`: outlined pill (#9A7B45, 3.9:1 on paper) so links stay identifiable without colour (WCAG 1.4.1). Underlines kept only in article body text and the form's error summary |
| S4 | Rounded inputs | Kept | 20 px radius on 48 px fields (42%); invalid fields now also show a red outline (#9A2E1F, 7.4:1) |
| S5 | Letterhead gold rule and diamond | Done | `.gold-rule` on the sample report, founder statement and footer |
| S6 | Sample finding as a letterhead report | Done | Logo, wordmark, gold rule, stacked second sheet, "Up to three prioritised, verified findings per review" |
| S7 | Founder statement | Done, preview only | Zain's text, attributed "Muhammad Zain, Founder & CEO, Cygnus Ventures", in an obsidian card with the genuine photograph. Hidden in production until `PUBLISH_FOUNDER_STATEMENT=1`; production shows the photograph, name and title. Placed inside About, so it adds no section |
| S8 | Navigation | Done | Services (`/#services`), Insights (`/blog`), About (`/#about`), Contact (`/contact`); all resolve in production (`/blog` shows "New articles are on the way" until a post is approved) |
| S9 | Header CTA | Kept | "Get Started" to `/contact`, visible at 320 to 1440 px |
| S10 | Terminology, pricing, offer order, artwork | Kept from Stage 4 | No "mini-audit", Sprint first, prices behind `PUBLISH_PRICES`, genuine logo hero, no disc or rings |

### Pre-existing Stage 4 defects fixed

| # | Finding | Status | Evidence |
| --- | --- | --- | --- |
| P1 | `npm run lint` failed (unescaped quotes in `components/LegalDraft.tsx`) | Fixed | eslint 0 problems |
| P2 | Overflow hidden by `overflow-x: clip`: +36 px on every page at 1280 px / 200% text (footer "Registration" label), up to +206 px at 360 px / 200% (long words in headings, tags, table, buttons, wordmark), +8 px on `/privacy` at 360 px / 130% | Fixed | Default `minmax(0, 1fr)` grid track, `overflow-wrap` rules, rem container-query footer. 0 px with the clip switched off (see tests) |
| P3 | Two CSS warnings on every build (`.font-[var()]` generated from this file's text) | Fixed | `@source not "../design"`; build output has no warnings |
| P4 | Sticky header wrapped to two lines (147 px) at 320 px / 130% text | Fixed | 84 px; the CTA moves into the menu only in this case |

### Tests (local production builds, Chromium, axe-core 4.11.3)

Three builds of this branch: production (no flags), preview (`SHOW_UNPUBLISHED=1`, as `VERCEL_ENV=preview` does) and production wired to a mock Brevo server. Fonts load from local copies of the same families because Google Fonts is unreachable from the build sandbox; nothing else differs.

| Check | Preview build | Production build |
| --- | --- | --- |
| `tsc --noEmit`, `eslint`, `next build` | Clean, no CSS warnings | Clean, no CSS warnings |
| Horizontal overflow with `overflow-x: clip` switched off, element boxes and text ranges, 320 / 360 / 390 / 430 / 768 / 1024 / 1440 px | 0 px on 8 pages (56 page-widths) | 0 px on 5 public pages (35 page-widths) |
| 130% and 200% text at the same widths plus 1280 px, clip off | 0 px (128 checks) | 0 px (80 checks) |
| Header | 65 px, one line, "Get Started" visible and fully round at all 7 widths; 84 px at 130%, 129 px at 200% | Same |
| axe-core, WCAG 2.0 to 2.2 AA and best practice, 390 and 1440 px | 0 violations (17 runs, including the open mobile menu) | 0 violations (11 runs) |
| JavaScript off | No text hidden that is visible with JS on, on any page; menu opens | Same |
| Reduced motion | 0 running animations | 0 |
| Keyboard menu | Enter opens, Tab reaches Services, Escape closes and returns focus | Same |
| Console errors | 0 (Vercel Analytics script 404 only exists off Vercel and is ignored) | 0 |

Content and exclusion checks over HTTP:

| Check | Production | Preview |
| --- | --- | --- |
| `/privacy`, `/terms`, `/preview/hero-art`, draft post and its Open Graph image | 404 | 200 |
| Draft post in sitemap, RSS, blog index | No | Yes |
| $2,500 on the page and in JSON-LD | No ("Fixed fee") | Yes |
| Founder statement and preview notices | No | Yes |
| Draft legal links in footer | No | Yes |
| "Mini-audit", registration numbers, personal X account, disc or rings markup, "three findings" guarantee | None | None |
| "Get Started" to `/contact`, Calendly link, JSON-LD (ProfessionalService and FAQPage) | Present | Present |

Enquiry: the API battery from Stage 4b passes 18/18 against a mock Brevo server (valid send with correct sender, reply-to, recipient and subject; per-field 400s; honeypot and under-3-second submissions accepted and dropped; CR/LF neutralised; malformed JSON 400; 20 KB 413; text/plain 415; foreign Origin 403; GET 405; 5 per IP then 429; no-JS 303 to `/contact/sent` and `/contact/not-sent?reason=invalid`; Brevo 500 gives 502 send-failed; no key gives 503 not-configured). In the browser at 390 and 1440 px: empty submit focuses the error summary and marks name and email `aria-invalid`; a valid submit shows "Sending…", then focuses the success message. Real delivery through Brevo is still untested (open item below).

Hover states measured in the browser: footer link rgb(44, 38, 26) pill with rgb(217, 195, 154) text; light link rgb(240, 227, 198) pill with rgb(94, 72, 36) text; both `border-radius: 9999px`, `text-decoration: none`.

## Open items needing Zain

- Add `BREVO_API_KEY` in Vercel (Preview first) and send a real test enquiry; confirm it arrives in the inbox and that Reply-To works. Until then real delivery is untested.
- Confirm contact@cygnusventures.dev is a verified sender / authenticated domain in Brevo.
- Add a Vercel Firewall rate-limit rule for `/api/enquiry` (the in-code limit is per instance).
- Final price approval, then set `PUBLISH_PRICES=1` in Production.
- Legal pages need qualified legal review (governing law, liability, final retention and payment wording). Service-provider list not verified against live DNS/config from this session.
- Editorial approval of the article; external reference links were not fetched from this session.
- Whether to publish the registration numbers.
- Approve or edit the founder statement, then set `PUBLISH_FOUNDER_STATEMENT=1` in Production.
- Confirm "typically within a few working days" for the complimentary review (home, contact page, FAQ, services). It is Stage 4 wording, kept as an estimate rather than a commitment; remove it if you do not want any timing on the site.
- Hero: the gold primary button is "Request a free review" and "Book a consultation" is secondary (Stage 4). If the paid consultation should be the gold button, it is a one-line swap in `components/Hero.tsx`.
- Preferred legal-name form: "Cygnus Ventures SMC Pvt Ltd" (site) or "Cygnus Ventures (SMC-Private) Limited" (letterhead).
