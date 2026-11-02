import { fail, ok } from "@/lib/api";
import {
  attachCashfreeSession,
  createPendingOnlineOrder,
  failOnlinePayment,
} from "@/lib/ordersDb";
import { createCashfreeOrder } from "@/lib/cashfree";
import { z } from "zod";

const bodySchema = z.object({
  customerName: z.string().min(2),
  phone: z.string().regex(/^\d{10}$/),
  email: z.string().email().optional().or(z.literal("")),
  addressLine: z.string().min(4),
  area: z.string().optional(),
  city: z.string().min(2),
  pincode: z.string().regex(/^\d{6}$/),
});

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());
    const { order, customerId } = await createPendingOnlineOrder({
      customerName: body.customerName,
      phone: body.phone,
      email: body.email || undefined,
      addressLine: body.addressLine,
      area: body.area,
      city: body.city,
      pincode: body.pincode,
    });

    try {
      const session = await createCashfreeOrder({
        orderId: order.id,
        amountInr: order.total,
        customerId,
        customerName: body.customerName,
        customerPhone: body.phone,
        customerEmail: body.email || undefined,
      });

      await attachCashfreeSession(
        order.id,
        String(session.cf_order_id ?? session.order_id),
      );

      return ok({
        orderId: order.id,
        paymentSessionId: session.payment_session_id,
        order,
      });
    } catch (error) {
      await failOnlinePayment(order.id).catch(() => undefined);
      throw error;
    }
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "EMPTY_CART") return fail("Your cart is empty");
      if (error.message.startsWith("STOCK:")) {
        return fail(`${error.message.slice(6)} is low on stock`);
      }
      if (error.message.includes("Cashfree is not configured")) {
        return fail(error.message, 503);
      }
      if (error.message.startsWith("Cashfree") || error.message.length < 200) {
        return fail(error.message, 502);
      }
    }
    if (error instanceof z.ZodError) return fail("Invalid checkout details");
    console.error(error);
    return fail("Could not start payment", 500);
  }
}
