export const trustItems = [
  {
    index: "01",
    title: "Freshly sourced",
    text: "Carefully selected products.",
  },
  {
    index: "02",
    title: "Quality first",
    text: "Products chosen with care.",
  },
  {
    index: "03",
    title: "Convenient delivery",
    text: "Essentials brought to your doorstep.",
  },
  {
    index: "04",
    title: "Flexible subscriptions",
    text: "Set a schedule. We repeat the order.",
  },
];

export const plans = [
  {
    id: "daily" as const,
    name: "Daily",
    text: "Perfect for everyday essentials",
  },
  {
    id: "weekly" as const,
    name: "Weekly",
    text: "Great for weekly household needs",
  },
  {
    id: "monthly" as const,
    name: "Monthly",
    text: "The usual rhythm for ghee and oil",
  },
];

export const subscriptionBenefits = [
  "Automatic recurring orders",
  "Flexible schedules",
  "Pause or skip anytime",
  "Change quantities",
  "Easy subscription management",
];

export const brandValues = [
  { title: "Freshness you can trust", text: "Thoughtfully selected products for everyday kitchens." },
  { title: "From farm to doorstep", text: "A simpler journey from producer to home." },
  { title: "Made for everyday life", text: "Easy ordering and convenient delivery." },
  { title: "Built around quality", text: "Products selected with care." },
];

export const howItWorks = [
  { step: "01", title: "Choose", text: "Pick what your home needs." },
  { step: "02", title: "Order", text: "Checkout in a few simple steps." },
  { step: "03", title: "Schedule", text: "Choose when you would like it delivered." },
  { step: "04", title: "Receive", text: "We take care of the rest." },
];

export const baskets = [
  {
    id: "ghee-oil",
    name: "Ghee & Oil Basket",
    text: "The jar and bottles a kitchen reorders.",
    productIds: ["p-ghee-500", "p-mustard", "p-sesame"],
  },
  {
    id: "daily-kitchen",
    name: "The Daily Kitchen",
    text: "Milk, curd, and eggs for the morning.",
    productIds: ["p-milk", "p-curd", "p-eggs"],
  },
  {
    id: "family",
    name: "The Family Basket",
    text: "A jar of ghee, with atta and rice.",
    productIds: ["p-ghee-500", "p-atta", "p-rice"],
  },
];

export const farmFrames = [
  { src: "/images/brand/ghee-1.jpg", alt: "Three Brothers Farm ghee jar beside khichdi" },
  { src: "/images/brand/ghee-2.jpg", alt: "Three Brothers Farm ghee jar beside mysore pak" },
  { src: "/images/brand/ghee-3.jpg", alt: "Three Brothers Farm A2 Gir Cow Desi Ghee jar beside besan ladoo" },
  { src: "/images/brand/ghee-4.jpg", alt: "Three Brothers Farm ghee jar beside litti chokha" },
];

export const journey = [
  {
    step: "01",
    title: "Farm",
    text: "The order starts with what the farm has ready.",
    image: "/images/farm.jpg",
    imageAlt: "A wheat field at sunrise",
  },
  {
    step: "02",
    title: "Careful selection",
    text: "Each item is checked before it is packed.",
    image: "/images/selection.jpg",
    imageAlt: "Baskets of fresh vegetables",
  },
  {
    step: "03",
    title: "Delivery",
    text: "The basket leaves in a morning or evening window.",
    image: "/images/brand/ghee-2.jpg",
    imageAlt: "Three Brothers Farm ghee jar beside mysore pak",
  },
  {
    step: "04",
    title: "Your home",
    text: "It arrives at home, and the next order stays in your hands.",
    image: "/images/brand/ghee-3.jpg",
    imageAlt: "Three Brothers Farm A2 Gir Cow Desi Ghee jar",
  },
];

export const deliverySlots = [
  { id: "tm-am", label: "Tomorrow, 8:00 AM – 11:00 AM" },
  { id: "tm-pm", label: "Tomorrow, 4:00 PM – 7:00 PM" },
  { id: "da-am", label: "Day after tomorrow, 8:00 AM – 11:00 AM" },
];

export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
