import { requireAdmin } from "@/lib/auth";
import {
  fail,
  mapCouponLabel,
  mapFrequencyLabel,
  mapOrderStatusLabel,
  mapPaymentLabel,
  mapSubStatusLabel,
  ok,
} from "@/lib/api";
import { prisma } from "@/lib/db";
import { stockTone } from "@/lib/mappers";

export async function GET() {
  try {
    await requireAdmin();
    const [orders, subscriptions, coupons, areas, products, customers] = await Promise.all([
      prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } }),
      prisma.subscription.findMany({ include: { product: true }, orderBy: { createdAt: "desc" } }),
      prisma.coupon.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.deliveryArea.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.product.findMany({ orderBy: { name: "asc" }, include: { category: true } }),
      prisma.user.findMany({
        where: { role: "CUSTOMER" },
        include: { _count: { select: { orders: true, subscriptions: true } }, orders: { select: { total: true, status: true } } },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return ok({
      orders: orders.map((order) => ({
        id: order.id,
        customer: order.customerName,
        items: order.items.map((item) => item.name).join(", "),
        itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
        amount: order.total,
        payment: mapPaymentLabel(order.payment),
        delivery: order.slotLabel,
        status: mapOrderStatusLabel(order.status),
      })),
      subscriptions: subscriptions.map((sub) => ({
        id: sub.id,
        customer: sub.customerName,
        product: sub.product.name,
        quantity: sub.unit,
        frequency: mapFrequencyLabel(sub.frequency),
        deliveryDay: sub.deliveryDay,
        nextDelivery: sub.nextDelivery
          ? sub.nextDelivery.toLocaleDateString("en-IN", { day: "numeric", month: "short" })
          : "—",
        status: mapSubStatusLabel(sub.status),
      })),
      coupons: coupons.map((coupon) => ({
        id: coupon.id,
        code: coupon.code,
        detail: coupon.detail,
        status: mapCouponLabel(coupon.status),
      })),
      areas: areas.map((area) => ({
        id: area.id,
        name: area.name,
        window: area.window,
        active: area.active,
      })),
      products: products.map((product) => ({
        id: product.id,
        name: product.name,
        category: product.category.name,
        price: product.price,
        unit: product.unit,
        stock: product.stock,
        status: stockTone(product.stock),
      })),
      customers: customers.map((user) => ({
        id: user.id,
        name: user.name,
        since: user.createdAt.toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
        orders: user._count.orders,
        subscriptions: user._count.subscriptions,
        spend: user.orders
          .filter((order) => order.status !== "CANCELLED")
          .reduce((sum, order) => sum + order.total, 0),
      })),
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    console.error(error);
    return fail("Could not load admin dashboard", 500);
  }
}
