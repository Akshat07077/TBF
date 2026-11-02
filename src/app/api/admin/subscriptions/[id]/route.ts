import { requireAdmin } from "@/lib/auth";
import { fail, mapSubStatusDb, mapSubStatusLabel, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import type { Frequency, SubscriptionStatus } from "@prisma/client";
import { z } from "zod";

type Params = { params: Promise<{ id: string }> };

const bodySchema = z.object({
  status: z.enum(["Active", "Paused", "Cancelled"]).optional(),
  deliveryDay: z.string().optional(),
  frequency: z.string().optional(),
  quantity: z.string().optional(),
});

export async function PATCH(request: Request, { params }: Params) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = bodySchema.parse(await request.json());
    const freq =
      body.frequency?.toLowerCase().includes("daily")
        ? "DAILY"
        : body.frequency?.toLowerCase().includes("week")
          ? "WEEKLY"
          : body.frequency?.toLowerCase().includes("month")
            ? "MONTHLY"
            : undefined;

    const sub = await prisma.subscription.update({
      where: { id },
      data: {
        status: body.status ? (mapSubStatusDb(body.status) as SubscriptionStatus) : undefined,
        deliveryDay: body.deliveryDay,
        frequency: freq as Frequency | undefined,
        unit: body.quantity,
      },
      include: { product: true },
    });

    return ok({
      id: sub.id,
      status: mapSubStatusLabel(sub.status),
      deliveryDay: sub.deliveryDay,
      frequency: sub.frequency,
      quantity: sub.unit,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    if (error instanceof z.ZodError) return fail("Invalid subscription payload");
    console.error(error);
    return fail("Could not update subscription", 500);
  }
}
