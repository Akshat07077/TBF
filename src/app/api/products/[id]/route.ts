import { requireAdmin } from "@/lib/auth";
import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { mapProduct } from "@/lib/mappers";
import { z } from "zod";

const patchSchema = z.object({
  name: z.string().min(2).optional(),
  slug: z.string().min(1).optional(),
  category: z.enum(["ghee", "oils", "dairy", "farm-essentials"]).optional(),
  description: z.string().optional(),
  summary: z.string().optional().nullable(),
  about: z.string().optional().nullable(),
  details: z.array(z.string()).optional(),
  price: z.number().int().nonnegative().optional(),
  compareAtPrice: z.number().int().positive().optional().nullable(),
  unit: z.string().optional(),
  stock: z.number().int().nonnegative().optional(),
  stockDelta: z.number().int().optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  rating: z.number().optional(),
  reviews: z.number().int().optional(),
  available: z.boolean().optional(),
  subscriptionAvailable: z.boolean().optional(),
  featured: z.boolean().optional(),
  badge: z.enum(["bestseller", "new"]).optional().nullable(),
  highlights: z.array(z.string()).optional(),
});

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = patchSchema.parse(await request.json());
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) return fail("Product not found", 404);

    const stock =
      body.stockDelta !== undefined
        ? Math.max(0, existing.stock + body.stockDelta)
        : body.stock !== undefined
          ? body.stock
          : existing.stock;

    const row = await prisma.product.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.slug,
        categorySlug: body.category,
        description: body.description,
        summary: body.summary === undefined ? undefined : body.summary,
        about: body.about === undefined ? undefined : body.about,
        details: body.details,
        price: body.price,
        compareAtPrice: body.compareAtPrice === undefined ? undefined : body.compareAtPrice,
        unit: body.unit,
        stock,
        image: body.image,
        imageAlt: body.imageAlt,
        rating: body.rating,
        reviewCount: body.reviews,
        available: stock <= 0 ? false : body.available ?? existing.available,
        subscriptionAvailable: body.subscriptionAvailable,
        featured: body.featured,
        badge:
          body.badge === undefined
            ? undefined
            : body.badge === "bestseller"
              ? "BESTSELLER"
              : body.badge === "new"
                ? "NEW"
                : null,
        highlights: body.highlights,
      },
    });
    return ok({ product: mapProduct(row) });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    if (error instanceof z.ZodError) return fail("Invalid product payload");
    console.error(error);
    return fail("Could not update product", 500);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  try {
    await requireAdmin();
    const { id } = await params;
    await prisma.product.delete({ where: { id } });
    return ok({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    console.error(error);
    return fail("Could not delete product", 500);
  }
}
