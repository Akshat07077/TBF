import type { Category } from "@/types";

export const categories: Category[] = [
  {
    slug: "ghee",
    name: "Ghee",
    description: "Jars and tins for the daily meal. Sizes are placeholders until the farm confirms its packs.",
    image: "/images/ghee-jar.jpg",
    imageAlt: "A jar of ghee with a spoon",
  },
  {
    slug: "oils",
    name: "Oils",
    description: "Mustard oil and sesame oil for everyday cooking.",
    image: "/images/mustard-oil.jpg",
    imageAlt: "A jar of mustard oil beside mustard seeds",
  },
  {
    slug: "dairy",
    name: "Dairy",
    description: "Milk, curd, paneer, and white butter, alongside the ghee.",
    image: "/images/milk.jpg",
    imageAlt: "Milk poured from a glass jug into a tumbler",
  },
  {
    slug: "vegetables",
    name: "Vegetables",
    description: "Greens, onions, tomatoes, and roots for the daily cook.",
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
    slug: "farm-essentials",
    name: "Farm Essentials",
    description: "Eggs, atta, rice, and honey for the pantry.",
    image: "/images/eggs.jpg",
    imageAlt: "A bowl of brown eggs",
  },
];
