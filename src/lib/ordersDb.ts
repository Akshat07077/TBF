import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { clearCart, resolveCart } from "@/lib/cartDb";
import { toDbFrequency, toDbMode } from "@/lib/api";
import { businessConfig } from "@/lib/businessConfig";
import { nextOrderId } from "@/lib/format";
import type { PaymentMethod, PlacedOrder } from "@/types";

function paymentDb(method: PaymentMethod) {
  if (method === "upi") return "UPI" as const;
  if (method === "card") return "CARD" as const;
  return "COD" as const;
}

export async function placeOrder(input: {
  customerName: string;
  phone: string;
  email?: string;
  addressLine: string;
  area?: string;
  city: string;
  pincode: string;
  payment: PaymentMethod;
}) {
  const user = await getSessionUser();
  const { cart } = await resolveCart();
  const items = await prisma.cartItem.findMany({
    where: { cartId: cart.id },
    include: { product: true },
  });
  if (!items.length) throw new Error("EMPTY_CART");

  const resolved = items.map((item) => ({
    ...item,
    price: item.product.price,
    name: item.product.name,
    unit: item.product.unit,
    lineTotal: item.product.price * item.quantity,
  }));
  const subtotal = resolved.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery =
    subtotal === 0 || subtotal >= businessConfig.freeDeliveryThreshold ? 0 : businessConfig.deliveryFee;
  const math = { subtotal, delivery, total: subtotal + delivery };

  const id = nextOrderId();
  const order = await prisma.$transaction(async (tx) => {
    for (const item of items) {
      if (item.product.stock < item.quantity) throw new Error(`STOCK:${item.product.name}`);
      await tx.product.update({
        where: { id: item.productId },
        data: {
          stock: { decrement: item.quantity },
          available: item.product.stock - item.quantity > 0 ? item.product.available : false,
        },
      });
    }

    const created = await tx.order.create({
      data: {
        id,
        userId: user?.id,
        customerName: input.customerName,
        phone: input.phone,
        email: input.email || user?.email || "",
        addressLine: input.addressLine,
        area: input.area || "",
        city: input.city,
        pincode: input.pincode,
        slotLabel: "Arranged after confirmation",
        payment: paymentDb(input.payment),
        status: "CONFIRMED",
        subtotal: math.subtotal,
        deliveryFee: math.delivery,
        total: math.total,
        items: {
          create: resolved.map((item) => ({
            productId: item.productId,
            name: item.name,
            unit: item.unit,
            quantity: item.quantity,
            price: item.price,
            mode: toDbMode(item.mode === "SUBSCRIBE" ? "subscribe" : "once"),
            frequency: toDbFrequency(item.frequency?.toLowerCase()) ?? undefined,
            deliveryDay: item.deliveryDay ?? undefined,
          })),
        },
      },
      include: { items: true },
    });

    for (const item of items.filter((row) => row.mode === "SUBSCRIBE" && row.frequency)) {
      await tx.subscription.create({
        data: {
          userId: user?.id,
          customerName: input.customerName,
          productId: item.productId,
          quantity: item.quantity,
          unit: item.product.unit,
          frequency: item.frequency!,
          deliveryDay: item.deliveryDay || "1st",
          status: "ACTIVE",
        },
      });
    }

    return created;
  });

  await clearCart();

  const placed: PlacedOrder = {
    id: order.id,
    createdAt: order.createdAt.toISOString(),
    customerName: order.customerName,
    phone: order.phone,
    email: order.email,
    addressLine: order.addressLine,
    area: order.area,
    city: order.city,
    pincode: order.pincode,
    slotLabel: order.slotLabel,
    payment: input.payment,
    lines: order.items.map((item) => ({
      name: item.name,
      unit: item.unit,
      quantity: item.quantity,
      price: item.price,
      mode: item.mode === "SUBSCRIBE" ? "subscribe" : "once",
      frequency: item.frequency ? (item.frequency.toLowerCase() as "daily" | "weekly" | "monthly") : undefined,
      deliveryDay: item.deliveryDay ?? undefined,
    })),
    subtotal: order.subtotal,
    delivery: order.deliveryFee,
    total: order.total,
  };

  return placed;
}

export async function listOrdersForUser() {
  const user = await getSessionUser();
  if (!user) return [] as PlacedOrder[];
  const rows = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  return rows.map((order) => ({
    id: order.id,
    createdAt: order.createdAt.toISOString(),
    customerName: order.customerName,
    phone: order.phone,
    email: order.email,
    addressLine: order.addressLine,
    area: order.area,
    city: order.city,
    pincode: order.pincode,
    slotLabel: order.slotLabel,
    payment: (order.payment === "UPI" ? "upi" : order.payment === "CARD" ? "card" : "cod") as PaymentMethod,
    lines: order.items.map((item) => ({
      name: item.name,
      unit: item.unit,
      quantity: item.quantity,
      price: item.price,
      mode: (item.mode === "SUBSCRIBE" ? "subscribe" : "once") as "once" | "subscribe",
      frequency: item.frequency ? (item.frequency.toLowerCase() as "daily" | "weekly" | "monthly") : undefined,
      deliveryDay: item.deliveryDay ?? undefined,
    })),
    subtotal: order.subtotal,
    delivery: order.deliveryFee,
    total: order.total,
  }));
}
