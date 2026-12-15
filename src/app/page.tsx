import { Navbar } from "@/components/Navbar";
import { VentureSearchPortal } from "@/components/VentureSearchPortal";
import { HomeAllyBanner, HomeFooter } from "@/components/HomeFooterSections";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <VentureSearchPortal />
        <HomeAllyBanner />
      </main>
      <HomeFooter />
    </div>
  );
}
