import type { Category } from "@/types";

export const categories: Category[] = [
  {
    slug: "vegetables",
    name: "Vegetables",
    description: "The daily cooking basket — greens, onions, tomatoes, and roots.",
    image: "/images/selection.jpg",
    imageAlt: "Baskets of bitter gourd, cucumbers, carrots, and chillies",
  },
  {
    slug: "fruits",
    name: "Fruits",
    description: "Bananas, mangoes in season, and coconut for the kitchen.",
    image: "/images/mangoes.jpg",
    imageAlt: "A pile of ripe mangoes",
  },
  {
    slug: "dairy",
    name: "Dairy",
    description: "Milk, curd, paneer, and white butter for the home kitchen.",
    image: "/images/milk.jpg",
    imageAlt: "Milk poured from a glass jug into a tumbler",
  },
  {
    slug: "farm-essentials",
    name: "Farm Essentials",
    description: "Eggs, atta, rice, and honey for the pantry.",
    image: "/images/eggs.jpg",
    imageAlt: "A bowl of brown eggs",
  },
];
