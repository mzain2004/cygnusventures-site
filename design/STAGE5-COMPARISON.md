# Stage 5: exported homepage compared with Stage 4

What was compared:

- **Export**: `cygnusventures-homepage.zip` and `cygnusventures-homepage.patch` (20 Dec 2026), a homepage-only redesign written on top of `main` (06e2d16), not on Stage 4.
- **Stage 4**: head of draft PR #2, `claude/project-thread-4xbe9m` at eb29787 ("Release-candidate fixes").

How:

1. `git apply --check` of the patch on eb29787.
2. The zip copied over eb29787, then `tsc --noEmit`.
3. The export built on its own and served, then the same HTTP content checks and rendered header checks as Stage 4 (`design/` test notes in REMEDIATION.md, "Stage 5").
4. File-by-file reading of `app/page.tsx`, `lib/*.ts`, `app/globals.css` and the export's `components/landing/*`.

## Result in one line

The export cannot be merged: the patch does not apply, and copying the zip over Stage 4 breaks the build in 13 places and removes the fail-closed publishing safeguards. Stage 5 keeps Stage 4 as the base and ports only the visual improvements by hand.

## Applying the export to Stage 4

| Test | Result |
| --- | --- |
| `git apply --check` on eb29787 | Fails on `app/globals.css`, `app/page.tsx`, `lib/faqs.ts`, `lib/fonts.ts`, `lib/site.ts` |
| Zip copied over eb29787, `tsc` | 13 errors: `IS_PREVIEW`, `SHOW_PRICES`, `REVIEW_MAILTO`, `SPRINT_MAILTO`, `ADVISORY_MAILTO` and `geistMono` no longer exist, breaking `lib/blog.ts`, `lib/services.ts`, `app/layout.tsx`, `app/contact/page.tsx`, `app/blog/[slug]/page.tsx`, `components/Hero.tsx`, `components/SiteFooter.tsx`, `components/LegalDraft.tsx` and `app/preview/hero-art/page.tsx` |

## Regressions found

Severity: **blocking** stops the build or publishes something unapproved; **high** reverses an approved decision; **medium** weakens a page; **low** is cosmetic.

### Functional and engineering

| # | Export | Stage 4 | Severity | Stage 5 |
| --- | --- | --- | --- | --- |
| E1 | `lib/site.ts` drops `IS_PREVIEW`, `SHOW_PRICES` and the mailto helpers | Fail-closed flags hide drafts, prices, legal drafts and review pages in production | Blocking | Stage 4 flags kept. Production build passes every exclusion check (REMEDIATION.md, S5 tests) |
| E2 | `lib/fonts.ts` drops Geist Mono | Mono face for check names and code | Blocking | Kept; Cormorant italic added for the founder statement |
| E3 | `app/globals.css` replaced by the pre-Stage-4 blog tokens (`--font-blog-head`, the legacy purple blog) | Blog and article restyled in direction B (C9) | High | Stage 4 styles kept; legacy styling not reintroduced |
| E4 | No link to `/contact` or the enquiry form anywhere | Dedicated contact page, Brevo enquiry form, no-JS fallback | High | Kept; enquiry API 18/18 tests pass |
| E5 | Header CTA "Get a free mini-audit" (mailto), hidden below 768 px (rendered: hidden at 390, visible at 768) | "Get Started" to `/contact`, visible at every width | High | "Get Started" to `/contact`, visible at all 7 test widths |
| E6 | Nav: Services, Mini-audit, How it works, FAQ | Six items | Medium | Services, Insights, About, Contact, as requested; all four resolve in production |
| E7 | FAQs feed FAQPage JSON-LD with mini-audit wording and "three findings" | Approved FAQ set in JSON-LD | High | Approved set kept |

### Commercial

| # | Export | Stage 4 | Severity | Stage 5 |
| --- | --- | --- | --- | --- |
| E8 | "Mini-audit" in nav, header CTA, services tile, section heading, sample sheet, FAQs and mailto subject | Complimentary External Security Review, Security Readiness Sprint, Continuous Security Advisory | High | Approved names only. 0 customer-facing "mini-audit" in HTML or JSON-LD (the `#mini-audit` anchor alias stays, hidden, so old links still land) |
| E9 | Free review is the lead offer: a double-height lead tile, hero CTA "Send us your domain" | The paid Sprint is the core engagement panel; the review is optional | High | Stage 4 order kept: Sprint panel first, review and advisory beside it |
| E10 | Prices replaced by "Fixed price, shared on a call" | Free / $2,500 USD / $600 USD per month, behind the price-approval flag | High | Kept, still subject to approval (`PUBLISH_PRICES`) |
| E11 | "Get three findings", "We send three findings in writing", FAQ "you get three findings" | "Up to three prioritised, verified findings" | High | Stage 4 wording kept; sample report says "Up to three prioritised, verified findings per review" |
| E12 | Founder quote promised "Every finding we send… with the fix attached" and was live by default | No statement | Medium | Replaced with Zain's statement, shown on preview links only until approved |
| E13 | Process: send domain, get three findings, fix them (built around the free review) | Four-step paid engagement: consultation, scope, delivery, handover with access revocation | Medium | Stage 4 process kept |

### Brand and trust

| # | Export | Stage 4 | Severity | Stage 5 |
| --- | --- | --- | --- | --- |
| E14 | `CygnusDisc`: black disc with eccentric gold orbital rings and twinkling stars, in the hero sheet | Removed in Stage 3b (C4); hero uses the genuine logo over the letterhead rule | High | Not ported. Hero keeps the genuine logo; no disc, rings or animated stars anywhere |
| E15 | Footer publishes "SECP Inc. No. 0333221" | Registration numbers not on the site | Blocking | Not published |
| E16 | Footer links Zain's personal X account (@mzain2004) | Company LinkedIn only | High | Removed |
| E17 | White page, Montserrat headings | Approved direction B: obsidian, champagne gold, ivory, Cormorant headings | Medium | Direction B kept |
| E18 | Legal name "Cygnus Ventures (SMC-Private) Limited" | "Cygnus Ventures SMC Pvt Ltd" | Low | Stage 4 form kept. Zain to confirm the preferred form |

## What the export did better, and what Stage 5 ports

| Improvement | Ported as |
| --- | --- |
| Fully rounded pill buttons | Every `.btn` is a pill (radius 50% of height); `--radius-control: 9999px` |
| Gold hover wash instead of underlines | `.link-wash`: pill-shaped light gold background on hover, no underline; dark variant on obsidian. Header nav, footer and standalone links |
| Rounded inputs, cards and panels | Already in Stage 4 (inputs 20 px on 48 px, cards 28/32 px, panels 38 px); kept, with an error outline added to invalid fields |
| Letterhead gold rule and diamond | `.gold-rule` (hairline, diamond, hairline) on the sample report, founder statement and footer |
| Editorial typography | Cormorant italic pull quote for the founder statement (24 px and up only) |
| Founder statement | In the About section, with Zain's genuine photograph instead of the MZ monogram; preview only until approved |
| Report presentation | The sample finding is now a letterhead sheet (logo, wordmark, gold rule, stacked second sheet, footer line) |
| Varied compositions | Stage 4 already varies (split, panel, stacked report, four-step line, paired cards); kept |

## Pre-existing Stage 4 defects found during this comparison

These were in eb29787 before Stage 5 and are fixed in Stage 5 (details in REMEDIATION.md, S5).

| # | Defect | Evidence |
| --- | --- | --- |
| P1 | `npm run lint` failed: unescaped quotes in `components/LegalDraft.tsx` | `react/no-unescaped-entities` x2 |
| P2 | Overflow hidden by the global `overflow-x: clip` at 200% text (and one at 130%) | With the clip switched off: +36 px on every page at 1280 px / 200% (footer "Registration" label), up to +206 px at 360 px / 200% (headings, tags, tables, wordmark, buttons), +8 px on `/privacy` at 360 px / 130% (email address) |
| P3 | Two CSS warnings on every build: Tailwind generated `.font-[var()]` from the text of design/REMEDIATION.md | `next build` output |
| P4 | Sticky header wrapped to two lines (147 px) at 320 px with 130% text | Rendered header height |
