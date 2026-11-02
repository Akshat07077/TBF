import { fail, ok } from "@/lib/api";
import { getCashfreeOrder, isCashfreePaid } from "@/lib/cashfree";
import {
  confirmOnlinePayment,
  failOnlinePayment,
  getOrderById,
} from "@/lib/ordersDb";
import { z } from "zod";

const bodySchema = z.object({
  orderId: z.string().min(3),
});

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());
    const local = await getOrderById(body.orderId);
    if (!local) return fail("Order not found", 404);

    if (local.paymentStatus === "PAID") {
      const order = await confirmOnlinePayment(body.orderId);
      return ok({ paid: true, order });
    }

    const remote = await getCashfreeOrder(body.orderId);
    if (isCashfreePaid(remote.order_status)) {
      const order = await confirmOnlinePayment(body.orderId);
      return ok({ paid: true, order });
    }

    const status = remote.order_status.toUpperCase();
    if (status === "EXPIRED" || status === "TERMINATED" || status === "CANCELLED") {
      const order = await failOnlinePayment(body.orderId);
      return ok({ paid: false, status: remote.order_status, order });
    }

    return ok({
      paid: false,
      status: remote.order_status,
      pending: true,
    });
  } catch (error) {
    if (error instanceof z.ZodError) return fail("Invalid order id");
    if (error instanceof Error && error.message === "ORDER_NOT_FOUND") {
      return fail("Order not found", 404);
    }
    console.error(error);
    return fail(
      error instanceof Error ? error.message : "Could not verify payment",
      500,
    );
  }
}
