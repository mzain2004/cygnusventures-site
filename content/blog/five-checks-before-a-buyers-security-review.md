---
title: "Five external checks to run before a buyer's security review"
description: "What an enterprise buyer's security team can see about your SaaS from the outside, and how to check each item yourself in under an hour."
date: 2026-12-20
author: Muhammad Zain
tags: [Security reviews, B2B SaaS, Checklist]
draft: true
---

When a larger company gets close to buying your product, its security team usually starts with what it can see from the outside. Before anyone reads your questionnaire answers, they look at your domain, your website and your email setup. Each item below can be checked from a laptop with no special access.

## 1. HTTPS everywhere, with HSTS

Open your marketing site and your app, then type each address with `http://` in front. Both should redirect to `https://` on their own.

Then check for the `Strict-Transport-Security` header in your browser's developer tools. Without it, browsers are not told to insist on HTTPS, and most external scanners will note its absence.

## 2. The security headers scanners look for first

Outside-in tools used in vendor reviews check a short list of response headers:

- `Content-Security-Policy`
- `X-Frame-Options` or the `frame-ancestors` directive
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy`

Missing headers are rarely serious on their own, but they are easy to spot and they shape the first impression of your security posture.

## 3. SPF, DKIM and an enforced DMARC policy

Look up your domain's DMARC record (`_dmarc.yourdomain.com`). If the policy is `p=none`, mail that fails authentication is still delivered, and questionnaires often ask about exactly this.

> Move to enforcement gradually: confirm every service that sends mail as your domain passes SPF and DKIM, review the reports, then step up to `p=quarantine` and `p=reject`.

## 4. Forgotten subdomains

Every TLS certificate you issue is recorded in public certificate transparency logs. Search your domain on a certificate log search tool and look for staging, test or old hosts that are still reachable. A buyer's team can run the same search.

## 5. A clear place to report issues and read about security

Publish a `security.txt` file at `/.well-known/security.txt` and a short public security page that explains how you handle data, access and incidents. Both tell a buyer where to look before they send a questionnaire.

---

None of these checks require access to your systems, and most fixes take less than a day. If you would like a second opinion, our Complimentary External Security Review covers these checks and returns the three findings that matter most, in writing.
