import { requireAdmin } from "@/lib/auth";
import { fail, mapOrderStatusDb, mapOrderStatusLabel, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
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
    const order = await prisma.order.update({
      where: { id },
      data: { status: mapOrderStatusDb(body.status) as OrderStatus },
    });
    return ok({ id: order.id, status: mapOrderStatusLabel(order.status) });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    if (error instanceof z.ZodError) return fail("Invalid status");
    console.error(error);
    return fail("Could not update order", 500);
  }
}
