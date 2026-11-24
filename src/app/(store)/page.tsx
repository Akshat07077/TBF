import { FarmNumbers } from "@/components/home/FarmNumbers";
import { FarmStory } from "@/components/home/FarmStory";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomePromoRow } from "@/components/home/HomePromoRow";
import { HomeReviews } from "@/components/home/HomeReviews";
import { TrustStrip } from "@/components/home/TrustStrip";
import { CategorySection } from "@/components/home/CategorySection";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { FadeIn } from "@/components/ui/FadeIn";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FadeIn variant="fade-up" delay={80}>
        <HomePromoRow />
      </FadeIn>
      <MarqueeStrip tone="ink" />
      <FadeIn variant="fade-up" delay={60}>
        <TrustStrip />
      </FadeIn>
      <FeaturedProducts />
      <CategorySection />
      <FarmStory />
      <FarmNumbers />
      <HomeReviews />
      <FadeIn variant="fade-up">
        <HomeFaq />
      </FadeIn>
    </>
  );
}
