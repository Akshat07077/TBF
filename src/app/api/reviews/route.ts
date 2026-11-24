import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { mapReview } from "@/lib/mappers";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const productId = request.nextUrl.searchParams.get("productId");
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
