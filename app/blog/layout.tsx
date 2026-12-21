import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative flex min-h-screen flex-col bg-ivory text-ink">
      <SiteHeader />
      <main id="main-content" className="flex-grow">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
