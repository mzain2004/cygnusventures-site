import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { BLOG_TITLE, BOOKING_URL, CONTACT_EMAIL, LINKEDIN_URL, SHOW_PRICES, SITE_DESCRIPTION, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { faqs } from "@/lib/faqs";
import { cormorant, geistMono, inter, montserrat } from "@/lib/fonts";


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cygnus Ventures",
    template: "%s | Cygnus Ventures",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Cygnus Ventures",
    "SaaS security readiness",
    "security questionnaire help",
    "enterprise security review",
    "SOC 2 readiness",
    "security page for SaaS",
    "external security audit",
    "SPF DKIM DMARC setup",
    "security consulting for startups",
  ],
  openGraph: {
    title: `Cygnus Ventures | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    siteName: "Cygnus Ventures",
    type: "website",
    url: SITE_URL,
  },
  alternates: {
    types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: BLOG_TITLE }] },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  verification: {
    other: { "business-profile-verification": "aN8Vh6ExnzR1njQuOLzCQCI08oaVP6LZ40-Q9h9ehuY" },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Cygnus Ventures",
      legalName: "Cygnus Ventures SMC Pvt Ltd",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      slogan: SITE_TAGLINE,
      description: SITE_DESCRIPTION,
      email: CONTACT_EMAIL,
      areaServed: ["United States", "European Union", "United Kingdom"],
      address: { "@type": "PostalAddress", addressCountry: "PK" },
      founder: { "@type": "Person", name: "Muhammad Zain", jobTitle: "CEO & Director" },
      sameAs: [LINKEDIN_URL],
      knowsAbout: [
        "SaaS security readiness",
        "Security questionnaires",
        "Web security headers",
        "Email authentication (SPF, DKIM, DMARC)",
        "External attack surface",
      ],
      potentialAction: { "@type": "ReserveAction", target: BOOKING_URL, name: "Book a consultation" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Security readiness services",
        itemListElement: [
          { "@type": "Offer", price: "0", priceCurrency: "USD", itemOffered: { "@type": "Service", name: "Complimentary External Security Review", description: "Passive, outside-in review of public information about your domain, with up to three prioritised, verified findings in writing." } },
          { "@type": "Offer", ...(SHOW_PRICES ? { price: "2500", priceCurrency: "USD" } : {}), itemOffered: { "@type": "Service", name: "Security Readiness Sprint", description: "Fixed-fee two-week engagement: remediate external issues, write a public security page and policy pack, and complete a standard security questionnaire." } },
          { "@type": "Offer", ...(SHOW_PRICES ? { price: "600", priceCurrency: "USD", unitText: "MONTH" } : {}), itemOffered: { "@type": "Service", name: "Continuous Security Advisory", description: "Monthly external check, help with each new security questionnaire and a quarterly report." } },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${montserrat.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks the page as script-capable so scroll reveals only hide content when JS can show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-full bg-ivory text-ink font-sans flex flex-col">
        <a
          href="#main-content"
          className="sr-only rounded-control focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
