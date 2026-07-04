import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { Solutions } from "@/components/sections/Solutions";
import { ClassicCasesSection } from "@/components/sections/ClassicCasesSection";
import { FaqPreviewSection } from "@/components/sections/FaqPreviewSection";
import { EntitySummarySection } from "@/components/sections/EntitySummarySection";
import { ExecutiveCTA } from "@/components/sections/ExecutiveCTA";

export default function HomePage() {
  return (
    <>
      <Header variant="home" />
      <main className="relative z-0">
        <Hero />
        <EntitySummarySection />
        <TrustStrip />
        <AboutSection />
        <Solutions />
        <ClassicCasesSection />
        <FaqPreviewSection />
        <ExecutiveCTA />
      </main>
      <Footer />
    </>
  );
}
