import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ScrollMotion from "@/components/ui/ScrollMotion";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="clay clay-sm clay-btn fixed left-4 top-4 z-[60] -translate-y-32 focus:translate-y-0">
        Skip to content
      </a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
