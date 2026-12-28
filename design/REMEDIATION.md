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

## Open items needing Zain

- Add `BREVO_API_KEY` in Vercel (Preview first) and send a real test enquiry; confirm it arrives in the inbox and that Reply-To works. Until then real delivery is untested.
- Confirm contact@cygnusventures.dev is a verified sender / authenticated domain in Brevo.
- Add a Vercel Firewall rate-limit rule for `/api/enquiry` (the in-code limit is per instance).
- Final price approval, then set `PUBLISH_PRICES=1` in Production.
- Legal pages need qualified legal review (governing law, liability, final retention and payment wording). Service-provider list not verified against live DNS/config from this session.
- Editorial approval of the article; external reference links were not fetched from this session.
- Whether to publish the registration numbers.
