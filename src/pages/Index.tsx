import useScrollReveal from "@/hooks/useScrollReveal";
import { usePageMetaFor } from "@/hooks/usePageMeta";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import StaysSection from "@/components/StaysSection";
import IslandSection from "@/components/IslandSection";
// MVP v0.0.1 — villa rentals only; re-enable when experiences/charters/concierge launch
// import ExperiencesSection from "@/components/ExperiencesSection";
// import ChartersSection from "@/components/ChartersSection";
// import WellnessSection from "@/components/WellnessSection";
// import ConciergeSection from "@/components/ConciergeSection";
import AwardsSection from "@/components/AwardsSection";
import ResortFooter from "@/components/ResortFooter";

const Index = () => {
  useScrollReveal();
  usePageMetaFor("/");

  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        <IntroSection />
        <StaysSection />
        <IslandSection />
        {/* MVP v0.0.1 — villa rentals only; re-enable when experiences/charters/concierge launch */}
        {/* <ExperiencesSection /> */}
        {/* <ChartersSection /> */}
        {/* <WellnessSection /> */}
        {/* <ConciergeSection /> */}
        <AwardsSection />
      </main>
      <ResortFooter />
    </div>
  );
};

export default Index;
