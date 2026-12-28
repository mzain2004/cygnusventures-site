"""Builds the two Stage 2 homepage prototypes from one shared markup.

Both directions use the same content, so the comparison is about the visual
system only. Run:  python3 design/prototypes/build.py
Writes design/prototypes/a-purple-ivory.html and b-obsidian-gold.html.
These files are not part of the Next.js app and are never deployed.
"""
from pathlib import Path

HERE = Path(__file__).parent

MAILTO = (
    "mailto:contact@cygnusventures.dev?subject=Free%20mini-audit%20request"
    "&body=Our%20domain%3A%20%0A%0AAnything%20we%20should%20know%20(optional)%3A%20"
)
CALENDLY = "https://calendly.com/m-zain04/30min"
LINKEDIN = "https://www.linkedin.com/company/cygnus-ventures-smc-pvt-ltd"

NAV = [("#services", "Services"), ("#credentials", "Registration"), ("#insights", "Insights"), ("#contact", "Contact")]

# Constellation traced from the letterhead raster (agency/uploads/Cygnus-Ventures-Letterhead.pdf,
# page image 2382x3369, offset -1900,-60). Stars are the letterhead's gold diamonds; dots are its faint points.
STARS = {  # name: (x, y, width, height)
    "deneb": (380, 53, 22, 34),
    "wing-w": (116, 105, 16, 22),
    "sadr": (235, 215, 20, 27),
    "wing-e": (355, 326, 16, 22),
    "albireo": (50, 414, 22, 30),
}
DOTS = [(272, 30), (32, 228), (158, 300), (428, 228), (314, 486)]


def diamond(x, y, w, h):
    return f'<path d="M{x} {y - h / 2}L{x + w / 2} {y}L{x} {y + h / 2}L{x - w / 2} {y}Z"/>'


def constellation_svg(cls="constellation"):
    s = STARS
    lines = [("deneb", "sadr"), ("sadr", "albireo"), ("wing-w", "sadr"), ("sadr", "wing-e")]
    line_svg = "".join(
        f'<line x1="{s[a][0]}" y1="{s[a][1]}" x2="{s[b][0]}" y2="{s[b][1]}"/>' for a, b in lines
    )
    stars = "".join(diamond(*v) for v in s.values())
    dots = "".join(f'<circle cx="{x}" cy="{y}" r="3"/>' for x, y in DOTS)
    return (
        f'<svg class="{cls}" viewBox="0 0 470 520" role="img" aria-label="The Cygnus constellation, from the Cygnus Ventures letterhead">'
        f'<g class="c-lines">{line_svg}</g><g class="c-dots">{dots}</g><g class="c-stars">{stars}</g></svg>'
    )


def nav_links(cls):
    return "".join(f'<li><a class="{cls}" href="{h}">{t}</a></li>' for h, t in NAV)


def page(theme, title, mark_header, mark_footer, hero_art, specimen, search=""):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{title}: Cygnus Ventures prototype</title>
<meta name="claude:search" content="A homepage design prototype for a security readiness consultancy, shown as a full responsive page with navigation, hero, registration details, service cards, a blog preview, a contact panel and a design system specimen. {search}">
<link rel="stylesheet" href="shared.css">
<link rel="stylesheet" href="{theme}.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="theme-{theme}">
<a class="skip" href="#main">Skip to main content</a>

<header class="site-header">
  <nav class="nav container" aria-label="Main">
    <a class="brand" href="#top" aria-label="Cygnus Ventures home">
      <img src="assets/{mark_header}" alt="" width="30" height="25">
      <span class="wordmark">CYGNUS VENTURES</span>
    </a>
    <ul class="nav-links">{nav_links('nav-link')}</ul>
    <div class="nav-actions">
      <a class="btn btn-primary btn-compact" href="#contact">Free mini-audit</a>
      <details class="menu">
        <summary class="menu-button" aria-label="Menu">
          <svg class="i-open" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14"/></svg>
          <svg class="i-close" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>
        </summary>
        <ul class="menu-panel">{nav_links('menu-link')}</ul>
      </details>
    </div>
  </nav>
</header>

<main id="main">
  <section class="hero" id="top">
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1 class="display">We fix what your buyer’s security review will find, <span class="nowrap-md">before it stalls the deal.</span></h1>
        <p class="lede">For SaaS teams of 5 to 50 who are starting to sell to bigger companies. We check what their security team will check, fix it with you, and help you answer the questionnaire.</p>
        <div class="actions">
          <a class="btn btn-primary" data-primary-cta href="{MAILTO}">Get a free mini-audit</a>
          <a class="btn btn-secondary" href="{CALENDLY}" target="_blank" rel="noreferrer">Book a 30-minute call</a>
        </div>
        <p class="note">Send us your domain. You get 3 findings in writing. No call, no access needed.</p>
      </div>
      {hero_art}
    </div>
  </section>

  <section class="credentials" id="credentials" aria-labelledby="cred-title">
    <div class="container cred-grid">
      <h2 id="cred-title" class="cred-title">A registered company, not a freelancer profile</h2>
      <dl class="cred-list">
        <div><dt>SECP incorporated</dt><dd>Cygnus Ventures SMC Pvt Ltd</dd></div>
        <div><dt>FBR registered</dt><dd>Registered taxpayer</dd></div>
        <div><dt>PSEB registered</dt><dd>Pakistan Software Export Board</dd></div>
        <div><dt>US and EU hours</dt><dd>Questions answered the same day</dd></div>
      </dl>
    </div>
  </section>

  <section class="services section" id="services" aria-labelledby="services-title">
    <div class="container">
      <div class="section-head">
        <h2 id="services-title" class="h2">Three ways to work with us</h2>
        <p class="section-lede">Start with the free check. Most teams know after reading it whether they need more.</p>
      </div>
      <div class="cards">
        <article class="card" id="mini-audit">
          <div class="card-top"><h3 class="h3">Free mini-audit</h3><span class="tag">Free</span></div>
          <p class="problem">You don’t know what their security team will see when they scan your domain.</p>
          <h4 class="list-label">You get</h4>
          <ul class="ticks"><li>3 findings in writing, in plain English</li><li>How long each one takes to fix</li><li>No call and no access to your systems</li></ul>
          <p class="outcome">Know what a buyer would flag before they do.</p>
          <a class="btn btn-secondary btn-block" href="{MAILTO}">Request a mini-audit</a>
        </article>
        <article class="card card-featured">
          <div class="card-top"><h3 class="h3">Security Readiness Sprint</h3><span class="tag">Fixed price, 2 weeks</span></div>
          <p class="problem">A security questionnaire is waiting, and there is no security page or policy to point to.</p>
          <h4 class="list-label">You get</h4>
          <ul class="ticks"><li>The external issues we find, fixed</li><li>Your public security page</li><li>A short, plain-English policy pack</li><li>A standard security questionnaire, pre-filled with you</li></ul>
          <p class="outcome">Walk into the review with answers ready.</p>
          <a class="btn btn-primary btn-block" href="{CALENDLY}" target="_blank" rel="noreferrer">Book a 30-minute call</a>
        </article>
        <article class="card">
          <div class="card-top"><h3 class="h3">Ongoing support</h3><span class="tag">Monthly</span></div>
          <p class="problem">New deals bring new questionnaires, and your setup keeps changing.</p>
          <h4 class="list-label">You get</h4>
          <ul class="ticks"><li>A monthly external check</li><li>Help with each new questionnaire</li><li>A short quarterly report you can share with buyers</li></ul>
          <p class="outcome">Stay ready between deals.</p>
          <a class="btn btn-secondary btn-block" href="{CALENDLY}" target="_blank" rel="noreferrer">Ask about support</a>
        </article>
      </div>
      <p class="fineprint">Prices are fixed and shared on a short call once we know your setup.</p>
    </div>
  </section>

  <section class="insights section" id="insights" aria-labelledby="insights-title">
    <div class="container">
      <div class="section-head">
        <h2 id="insights-title" class="h2">From the blog</h2>
      </div>
      <a class="feature-post" href="/blog/5-quick-security-checks-for-your-business-website">
        <div class="post-meta"><time datetime="2026-12-18">18 December 2026</time><span>2 min read</span></div>
        <h3 class="post-title">5 quick security checks for your business website</h3>
        <p class="post-dek">A 15-minute checklist for clinics, law firms and small teams to spot the most common website security gaps before an attacker does.</p>
        <ul class="tags" aria-label="Topics"><li class="tag">Website security</li><li class="tag">Small business</li><li class="tag">Checklist</li></ul>
        <span class="read-more">Read the post</span>
      </a>
    </div>
  </section>

  <section class="contact section" id="contact" aria-labelledby="contact-title">
    <div class="container">
      <div class="panel">
        <div class="panel-copy">
          <h2 id="contact-title" class="h2">Have a bigger customer on the way?</h2>
          <p class="section-lede">Send us your domain and we’ll send back 3 things their security team would likely flag, plus how long each takes to fix. It’s free and you don’t need to get on a call.</p>
          <div class="founder">
            <img src="assets/founder-240.jpg" alt="Muhammad Zain" width="56" height="56">
            <p>You work with Muhammad Zain, the security engineer who does the work.</p>
          </div>
        </div>
        <ul class="paths">
          <li>
            <h3 class="h3">Send us your domain</h3>
            <p>Free mini-audit. 3 findings in writing, back within a few working days.</p>
            <a class="btn btn-primary" href="{MAILTO}">Get a free mini-audit</a>
          </li>
          <li>
            <h3 class="h3">Talk it through</h3>
            <p>A 30-minute call about your setup, the deal and the questionnaire.</p>
            <a class="btn btn-secondary" href="{CALENDLY}" target="_blank" rel="noreferrer">Book a 30-minute call</a>
          </li>
        </ul>
        <p class="panel-email">Or email <a href="mailto:contact@cygnusventures.dev">contact@cygnusventures.dev</a></p>
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <a class="brand" href="#top" aria-label="Cygnus Ventures home"><img src="assets/{mark_footer}" alt="" width="30" height="25"><span class="wordmark wordmark-show">CYGNUS VENTURES</span></a>
      <p>Security readiness for B2B SaaS teams.</p>
    </div>
    <nav class="footer-col" aria-label="Services"><h2 class="footer-label">Services</h2><ul><li><a href="#mini-audit">Free mini-audit</a></li><li><a href="#services">Security Readiness Sprint</a></li><li><a href="#services">Ongoing support</a></li></ul></nav>
    <nav class="footer-col" aria-label="Company"><h2 class="footer-label">Company</h2><ul><li><a href="/blog">Blog</a></li><li><a href="/blog/rss.xml">RSS feed</a></li><li><a href="{LINKEDIN}" target="_blank" rel="noreferrer">LinkedIn</a></li></ul></nav>
    <div class="footer-col footer-contact"><h2 class="footer-label">Contact</h2><ul><li><a href="mailto:contact@cygnusventures.dev">contact@cygnusventures.dev</a></li><li><a href="{CALENDLY}" target="_blank" rel="noreferrer">Book a 30-minute call</a></li></ul></div>
    <div class="footer-col"><h2 class="footer-label">Registration</h2><ul class="plain"><li>Cygnus Ventures SMC Pvt Ltd</li><li>SECP incorporated, FBR and PSEB registered</li></ul></div>
  </div>
  <div class="container footer-base"><p>© 2026 Cygnus Ventures SMC Pvt Ltd</p></div>
</footer>

{specimen}
<script>
// Progressive enhancement only: the menu is a native <details> and works without this.
(function () {{
  var menu = document.querySelector('.menu');
  if (!menu) return;
  document.addEventListener('keydown', function (e) {{ if (e.key === 'Escape' && menu.open) {{ menu.open = false; menu.querySelector('summary').focus(); }} }});
  document.addEventListener('pointerdown', function (e) {{ if (menu.open && !menu.contains(e.target)) menu.open = false; }});
  menu.querySelectorAll('a').forEach(function (a) {{ a.addEventListener('click', function () {{ menu.open = false; }}); }});
}})();
</script>
</body>
</html>
"""


def swatches(rows):
    out = []
    for name, hexv, role, contrast in rows:
        out.append(
            f'<li><span class="sw" style="background:{hexv}"></span><span class="sw-name">{name}</span>'
            f'<code>{hexv}</code><span class="sw-role">{role}</span><span class="sw-ratio">{contrast}</span></li>'
        )
    return "".join(out)


def specimen(name, faces, palette):
    return f"""<section class="specimen" aria-labelledby="spec-title">
  <div class="container">
    <h2 id="spec-title" class="h2">System specimen: {name}</h2>
    <p class="section-lede">Prototype reference only. Not part of the website.</p>
    <div class="spec-grid">
      <div class="spec-block">
        <h3 class="spec-label">Type</h3>
        <p class="display spec-display">Security review, ready.</p>
        <p class="h2">Section heading, 2 lines at most</p>
        <p class="h3">Card heading</p>
        <p class="spec-body">Body text sits at 17px with a 1.6 line height and a measure near 65 characters, so long answers stay easy to read on a phone.</p>
        <p class="note">Small text, 14px, for notes and meta.</p>
        <p class="spec-faces">{faces}</p>
      </div>
      <div class="spec-block">
        <h3 class="spec-label">Palette (contrast vs its usual background)</h3>
        <ul class="swatches">{swatches(palette)}</ul>
      </div>
      <div class="spec-block">
        <h3 class="spec-label">Controls</h3>
        <div class="spec-row"><a class="btn btn-primary" href="#system">Primary</a><a class="btn btn-secondary" href="#system">Secondary</a></div>
        <div class="spec-row"><span class="btn btn-primary is-hover">Hover</span><span class="btn btn-primary is-focus">Focus</span><span class="btn btn-primary is-disabled" aria-disabled="true">Disabled</span></div>
        <label class="field"><span>Your domain</span><input id="spec-domain" type="text" placeholder="example.com" autocomplete="off"></label>
        <div class="spec-row"><span class="tag">Tag, 8px</span><span class="icon-box" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M3 6h14M3 10h14M3 14h14"/></svg></span></div>
      </div>
      <div class="spec-block">
        <h3 class="spec-label">Radius scale</h3>
        <ul class="radii">
          <li><span style="border-radius:var(--r-sm)"></span>8px small elements, tags</li>
          <li><span style="border-radius:var(--r-control)"></span>12px buttons, inputs</li>
          <li><span style="border-radius:var(--r-menu)"></span>16px icon boxes, menus</li>
          <li><span style="border-radius:var(--r-card)"></span>24px service and blog cards</li>
          <li><span style="border-radius:var(--r-panel)"></span>32px featured and CTA panels</li>
        </ul>
      </div>
    </div>
  </div>
</section>"""


CHECKS_PANEL = """<aside class="checks" aria-labelledby="checks-title">
        <h2 id="checks-title" class="checks-title">What the mini-audit checks</h2>
        <ol class="check-list">
          <li><code>HTTPS / HSTS</code><span>Every page loads securely and stays that way.</span></li>
          <li><code>Security headers</code><span>CSP, X-Frame-Options and the rest a scanner reads first.</span></li>
          <li><code>SPF · DKIM · DMARC</code><span>Nobody can easily send email as your domain.</span></li>
          <li><code>Subdomains</code><span>Old staging hosts visible in certificate logs.</span></li>
          <li><code>Libraries</code><span>JavaScript with known, published issues.</span></li>
          <li><code>security.txt</code><span>A clear place for researchers and buyers to go.</span></li>
        </ol>
        <p class="checks-foot">Passive and outside-in. Nothing is tested without a signed scope.</p>
      </aside>"""

ORBIT_ART = f"""<div class="orbit" aria-hidden="false">
        <div class="orbit-rings" aria-hidden="true"></div>
        <div class="orbit-disc">{constellation_svg()}</div>
      </div>"""

PAL_A = [
    ("Ivory", "#FBFAF7", "page", ""),
    ("Paper", "#FFFFFF", "cards", ""),
    ("Ink", "#201827", "headings, body", "15.9:1"),
    ("Muted", "#5E5866", "secondary text", "6.6:1"),
    ("Violet", "#6D28D9", "links, focus, accents", "6.8:1"),
    ("Lilac", "#F3EEFC", "tags, hover fills", ""),
    ("Plum", "#1B1424", "featured card, footer", ""),
    ("Line", "#E8E1D8", "borders", ""),
]
PAL_B = [
    ("Obsidian", "#0B0B0B", "hero, featured, footer", ""),
    ("Ivory", "#F7F3EA", "page", ""),
    ("Paper", "#FFFDF8", "cards", ""),
    ("Champagne", "#B29255", "gold on obsidian, rules", "6.7:1 on obsidian"),
    ("Gold ink", "#7A5F32", "gold text on ivory", "5.4:1"),
    ("Slate", "#3F434E", "body on ivory", "8.9:1"),
    ("Mist", "#B6B0A6", "body on obsidian", "8.6:1"),
    ("Dim line", "#383223", "lines on obsidian", ""),
]

if __name__ == "__main__":
    (HERE / "a-purple-ivory.html").write_text(
        page("a", "A. Purple and ivory", "cygnus-mark-ink.png", "cygnus-mark-white.png", CHECKS_PANEL,
             specimen("A. Purple and ivory", "Syne 600 for display. Inter 400, 500 and 600 for text. Geist Mono 500 for technical terms.", PAL_A), "Ivory ground, deep plum ink, violet accents and a monospace list of technical checks.")
    )
    (HERE / "b-obsidian-gold.html").write_text(
        page("b", "B. Obsidian and champagne gold", "cygnus-mark-white.png", "cygnus-mark-white.png", ORBIT_ART,
             specimen("B. Obsidian and champagne gold", "Cormorant Garamond 500 and 600 for display. Inter 400, 500 and 600 for text. Montserrat 600 for the wordmark and footer labels only.", PAL_B), "Obsidian black hero with champagne gold buttons and a gold line constellation in a ringed dark disc, ivory sections below, serif headlines.")
    )
    print("built")
