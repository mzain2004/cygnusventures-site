import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { inter, syne } from "@/lib/fonts";

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${inter.className} ${syne.variable} relative bg-brand-bg text-brand-text antialiased min-h-screen flex flex-col`}>
      <SiteHeader />
      <main id="main-content" className="flex-grow">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
