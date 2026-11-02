import { FarmStory } from "@/components/home/FarmStory";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeReviews } from "@/components/home/HomeReviews";
import { SubscriptionBand } from "@/components/home/SubscriptionBand";
import { TrustStrip } from "@/components/home/TrustStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedProducts />
      <FarmStory />
      <SubscriptionBand />
      <HomeReviews />
      <HomeFaq />
    </>
  );
}
