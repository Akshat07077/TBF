import { BasketBand } from "@/components/home/BasketBand";
import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { StoryClose } from "@/components/home/StoryClose";
import { SubscriptionBand } from "@/components/home/SubscriptionBand";
import { TrustStrip } from "@/components/home/TrustStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategorySection />
      <FeaturedProducts />
      <BasketBand />
      <SubscriptionBand />
      <StoryClose />
    </>
  );
}
