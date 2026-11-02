/**
 * Replace these values with the farm’s own details.
 * Leave a field blank and the site shows a clear placeholder instead of invented information.
 */
export const businessConfig = {
  name: "Three Brothers Farms",
  shortName: "Three Brothers",
  tagline: "A2 bilona ghee and cold-pressed oils from the farm kitchen.",
  supportLine: "Fresh farm products delivered to your door.",
  whatsapp: "",
  phone: "",
  email: "",
  address: "",
  instagram: "https://www.instagram.com/threebrothersfarmindia/",
  hours: "7:00 AM – 7:00 PM",
  hoursNote: "Shown as a placeholder. Update the hours in business settings.",
  deliveryFee: 40,
  freeDeliveryThreshold: 499,
  morningWindow: "8:00 AM – 11:00 AM",
  placeholders: {
    phone: "Phone number to be added",
    email: "Email address to be added",
    address: "Farm and store address to be added",
    whatsapp: "WhatsApp number to be added",
    instagram: "Instagram handle to be added",
  },
} as const;

export const defaultWhatsappMessage = `Hi ${businessConfig.name}, I would like to know more about your products.`;

export function whatsappHref(message: string = defaultWhatsappMessage) {
  const text = encodeURIComponent(message);
  const number = businessConfig.whatsapp.replace(/\D/g, "");
  if (!number) return `https://api.whatsapp.com/send?text=${text}`;
  return `https://wa.me/${number}?text=${text}`;
}

export function productWhatsappMessage(name: string, unit: string) {
  return `Hi ${businessConfig.name}, I would like to order ${name} (${unit}).`;
}
