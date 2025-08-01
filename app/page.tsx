import AboutSection from "@/components/AboutSection/About";
import ConversionCtaSection from "@/components/ConversionSection/Conversion";
import CtaSection from "@/components/CtaSection/CtaSection";
import FeaturedProductsSection from "@/components/FeaturedProduct/FeaturedPoduct";
import HeroSection from "@/components/HeroSection/HeroSection";
import IntroCard from "@/components/IntroCard/IntroCard";

import TestimonialsSection from "@/components/TestimonialsSection/TestimonialsSection";
import ToolsSection from "@/components/ToolsSection/ToolsSection";

export default function Home() {
  return (
    <section>
      <HeroSection />
      <ConversionCtaSection />
      <AboutSection />
      <FeaturedProductsSection />
      {/* <ToolsSection /> */}
      <TestimonialsSection />

      <CtaSection />
    </section>
  );
}
