import { WishlistView } from "@/components/wishlist/WishlistView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Products you saved from Three Brothers Farms.",
};

export default function WishlistPage() {
  return (
    <div className="shell py-10 md:py-14">
      <WishlistView />
    </div>
  );
}
