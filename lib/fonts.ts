import { Cormorant_Garamond, Geist_Mono, Inter, Montserrat } from "next/font/google";

// Direction B type system (approved 19 Dec 2026). See DESIGN.md.
// Display: the letterhead's serif family, used at 22px and up only.
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  // Italic is used only for the founder statement pull quote (Stage 5).
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
// Text: everything else.
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Wordmark and footer labels only, matching the letterhead lettering.
export const montserrat = Montserrat({ subsets: ["latin"], weight: ["600"], variable: "--font-montserrat", display: "swap" });
// Technical terms (check names) and blog code samples.
export const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono", display: "swap" });
