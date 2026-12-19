import { Geist_Mono, Inter, Syne } from "next/font/google";

// Body face. Exposed as --font-inter and mapped to Tailwind's font-sans in globals.css.
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Display face for headings. Mapped to Tailwind's font-display in globals.css.
export const syne = Syne({ subsets: ["latin"], variable: "--font-syne", weight: ["700", "800"], display: "swap" });
// Code samples in blog posts only.
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
