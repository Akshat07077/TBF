export const trustItems = [
  {
    index: "01",
    title: "Farm sourced",
    text: "Carefully selected ingredients.",
  },
  {
    index: "02",
    title: "Traditionally processed",
    text: "Time-tested methods.",
  },
  {
    index: "03",
    title: "Quality first",
    text: "Handled with care.",
  },
  {
    index: "04",
    title: "Delivered to your door",
    text: "Simple online ordering.",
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
  { title: "Farm-first sourcing", text: "The kitchen list starts with what the farm has ready." },
  { title: "Traditional methods", text: "Prepared the way each product is made." },
  { title: "Careful processing", text: "Checked before it is packed for an order." },
  { title: "Honest everyday food", text: "Ingredients for the meals you already cook." },
];

export const howItWorks = [
  { step: "01", title: "Choose", text: "Choose your essentials." },
  { step: "02", title: "Order", text: "Add them to your basket." },
  { step: "03", title: "Schedule", text: "Select a delivery window." },
  { step: "04", title: "Receive", text: "It arrives at your doorstep." },
];

export const baskets = [
  {
    id: "ghee-oil",
    name: "The Ghee & Oil Set",
    text: "The jar and the bottles a kitchen reorders.",
    productIds: ["p-ghee-500", "p-mustard", "p-sesame"],
  },
  {
    id: "everyday",
    name: "Everyday Essentials",
    text: "Atta, rice, and mustard oil for the daily meal.",
    productIds: ["p-atta", "p-rice", "p-mustard"],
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
    title: "Source",
    text: "The order starts with what the farm has ready.",
    image: "/images/farm.jpg",
    imageAlt: "A wheat field at sunrise",
  },
  {
    step: "02",
    title: "Process",
    text: "Each product is prepared for the kitchen, then checked.",
    image: "/images/brand/ghee-2.jpg",
    imageAlt: "Three Brothers Farm ghee jar beside mysore pak",
  },
  {
    step: "03",
    title: "Pack",
    text: "The basket is packed for the delivery window you choose.",
    image: "/images/selection.jpg",
    imageAlt: "Baskets of fresh vegetables",
  },
  {
    step: "04",
    title: "Kitchen",
    text: "It arrives for the daily meal, and the next order stays in your hands.",
    image: "/images/brand/ghee-3.jpg",
    imageAlt: "Three Brothers Farm A2 Gir Cow Desi Ghee jar",
  },
];

export const processSteps = [
  { step: "01", title: "Carefully selected", text: "Ingredients chosen for everyday cooking." },
  { step: "02", title: "Traditional methods", text: "Prepared the way each product is made." },
  { step: "03", title: "Quality checked", text: "Looked over before it leaves the farm." },
  { step: "04", title: "Packed for your kitchen", text: "Ready for the meal you are cooking." },
];

export const deliverySlots = [
  { id: "tm-am", label: "Tomorrow, 8:00 AM – 11:00 AM" },
  { id: "tm-pm", label: "Tomorrow, 4:00 PM – 7:00 PM" },
  { id: "da-am", label: "Day after tomorrow, 8:00 AM – 11:00 AM" },
];

export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
