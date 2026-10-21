import { BasketBand } from "@/components/home/BasketBand";
import { CategorySection } from "@/components/home/CategorySection";
import { FarmFrames } from "@/components/home/FarmFrames";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FinalCta } from "@/components/home/FinalCta";
import { GheeFeature } from "@/components/home/GheeFeature";
import { Hero } from "@/components/home/Hero";
import { HomeSubscriptionBuilder } from "@/components/home/HomeSubscriptionBuilder";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ProcessBand } from "@/components/home/ProcessBand";
import { StoryClose } from "@/components/home/StoryClose";
import { SubscriptionBand } from "@/components/home/SubscriptionBand";
import { SubscriptionGlance } from "@/components/home/SubscriptionGlance";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyBand } from "@/components/home/WhyBand";
import { HomeRail } from "@/components/home/HomeRail";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";

export default function HomePage() {

  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedProducts />
      <MarqueeStrip />
      <CategorySection />
      <HomeRail />
      <WhyBand />
      <StoryClose />
      <ProcessBand />
      <GheeFeature />
      <BasketBand />
      <SubscriptionBand />
      <HomeSubscriptionBuilder />
      <SubscriptionGlance />
      <HowItWorks />
      <FarmFrames />
      <FinalCta />
    </>
  );
}
