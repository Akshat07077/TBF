import { FarmStory } from "@/components/home/FarmStory";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomePromoRow } from "@/components/home/HomePromoRow";
import { HomeReviews } from "@/components/home/HomeReviews";
import { SubscriptionBand } from "@/components/home/SubscriptionBand";
import { TrustStrip } from "@/components/home/TrustStrip";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomePromoRow />
      <MarqueeStrip tone="ink" />
      <TrustStrip />
      <FeaturedProducts />
      <FarmStory />
      <SubscriptionBand />
      <HomeReviews />
      <HomeFaq />
    </>
  );
}
