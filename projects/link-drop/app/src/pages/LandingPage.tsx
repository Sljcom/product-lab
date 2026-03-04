import { HeroSection } from "@/features/landing/HeroSection";
import { FeaturesSection } from "@/features/landing/FeaturesSection";
import { SocialProof } from "@/features/landing/SocialProof";
import { Footer } from "@/components/Footer";

export function LandingPage() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <SocialProof />
      <Footer />
    </div>
  );
}
