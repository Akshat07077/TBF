import { fail, ok } from "@/lib/api";
import { isCashfreePaid } from "@/lib/cashfree";
import { confirmOnlinePayment, failOnlinePayment } from "@/lib/ordersDb";

type WebhookBody = {
  type?: string;
  data?: {
    order?: {
      order_id?: string;
      order_status?: string;
    };
  };
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WebhookBody;
    const orderId = body.data?.order?.order_id;
    const status = body.data?.order?.order_status || "";
    if (!orderId) return fail("Missing order id", 400);

    if (isCashfreePaid(status) || body.type === "PAYMENT_SUCCESS_WEBHOOK") {
      await confirmOnlinePayment(orderId);
      return ok({ received: true });
    }

    if (
      status.toUpperCase() === "EXPIRED" ||
      status.toUpperCase() === "TERMINATED" ||
      body.type === "PAYMENT_FAILED_WEBHOOK"
    ) {
      await failOnlinePayment(orderId);
    }

    return ok({ received: true });
  } catch (error) {
    console.error(error);
    return fail("Webhook handling failed", 500);
  }
}
