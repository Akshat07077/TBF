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
    text: "Convenient monthly planning",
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
    image: "/images/carrots.jpg",
    imageAlt: "A bunch of carrots ready to pack",
  },
  {
    step: "04",
    title: "Your home",
    text: "You receive it, and you stay in control of the next one.",
    image: "/images/milk.jpg",
    imageAlt: "Milk poured at the table",
  },
];

export const sampleNotes = [
  {
    id: "n1",
    quote: "The milk arrives before breakfast, and I can skip a day when we are travelling.",
    name: "Sample customer",
    detail: "Weekly milk",
  },
  {
    id: "n2",
    quote: "Paneer and vegetables on a weekly order means one less list to write on Sunday.",
    name: "Sample customer",
    detail: "Weekly household basket",
  },
];

export const deliverySlots = [
  { id: "tm-am", label: "Tomorrow, 8:00 AM – 11:00 AM" },
  { id: "tm-pm", label: "Tomorrow, 4:00 PM – 7:00 PM" },
  { id: "da-am", label: "Day after tomorrow, 8:00 AM – 11:00 AM" },
];

export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
