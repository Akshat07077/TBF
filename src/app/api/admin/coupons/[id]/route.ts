import { requireAdmin } from "@/lib/auth";
import { fail, mapCouponDb, mapCouponLabel, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import type { CouponStatus } from "@prisma/client";
import { z } from "zod";

type Params = { params: Promise<{ id: string }> };

const bodySchema = z.object({
  status: z.enum(["Active", "Paused"]),
});

export async function PATCH(request: Request, { params }: Params) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = bodySchema.parse(await request.json());
    const coupon = await prisma.coupon.update({
      where: { id },
      data: { status: mapCouponDb(body.status) as CouponStatus },
    });
    return ok({ id: coupon.id, status: mapCouponLabel(coupon.status) });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    if (error instanceof z.ZodError) return fail("Invalid coupon status");
    console.error(error);
    return fail("Could not update coupon", 500);
  }
}
