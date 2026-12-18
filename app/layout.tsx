import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { BLOG_TITLE, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cygnus Ventures",
    template: "%s | Cygnus Ventures",
  },
  description: "Cygnus Ventures SMC Pvt Ltd is a cybersecurity product company building PhishSlayer, an autonomous SOC intelligence platform for MSSPs and enterprise security teams.",
  keywords: [
    "Cygnus Ventures",
    "PhishSlayer",
    "cybersecurity company",
    "autonomous SOC",
    "SOC intelligence",
    "MSSP platform",
    "cloud security",
    "DevSecOps",
    "Pakistan cybersecurity startup"
  ],
  openGraph: {
    title: "Cygnus Ventures — Autonomous Security Products",
    description: "Cygnus Ventures SMC Pvt Ltd is a cybersecurity product company building PhishSlayer, an autonomous SOC intelligence platform for MSSPs and enterprise security teams.",
    siteName: "Cygnus Ventures",
    type: "website",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FBFAF7] text-[#201827] flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
