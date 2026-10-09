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
import { ProductRail } from "@/components/product/ProductRail";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { products } from "@/data/products";

const railIds = ["p-ghee-500", "p-ghee-murrah", "p-mustard", "p-groundnut", "p-sesame"];

export default function HomePage() {
  const railProducts = railIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedProducts />
      <MarqueeStrip />
      <CategorySection />
      <ProductRail products={railProducts} eyebrow="Shop the kitchen" title="A closer look at the staples." />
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
