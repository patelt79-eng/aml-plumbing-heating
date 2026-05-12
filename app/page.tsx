import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import WhyAML from "@/components/WhyAML";
import ServicePlanTeaser from "@/components/ServicePlanTeaser";
import ReviewsSection from "@/components/ReviewsSection";
import AreasCovered from "@/components/AreasCovered";
import EmergencyCTA from "@/components/EmergencyCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesGrid />
      <WhyAML />
      <ServicePlanTeaser />
      <ReviewsSection />
      <AreasCovered />
      <EmergencyCTA />
    </>
  );
}
