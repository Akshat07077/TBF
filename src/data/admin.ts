import type {
  AdminCoupon,
  AdminCustomer,
  AdminOrder,
  AdminProduct,
  AdminSubscription,
} from "@/types";

export const adminOrders: AdminOrder[] = [
  { id: "TBF1042", customer: "Sample customer A", items: "Milk, Curd, Eggs", itemCount: 3, amount: 268, payment: "UPI", delivery: "Morning slot", status: "Out for Delivery" },
  { id: "TBF1041", customer: "Sample customer B", items: "Paneer, Palak, Tomatoes", itemCount: 3, amount: 212, payment: "Cash on Delivery", delivery: "Evening slot", status: "Packed" },
  { id: "TBF1038", customer: "Sample customer C", items: "Atta, Rice, Honey", itemCount: 3, amount: 370, payment: "UPI", delivery: "Morning slot", status: "Confirmed" },
  { id: "TBF1036", customer: "Sample customer D", items: "Milk, Eggs", itemCount: 2, amount: 220, payment: "Card", delivery: "Morning slot", status: "Delivered" },
  { id: "TBF1033", customer: "Sample customer E", items: "Mangoes, Bananas", itemCount: 2, amount: 215, payment: "UPI", delivery: "Evening slot", status: "Delivered" },
  { id: "TBF1029", customer: "Sample customer F", items: "Onions, Potatoes, Coriander", itemCount: 3, amount: 120, payment: "Cash on Delivery", delivery: "Morning slot", status: "Pending" },
  { id: "TBF1024", customer: "Sample customer A", items: "White Butter, Curd", itemCount: 2, amount: 248, payment: "UPI", delivery: "Morning slot", status: "Cancelled" },
  { id: "TBF1018", customer: "Sample customer B", items: "Milk subscription refill", itemCount: 1, amount: 136, payment: "UPI", delivery: "Morning slot", status: "Delivered" },
];

export const adminSubscriptions: AdminSubscription[] = [
  { id: "SUB-21", customer: "Sample customer A", product: "Farm Fresh Milk", quantity: "2 L", frequency: "Daily", deliveryDay: "Every day", nextDelivery: "Tomorrow", status: "Active" },
  { id: "SUB-18", customer: "Sample customer B", product: "Farm Eggs", quantity: "6 pcs", frequency: "Weekly", deliveryDay: "Monday", nextDelivery: "Monday", status: "Active" },
  { id: "SUB-16", customer: "Sample customer C", product: "Chakki Atta", quantity: "2 kg", frequency: "Monthly", deliveryDay: "1st", nextDelivery: "1 Nov", status: "Active" },
  { id: "SUB-14", customer: "Sample customer D", product: "Set Curd", quantity: "400 g", frequency: "Weekly", deliveryDay: "Wednesday", nextDelivery: "Wednesday", status: "Paused" },
  { id: "SUB-11", customer: "Sample customer E", product: "Fresh Paneer", quantity: "200 g", frequency: "Weekly", deliveryDay: "Friday", nextDelivery: "Friday", status: "Active" },
  { id: "SUB-07", customer: "Sample customer F", product: "Palak", quantity: "2 bunches", frequency: "Weekly", deliveryDay: "Tuesday", nextDelivery: "—", status: "Cancelled" },
];

export const adminCustomers: AdminCustomer[] = [
  { id: "CUS-01", name: "Sample customer A", since: "Jan 2026", orders: 28, subscriptions: 2, spend: 6420 },
  { id: "CUS-02", name: "Sample customer B", since: "Mar 2026", orders: 14, subscriptions: 1, spend: 3180 },
  { id: "CUS-03", name: "Sample customer C", since: "Apr 2026", orders: 9, subscriptions: 1, spend: 2460 },
  { id: "CUS-04", name: "Sample customer D", since: "Jun 2026", orders: 6, subscriptions: 1, spend: 980 },
  { id: "CUS-05", name: "Sample customer E", since: "Jul 2026", orders: 4, subscriptions: 0, spend: 740 },
  { id: "CUS-06", name: "Sample customer F", since: "Aug 2026", orders: 3, subscriptions: 0, spend: 410 },
];

export const adminCoupons: AdminCoupon[] = [
  { id: "CP-1", code: "WELCOME", detail: "Sample code · ₹50 off a first order above ₹399", status: "Active" },
  { id: "CP-2", code: "BASKET40", detail: "Sample code · free delivery this week", status: "Paused" },
  { id: "CP-3", code: "MORNING", detail: "Sample code · ₹30 off a morning slot", status: "Active" },
];

export const adminInventorySeed: AdminProduct[] = [
  { id: "p-milk", name: "Farm Fresh Milk", category: "Dairy", price: 68, unit: "1 L", stock: 86, status: "In stock" },
  { id: "p-paneer", name: "Fresh Paneer", category: "Dairy", price: 120, unit: "200 g", stock: 24, status: "In stock" },
  { id: "p-eggs", name: "Farm Eggs", category: "Farm Essentials", price: 84, unit: "6 pcs", stock: 40, status: "In stock" },
  { id: "p-curd", name: "Set Curd", category: "Dairy", price: 48, unit: "400 g", stock: 18, status: "Low" },
  { id: "p-butter", name: "White Butter", category: "Dairy", price: 160, unit: "200 g", stock: 12, status: "Low" },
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
