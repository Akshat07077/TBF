import { requireAdmin } from "@/lib/auth";
import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(_request: Request, { params }: Params) {
  try {
    await requireAdmin();
    const { id } = await params;
    const existing = await prisma.deliveryArea.findUnique({ where: { id } });
    if (!existing) return fail("Area not found", 404);
    const area = await prisma.deliveryArea.update({
      where: { id },
      data: { active: !existing.active },
    });
    return ok({ id: area.id, active: area.active });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    console.error(error);
    return fail("Could not update area", 500);
  }
}
