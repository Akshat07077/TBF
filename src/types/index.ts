export type CategorySlug = "ghee" | "oils" | "honey";

export type Frequency = "daily" | "weekly" | "monthly";

export type PurchaseMode = "once" | "subscribe";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  description: string;
  /** Short paragraph under the title on the product page. */
  summary?: string;
  /** Longer description for the About / Description section. */
  about?: string;
  details: string[];
  price: number;
  /** Optional MRP for strikethrough / save badge on cards. */
  compareAtPrice?: number;
  unit: string;
  stock: number;
  image: string;
  imageAlt: string;
  rating: number;
  reviews: number;
  available: boolean;
  subscriptionAvailable: boolean;
  featured?: boolean;
  /** Card badge: bestseller gold / new arrival. */
  badge?: "bestseller" | "new";
  /** Up to 3 short USP labels under the card image. */
  highlights?: [string, string, string] | string[];
};

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type CartLine = {
  id: string;
  productId: string;
  quantity: number;
  mode: PurchaseMode;
  frequency?: Frequency;
  deliveryDay?: string;
  startDate?: string;
  /** Selected size variant id (500ml | 1l | 5l). Defaults to "1l". */
  sizeId?: string;
  /** Variant-adjusted unit price (paise-free rupees). Stored client-side only. */
  unitPrice?: number;
};

export type PaymentMethod = "upi" | "card" | "cod" | "online";

export type PlacedOrder = {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  addressLine: string;
  area: string;
  city: string;
  pincode: string;
  slotLabel: string;
  payment: PaymentMethod;
  lines: Array<{
    name: string;
    unit: string;
    quantity: number;
    price: number;
    mode: PurchaseMode;
    frequency?: Frequency;
    deliveryDay?: string;
  }>;
  subtotal: number;
  delivery: number;
  total: number;
};

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Packed"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export type SubscriptionStatus = "Active" | "Paused" | "Cancelled";

export type AdminOrder = {
  id: string;
  customer: string;
  items: string;
  itemCount: number;
  amount: number;
  payment: string;
  delivery: string;
  status: OrderStatus;
};

export type AdminSubscription = {
  id: string;
  customer: string;
  product: string;
  quantity: string;
  frequency: string;
  deliveryDay: string;
  nextDelivery: string;
  status: SubscriptionStatus;
};

export type AdminCustomer = {
  id: string;
  name: string;
  since: string;
  orders: number;
  subscriptions: number;
  spend: number;
};

export type AdminCoupon = {
  id: string;
  code: string;
  detail: string;
  status: "Active" | "Paused";
};

export type AdminProduct = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  stock: number;
  status: "In stock" | "Low" | "Out";
};
