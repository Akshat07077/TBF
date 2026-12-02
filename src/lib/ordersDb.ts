import { mapProduct } from "@/lib/mappers";
import { productSizeVariants, variantPrice } from "@/lib/productVariants";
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
  if (method === "online") return "ONLINE" as const;
  return "COD" as const;
}

function paymentClient(method: string): PaymentMethod {
  if (method === "UPI") return "upi";
  if (method === "CARD") return "card";
  if (method === "ONLINE") return "online";
  return "cod";
}

function toPlaced(order: {
  id: string;
  createdAt: Date;
  customerName: string;
  phone: string;
  email: string;
  addressLine: string;
  area: string;
  city: string;
  pincode: string;
  slotLabel: string;
  payment: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: Array<{
    name: string;
    unit: string;
    quantity: number;
    price: number;
    mode: string;
    frequency: string | null;
    deliveryDay: string | null;
  }>;
}, paymentOverride?: PaymentMethod): PlacedOrder {
  return {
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
    payment: paymentOverride ?? paymentClient(order.payment),
    lines: order.items.map((item) => ({
      name: item.name,
      unit: item.unit,
      quantity: item.quantity,
      price: item.price,
      mode: item.mode === "SUBSCRIBE" ? "subscribe" : "once",
      frequency: item.frequency
        ? (item.frequency.toLowerCase() as "daily" | "weekly" | "monthly")
        : undefined,
      deliveryDay: item.deliveryDay ?? undefined,
    })),
    subtotal: order.subtotal,
    delivery: order.deliveryFee,
    total: order.total,
  };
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

  const resolved = items.map((item) => {
    const variant = productSizeVariants(mapProduct(item.product)).find((size) => size.id === item.sizeId);
    return {
      ...item,
      price: variant ? variantPrice(item.product.price, variant) : item.product.price,
      name: item.product.name,
      unit: variant?.label ?? item.product.unit,
    };
  });
  const subtotal = resolved.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery =
    subtotal === 0 || subtotal >= businessConfig.freeDeliveryThreshold ? 0 : businessConfig.deliveryFee;
  const math = { subtotal, delivery, total: subtotal + delivery };

  const id = nextOrderId();
  const order = await prisma.$transaction(async (tx) => {
    for (const item of [...items].sort((a, b) => a.productId.localeCompare(b.productId))) {
      const updated = await tx.product.updateMany({
        where: { id: item.productId, available: true, stock: { gte: item.quantity } },
        data: { stock: { decrement: item.quantity } },
      });
      if (updated.count !== 1) throw new Error(`STOCK:${item.product.name}`);
      await tx.product.updateMany({
        where: { id: item.productId, stock: 0 },
        data: { available: false },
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
        paymentStatus: input.payment === "cod" ? "UNPAID" : "PAID",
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

    for (const item of resolved.filter((row) => row.mode === "SUBSCRIBE" && row.frequency)) {
      await tx.subscription.create({
        data: {
          userId: user?.id,
          customerName: input.customerName,
          productId: item.productId,
          quantity: item.quantity,
          unit: item.unit,
          frequency: item.frequency!,
          deliveryDay: item.deliveryDay || "1st",
          status: "ACTIVE",
        },
      });
    }

    return created;
  });

  await clearCart();
  return toPlaced(order, input.payment);
}

/** Reserve stock and create a PENDING order for Cashfree checkout. Cart stays until paid. */
export async function createPendingOnlineOrder(input: {
  customerName: string;
  phone: string;
  email?: string;
  addressLine: string;
  area?: string;
  city: string;
  pincode: string;
}) {
  const user = await getSessionUser();
  const { cart } = await resolveCart();
  const items = await prisma.cartItem.findMany({
    where: { cartId: cart.id },
    include: { product: true },
  });
  if (!items.length) throw new Error("EMPTY_CART");

  const resolved = items.map((item) => {
    const variant = productSizeVariants(mapProduct(item.product)).find((size) => size.id === item.sizeId);
    return {
      ...item,
      price: variant ? variantPrice(item.product.price, variant) : item.product.price,
      name: item.product.name,
      unit: variant?.label ?? item.product.unit,
    };
  });
  const subtotal = resolved.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery =
    subtotal === 0 || subtotal >= businessConfig.freeDeliveryThreshold ? 0 : businessConfig.deliveryFee;
  const math = { subtotal, delivery, total: subtotal + delivery };
  const id = nextOrderId();

  const order = await prisma.$transaction(async (tx) => {
    for (const item of [...items].sort((a, b) => a.productId.localeCompare(b.productId))) {
      const updated = await tx.product.updateMany({
        where: { id: item.productId, available: true, stock: { gte: item.quantity } },
        data: { stock: { decrement: item.quantity } },
      });
      if (updated.count !== 1) throw new Error(`STOCK:${item.product.name}`);
      await tx.product.updateMany({
        where: { id: item.productId, stock: 0 },
        data: { available: false },
      });
    }

    return tx.order.create({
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
        payment: "ONLINE",
        paymentStatus: "UNPAID",
        status: "PENDING",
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
  });

  return {
    order: toPlaced(order, "online"),
    customerId: user?.id || `guest_${input.phone}`,
    cartId: cart.id,
  };
}

export async function attachCashfreeSession(orderId: string, cashfreeOrderId: string) {
  await prisma.order.update({
    where: { id: orderId },
    data: { cashfreeOrderId },
  });
}

export async function confirmOnlinePayment(orderId: string) {
  const existing = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!existing) throw new Error("ORDER_NOT_FOUND");
  if (existing.paymentStatus === "PAID" && existing.status !== "PENDING") {
    return toPlaced(existing, "online");
  }
  if (existing.payment !== "ONLINE") throw new Error("NOT_ONLINE_ORDER");

  const order = await prisma.$transaction(async (tx) => {
    const updated = await tx.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: "PAID",
        status: "CONFIRMED",
      },
      include: { items: true },
    });

    for (const item of updated.items.filter((row) => row.mode === "SUBSCRIBE" && row.frequency && row.productId)) {
      await tx.subscription.create({
        data: {
          userId: updated.userId ?? undefined,
          customerName: updated.customerName,
          productId: item.productId!,
          quantity: item.quantity,
          unit: item.unit,
          frequency: item.frequency!,
          deliveryDay: item.deliveryDay || "1st",
          status: "ACTIVE",
        },
      });
    }

    return updated;
  });

  await clearCart();
  return toPlaced(order, "online");
}

export async function failOnlinePayment(orderId: string) {
  const existing = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!existing) throw new Error("ORDER_NOT_FOUND");
  if (existing.paymentStatus === "PAID") return toPlaced(existing, "online");
  if (existing.status === "CANCELLED") return toPlaced(existing, "online");

  const order = await prisma.$transaction(async (tx) => {
    for (const item of existing.items) {
      if (!item.productId) continue;
      const product = await tx.product.findUnique({ where: { id: item.productId } });
      if (!product) continue;
      await tx.product.update({
        where: { id: item.productId },
        data: {
          stock: { increment: item.quantity },
          available: true,
        },
      });
    }

    return tx.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: "FAILED",
        status: "CANCELLED",
      },
      include: { items: true },
    });
  });

  return toPlaced(order, "online");
}

export async function getOrderById(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order) return null;
  return order;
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
  return rows.map((order) => toPlaced(order));
}
