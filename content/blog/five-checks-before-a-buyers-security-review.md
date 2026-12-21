---
title: "Five external checks to run before a buyer's security review"
description: "What an enterprise buyer's security team can often see about your SaaS from the outside, and how to check each item yourself."
date: 2026-12-20
author: Muhammad Zain
tags: [Security reviews, B2B SaaS, Checklist]
draft: true
---

When a larger company gets close to buying your product, its security team often starts with what it can see from the outside. Before anyone reads your questionnaire answers, they may look at your domain, your website and your email setup, either by hand or with an outside-in rating tool. Each item below can be checked from a laptop without any special access.

## 1. HTTPS everywhere, with HSTS

Open your marketing site and your app, then type each address with `http://` in front. Each should redirect to `https://`.

Then look for the `Strict-Transport-Security` header in your browser's developer tools. HSTS tells browsers to use HTTPS for your domain for a set period, so later visits are not downgraded to plain HTTP ([RFC 6797](https://www.rfc-editor.org/rfc/rfc6797)). External scanners commonly report it when it is missing. Before adding `includeSubDomains` or `preload`, confirm that every subdomain you use already serves HTTPS.

## 2. The response headers scanners look for first

Outside-in tools commonly check a short list of response headers. The [OWASP Secure Headers Project](https://owasp.org/www-project-secure-headers/) documents what each one does:

- `Content-Security-Policy`, including the `frame-ancestors` directive, which replaces `X-Frame-Options` in modern browsers
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy`

A missing header is rarely a vulnerability on its own, but it is easy to spot and shapes the first impression of your security posture. A strict Content-Security-Policy can break scripts, so introduce it in report-only mode first.

## 3. SPF, DKIM and your DMARC policy

Look up your domain's DMARC record, a TXT record at `_dmarc.yourdomain.com`. A policy of `p=none` means you are not asking receiving mail servers to take any action on mail that fails DMARC checks; you are only monitoring. Receivers can still apply their own filtering and may reject or quarantine such mail anyway, but your domain has not requested it ([RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html)). Security questionnaires often ask whether DMARC is enforced.

> Move to enforcement gradually: confirm that every service sending mail as your domain passes SPF or DKIM in alignment, review the aggregate reports, then step up to `p=quarantine` and later `p=reject`.

## 4. Forgotten subdomains

Publicly trusted TLS certificates, the kind browsers accept without warnings, are recorded in public Certificate Transparency logs. Chrome and Apple platforms require this for publicly trusted certificates ([Chrome CT policy](https://googlechrome.github.io/CertificateTransparency/ct_policy.html), [Apple CT policy](https://support.apple.com/en-us/103214)). Certificates from a private internal CA are generally not logged.

That means anyone can search the logs for your domain and find hostnames such as staging, test or old environments. Search your own domain in a Certificate Transparency search tool and check that each host listed is either intentionally public and maintained, or no longer reachable. A wildcard certificate only shows the wildcard name, so this search will not find every host.

## 5. A clear place to report issues and read about security

Publish a `security.txt` file at `/.well-known/security.txt` with a contact address and an expiry date ([RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)). Add a short public security page that explains, at a high level, how you handle data, access and incidents. Together they show a buyer where to look before they send a questionnaire.

---

None of these checks require access to your systems. How long each fix takes depends on your setup: some are a single configuration change, while moving DMARC to enforcement typically takes weeks of monitoring first.

If you would like a second opinion, our Complimentary External Security Review covers these areas using passive checks of public information, and reports up to three prioritised, verified findings. If we find nothing worth reporting, we tell you.

## References

- [RFC 6797: HTTP Strict Transport Security](https://www.rfc-editor.org/rfc/rfc6797)
- [OWASP Secure Headers Project](https://owasp.org/www-project-secure-headers/)
- [MDN: Content-Security-Policy frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)
- [RFC 9989: Domain-based Message Authentication, Reporting, and Conformance (DMARC)](https://www.rfc-editor.org/rfc/rfc9989.html)
- [RFC 9162: Certificate Transparency Version 2.0](https://www.rfc-editor.org/rfc/rfc9162)
- [Chrome Certificate Transparency policy](https://googlechrome.github.io/CertificateTransparency/ct_policy.html)
- [Apple's Certificate Transparency policy](https://support.apple.com/en-us/103214)
- [RFC 9116: A File Format to Aid in Security Vulnerability Disclosure](https://www.rfc-editor.org/rfc/rfc9116)
