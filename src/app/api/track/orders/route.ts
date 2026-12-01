import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { jwtVerify } from "jose";
import type { NextRequest } from "next/server";

function secret() {
  const v = process.env.AUTH_SECRET;
  if (!v) throw new Error("AUTH_SECRET missing");
  return new TextEncoder().encode(v);
}

const STATUS_LABEL: Record<string, string> = {
  PENDING:          "Pending",
  CONFIRMED:        "Confirmed",
  PACKED:           "Packed",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED:        "Delivered",
  CANCELLED:        "Cancelled",
};

/** Rough estimated delivery based on status and order date */
function estimatedDelivery(status: string, createdAt: Date): string | null {
  if (status === "DELIVERED" || status === "CANCELLED") return null;
  const base = new Date(createdAt);
  const days = status === "OUT_FOR_DELIVERY" ? 0 : status === "PACKED" ? 1 : 2;
  base.setDate(base.getDate() + days);
  return base.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
}

export async function GET(request: NextRequest) {
  try {
    // Extract Bearer token
    const auth = request.headers.get("authorization") ?? "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
    if (!token) return fail("Authentication required.", 401);

    // Verify JWT and extract email claim
    let email: string;
    try {
      const { payload } = await jwtVerify(token, secret());
      if (payload.purpose !== "order_tracking") throw new Error("wrong purpose");
      email = String(payload.email);
    } catch {
      return fail("Session expired or invalid. Please verify again.", 401);
    }

    // Fetch orders for this email — newest first, max 20
    const orders = await prisma.order.findMany({
      where: { email },
      orderBy: { createdAt: "desc" },
      take: 20,
      include: { items: true },
    });

    const result = orders.map((order) => ({
      id:               order.id,
      createdAt:        order.createdAt.toISOString(),
      status:           order.status,
      statusLabel:      STATUS_LABEL[order.status] ?? order.status,
      estimatedDelivery: estimatedDelivery(order.status, order.createdAt),
      customerName:     order.customerName,
      addressLine:      order.addressLine,
      area:             order.area,
      city:             order.city,
      pincode:          order.pincode,
      slotLabel:        order.slotLabel,
      subtotal:         order.subtotal,
      deliveryFee:      order.deliveryFee,
      total:            order.total,
      items: order.items.map((item) => ({
        name:     item.name,
        unit:     item.unit,
        quantity: item.quantity,
        price:    item.price,
      })),
    }));

    return ok({ orders: result });
  } catch (error) {
    console.error(error);
    return fail("Could not load orders.", 500);
  }
}
