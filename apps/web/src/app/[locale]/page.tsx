import { FeaturedStartupsSection } from "@/components/sections/featured-startups-section";
import { HeroSection } from "@/components/sections/hero-section";
import { NewsletterSection } from "@/components/sections/newsletter-section";
import { StatsSection } from "@/components/sections/stats-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedStartupsSection />
      <NewsletterSection />
    </>
  );
}
