import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { mapReview } from "@/lib/mappers";

export async function GET(request: Request) {
  try {
    const productId = new URL(request.url).searchParams.get("productId");
    const rows = await prisma.review.findMany({
      where: productId ? { productId } : undefined,
      orderBy: { createdAt: "desc" },
      take: productId ? 50 : 12,
    });
    return ok({ reviews: rows.map(mapReview) });
  } catch (error) {
    console.error(error);
    return fail("Could not load reviews", 500);
  }
}
