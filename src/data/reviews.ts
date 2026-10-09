export type ProductReview = {
  id: string;
  productId: string;
  name: string;
  rating: number;
  title: string;
  text: string;
  date: string;
  verified: boolean;
};

/** Short reviews for the product page. Names are illustrative for the storefront demo. */
export const productReviews: ProductReview[] = [
  {
    id: "r1",
    productId: "p-ghee-500",
    name: "Priya K.",
    rating: 5,
    title: "The jar we keep reordering",
    text: "Clean aroma, settles well in the fridge, and the taste holds in everyday cooking. The packing arrived sealed.",
    date: "12 Sep 2026",
    verified: true,
  },
  {
    id: "r2",
    productId: "p-ghee-500",
    name: "Rahul M.",
    rating: 5,
    title: "Good for the daily kitchen",
    text: "We use it for roti and tadka. Colour is rich, and the size lasts a family of four for a while.",
    date: "3 Sep 2026",
    verified: true,
  },
  {
    id: "r3",
    productId: "p-ghee-500",
    name: "Ananya S.",
    rating: 4,
    title: "Solid first order",
    text: "Liked the jar and the label details. Delivery was on the morning slot we chose.",
    date: "28 Aug 2026",
    verified: true,
  },
  {
    id: "r4",
    productId: "p-mustard",
    name: "Sneha R.",
    rating: 5,
    title: "Familiar kitchen smell",
    text: "Strong mustard note, just how we like it for sabzi. Bottle was packed carefully.",
    date: "18 Sep 2026",
    verified: true,
  },
  {
    id: "r5",
    productId: "p-mustard",
    name: "Vikram P.",
    rating: 4,
    title: "Everyday bottle",
    text: "Goes into pickles and stir-fries at home. Will put it on a monthly schedule next.",
    date: "2 Sep 2026",
    verified: true,
  },
  {
    id: "r6",
    productId: "p-sesame",
    name: "Meera D.",
    rating: 5,
    title: "Nice finishing oil",
    text: "We drizzle it on vegetables and dals. Mild and clean taste.",
    date: "9 Sep 2026",
    verified: true,
  },
  {
    id: "r8",
    productId: "p-ghee-murrah",
    name: "Deepa L.",
    rating: 5,
    title: "Rich buffalo ghee",
    text: "Creamy texture and a full taste for roti and sweets. Jar arrived well packed.",
    date: "20 Sep 2026",
    verified: true,
  },
  {
    id: "r9",
    productId: "p-groundnut",
    name: "Arjun T.",
    rating: 5,
    title: "Good everyday oil",
    text: "Clean for frying and tadka. The bottle looks exactly like the farm label.",
    date: "14 Sep 2026",
    verified: true,
  },
  {
    id: "r7",
    productId: "p-atta",
    name: "Kavita N.",
    rating: 5,
    title: "Soft rotis",
    text: "Atta works well for the daily dough. Soft texture, and the bag was sealed.",
    date: "15 Sep 2026",
    verified: true,
  },
];

export function reviewsForProduct(productId: string): ProductReview[] {
  const list = productReviews.filter((review) => review.productId === productId);
  if (list.length > 0) return list;
  return [
    {
      id: `fallback-1-${productId}`,
      productId,
      name: "Household order",
      rating: 5,
      title: "From a recent order",
      text: "Arrived on time, packed well, and fits the everyday kitchen.",
      date: "Sep 2026",
      verified: true,
    },
    {
      id: `fallback-2-${productId}`,
      productId,
      name: "Repeat customer",
      rating: 4,
      title: "Will order again",
      text: "Simple ordering, clear size on the label, and useful for the weekly cook.",
      date: "Aug 2026",
      verified: true,
    },
  ];
}
