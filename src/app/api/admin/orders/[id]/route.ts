import { requireAdmin } from "@/lib/auth";
import { fail, mapOrderStatusDb, mapOrderStatusLabel, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { sendOrderStatusEmail } from "@/lib/email";
import type { OrderStatus } from "@prisma/client";
import { z } from "zod";

type Params = { params: Promise<{ id: string }> };

const bodySchema = z.object({
  status: z.enum(["Pending", "Confirmed", "Packed", "Out for Delivery", "Delivered", "Cancelled"]),
});

export async function PATCH(request: Request, { params }: Params) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = bodySchema.parse(await request.json());
    const dbStatus = mapOrderStatusDb(body.status) as OrderStatus;

    const order = await prisma.order.update({
      where: { id },
      data: { status: dbStatus },
      select: { id: true, status: true, email: true, customerName: true },
    });

    // Send status-change email if the order has an email address
    if (order.email) {
      sendOrderStatusEmail(order.email, order.id, order.status, order.customerName).catch((err) =>
        console.error("[email] status notification failed:", err),
      );
    }

    return ok({ id: order.id, status: mapOrderStatusLabel(order.status) });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    if (error instanceof z.ZodError) return fail("Invalid status");
    console.error(error);
    return fail("Could not update order", 500);
  }
}
