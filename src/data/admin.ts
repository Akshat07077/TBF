import type {
  AdminCoupon,
  AdminCustomer,
  AdminOrder,
  AdminProduct,
  AdminSubscription,
} from "@/types";

export const adminOrders: AdminOrder[] = [
  { id: "TBF1042", customer: "Household A", items: "A2 Gir Cow Desi Ghee, Yellow Mustard Oil", itemCount: 2, amount: 850, payment: "UPI", delivery: "Morning slot", status: "Out for Delivery" },
  { id: "TBF1041", customer: "Household B", items: "Murrah Buffalo Ghee, Sesame Oil", itemCount: 2, amount: 1080, payment: "Cash on Delivery", delivery: "Evening slot", status: "Packed" },
  { id: "TBF1038", customer: "Household C", items: "Mustard Oil, Groundnut Oil", itemCount: 2, amount: 490, payment: "UPI", delivery: "Morning slot", status: "Confirmed" },
  { id: "TBF1036", customer: "Household D", items: "Milk, Eggs", itemCount: 2, amount: 220, payment: "Card", delivery: "Morning slot", status: "Delivered" },
  { id: "TBF1033", customer: "Household E", items: "Mangoes, Bananas", itemCount: 2, amount: 215, payment: "UPI", delivery: "Evening slot", status: "Delivered" },
  { id: "TBF1029", customer: "Household F", items: "Onions, Potatoes, Coriander", itemCount: 3, amount: 120, payment: "Cash on Delivery", delivery: "Morning slot", status: "Pending" },
  { id: "TBF1024", customer: "Household A", items: "White Butter, Curd", itemCount: 2, amount: 248, payment: "UPI", delivery: "Morning slot", status: "Cancelled" },
  { id: "TBF1018", customer: "Household B", items: "Ghee subscription refill", itemCount: 1, amount: 640, payment: "UPI", delivery: "Morning slot", status: "Delivered" },
];

export const adminSubscriptions: AdminSubscription[] = [
  { id: "SUB-21", customer: "Household A", product: "A2 Gir Cow Desi Ghee", quantity: "1 L", frequency: "Monthly", deliveryDay: "1st", nextDelivery: "1 Nov", status: "Active" },
  { id: "SUB-18", customer: "Household B", product: "Cold-Pressed Yellow Mustard Oil", quantity: "1 L", frequency: "Monthly", deliveryDay: "1st", nextDelivery: "1 Nov", status: "Active" },
  { id: "SUB-16", customer: "Household C", product: "A2 Desi Murrah Buffalo Ghee", quantity: "1 L", frequency: "Monthly", deliveryDay: "15th", nextDelivery: "15 Oct", status: "Active" },
  { id: "SUB-14", customer: "Household D", product: "Cold-Pressed Sesame Oil", quantity: "1 L", frequency: "Monthly", deliveryDay: "1st", nextDelivery: "1 Nov", status: "Paused" },
  { id: "SUB-11", customer: "Household E", product: "Fresh Paneer", quantity: "200 g", frequency: "Weekly", deliveryDay: "Friday", nextDelivery: "Friday", status: "Active" },
  { id: "SUB-07", customer: "Household F", product: "Palak", quantity: "2 bunches", frequency: "Weekly", deliveryDay: "Tuesday", nextDelivery: "—", status: "Cancelled" },
];

export const adminCustomers: AdminCustomer[] = [
  { id: "CUS-01", name: "Household A", since: "Jan 2026", orders: 28, subscriptions: 2, spend: 6420 },
  { id: "CUS-02", name: "Household B", since: "Mar 2026", orders: 14, subscriptions: 1, spend: 3180 },
  { id: "CUS-03", name: "Household C", since: "Apr 2026", orders: 9, subscriptions: 1, spend: 2460 },
  { id: "CUS-04", name: "Household D", since: "Jun 2026", orders: 6, subscriptions: 1, spend: 980 },
  { id: "CUS-05", name: "Household E", since: "Jul 2026", orders: 4, subscriptions: 0, spend: 740 },
  { id: "CUS-06", name: "Household F", since: "Aug 2026", orders: 3, subscriptions: 0, spend: 410 },
];

export const adminCoupons: AdminCoupon[] = [
  { id: "CP-1", code: "WELCOME", detail: "₹50 off a first order above ₹399", status: "Active" },
  { id: "CP-2", code: "BASKET40", detail: "Free delivery this week", status: "Paused" },
  { id: "CP-3", code: "MORNING", detail: "₹30 off a morning slot", status: "Active" },
];

export const adminInventorySeed: AdminProduct[] = [
  { id: "p-ghee-500", name: "A2 Gir Cow Desi Ghee", category: "Ghee", price: 640, unit: "1 L", stock: 48, status: "In stock" },
  { id: "p-ghee-murrah", name: "A2 Desi Murrah Buffalo Ghee", category: "Ghee", price: 720, unit: "1 L", stock: 32, status: "In stock" },
  { id: "p-mustard", name: "Cold-Pressed Yellow Mustard Oil", category: "Oils", price: 210, unit: "1 L", stock: 36, status: "In stock" },
  { id: "p-groundnut", name: "Cold-Pressed Groundnut Oil", category: "Oils", price: 280, unit: "1 L", stock: 28, status: "In stock" },
  { id: "p-sesame", name: "Cold-Pressed Sesame Oil", category: "Oils", price: 360, unit: "1 L", stock: 18, status: "Low" },
  { id: "p-atta", name: "Chakki Atta", category: "Farm Essentials", price: 52, unit: "1 kg", stock: 60, status: "In stock" },
  { id: "p-palak", name: "Palak", category: "Vegetables", price: 20, unit: "1 bunch", stock: 30, status: "In stock" },
  { id: "p-mango", name: "Seasonal Mangoes", category: "Fruits", price: 160, unit: "1 kg", stock: 15, status: "In stock" },
  { id: "p-tomato", name: "Red Tomatoes", category: "Vegetables", price: 36, unit: "1 kg", stock: 48, status: "In stock" },
  { id: "p-coconut", name: "Coconut", category: "Fruits", price: 42, unit: "1 pc", stock: 0, status: "Out" },
];

export const deliveryAreas = [
  { id: "area-1", name: "Area to be added", window: "Morning · 8:00–11:00", active: true },
  { id: "area-2", name: "Second area to be added", window: "Evening · 4:00–7:00", active: true },
  { id: "area-3", name: "Third area to be added", window: "Not scheduled yet", active: false },
];
