import { BasketBand } from "@/components/home/BasketBand";
import { CategorySection } from "@/components/home/CategorySection";
import { FarmFrames } from "@/components/home/FarmFrames";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { HomeSubscriptionBuilder } from "@/components/home/HomeSubscriptionBuilder";
import { HowItWorks } from "@/components/home/HowItWorks";
import { StoryClose } from "@/components/home/StoryClose";
import { SubscriptionBand } from "@/components/home/SubscriptionBand";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyBand } from "@/components/home/WhyBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedProducts />
      <CategorySection />
      <BasketBand />
      <StoryClose />
      <SubscriptionBand />
      <HomeSubscriptionBuilder />
      <WhyBand />
      <HowItWorks />
      <FarmFrames />
      <FinalCta />
    </>
  );
}
