import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { mapReview } from "@/lib/mappers";
import type { NextRequest } from "next/server";
import { z } from "zod";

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

const postSchema = z.object({
  productId: z.string().min(1),
  name:      z.string().min(1).max(60).trim(),
  rating:    z.number().int().min(1).max(5),
  title:     z.string().min(1).max(100).trim(),
  text:      z.string().min(10).max(1000).trim(),
});

export async function POST(request: Request) {
  try {
    const body = postSchema.parse(await request.json());

    // Confirm product exists
    const product = await prisma.product.findUnique({ where: { id: body.productId } });
    if (!product) return fail("Product not found", 404);

    // Save the review
    const review = await prisma.review.create({
      data: {
        productId: body.productId,
        name:      body.name,
        rating:    body.rating,
        title:     body.title,
        text:      body.text,
        verified:  false,
      },
    });

    // Recalculate aggregate rating and review count for the product
    const agg = await prisma.review.aggregate({
      where: { productId: body.productId },
      _avg: { rating: true },
      _count: { id: true },
    });
    await prisma.product.update({
      where: { id: body.productId },
      data: {
        rating:      Math.round((agg._avg.rating ?? body.rating) * 10) / 10,
        reviewCount: agg._count.id,
      },
    });

    return ok({ review: mapReview(review) }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return fail(error.issues[0]?.message ?? "Invalid input", 400);
    console.error(error);
    return fail("Could not save review", 500);
  }
}
