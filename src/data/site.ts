export const trustItems = [
  {
    index: "01",
    title: "Freshly sourced",
    text: "Carefully selected products for your home.",
  },
  {
    index: "02",
    title: "Flexible delivery",
    text: "Choose delivery schedules that work for you.",
  },
  {
    index: "03",
    title: "Easy ordering",
    text: "Simple checkout and convenient payments.",
  },
  {
    index: "04",
    title: "Subscription ready",
    text: "Set recurring deliveries and forget the hassle.",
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
  "Flexible delivery schedules",
  "Pause or skip anytime",
  "Easy subscription management",
  "No need to reorder every time",
];

export const journey = [
  {
    step: "01",
    title: "Farm",
    text: "Orders are gathered from the day’s produce.",
    image: "/images/farm.jpg",
    imageAlt: "A wheat field at sunrise",
  },
  {
    step: "02",
    title: "Careful selection",
    text: "Items are checked before they are packed.",
    image: "/images/selection.jpg",
    imageAlt: "Baskets of fresh vegetables",
  },
  {
    step: "03",
    title: "Delivery",
    text: "The basket leaves in a morning or evening slot.",
    image: "/images/ghee-tin.jpg",
    imageAlt: "A tin of ghee ready to pack",
  },
  {
    step: "04",
    title: "Your home",
    text: "You receive it, and you stay in control of the next one.",
    image: "/images/ghee-jar.jpg",
    imageAlt: "A jar of ghee at the table",
  },
];

export const sampleNotes = [
  {
    id: "n1",
    quote: "The ghee arrives before we run out, and I can skip a month when we travel.",
    name: "Sample customer",
    detail: "Monthly ghee",
  },
  {
    id: "n2",
    quote: "Mustard oil on a monthly order means one less bottle to remember.",
    name: "Sample customer",
    detail: "Monthly oil",
  },
];

export const deliverySlots = [
  { id: "tm-am", label: "Tomorrow, 8:00 AM – 11:00 AM" },
  { id: "tm-pm", label: "Tomorrow, 4:00 PM – 7:00 PM" },
  { id: "da-am", label: "Day after tomorrow, 8:00 AM – 11:00 AM" },
];

export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
