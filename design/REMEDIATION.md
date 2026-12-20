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

## Open items needing Zain

- Approve or edit the prices before they are shown on the live site.
- Confirm new wording that is not in the original offer scope: mutual NDA on request, access removed at handover, "walk you through every deliverable" at handover, the process timings.
- Legal pages: retention period, payment terms, liability and governing law need a qualified lawyer.
- Whether to publish the registration numbers.
- Approve the rewritten blog post before it goes live.
