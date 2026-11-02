import { requireAdmin } from "@/lib/auth";
import { fail, ok } from "@/lib/api";
import { listProducts } from "@/lib/catalogDb";
import { prisma } from "@/lib/db";
import { mapProduct } from "@/lib/mappers";
import { z } from "zod";

export async function GET() {
  const products = await listProducts();
  return ok({ products });
}

const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2),
  slug: z.string().min(1),
  category: z.enum(["ghee", "oils", "dairy", "farm-essentials"]),
  description: z.string().min(1),
  summary: z.string().optional().nullable(),
  about: z.string().optional().nullable(),
  details: z.array(z.string()).default([]),
  price: z.number().int().nonnegative(),
  compareAtPrice: z.number().int().positive().optional().nullable(),
  unit: z.string().min(1),
  stock: z.number().int().nonnegative(),
  image: z.string().min(1),
  imageAlt: z.string().min(1),
  rating: z.number().optional(),
  reviews: z.number().int().optional(),
  available: z.boolean(),
  subscriptionAvailable: z.boolean(),
  featured: z.boolean().optional(),
  badge: z.enum(["bestseller", "new"]).optional().nullable(),
  highlights: z.array(z.string()).optional(),
});

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = productSchema.parse(await request.json());
    const id = body.id || `p-${Date.now().toString(36)}`;
    const row = await prisma.product.create({
      data: {
        id,
        name: body.name,
        slug: body.slug,
        categorySlug: body.category,
        description: body.description,
        summary: body.summary || null,
        about: body.about || null,
        details: body.details,
        price: body.price,
        compareAtPrice: body.compareAtPrice || null,
        unit: body.unit,
        stock: body.stock,
        image: body.image,
        imageAlt: body.imageAlt,
        rating: body.rating ?? 0,
        reviewCount: body.reviews ?? 0,
        available: body.stock <= 0 ? false : body.available,
        subscriptionAvailable: body.subscriptionAvailable,
        featured: Boolean(body.featured),
        badge: body.badge === "bestseller" ? "BESTSELLER" : body.badge === "new" ? "NEW" : null,
        highlights: body.highlights ?? [],
      },
    });
    return ok({ product: mapProduct(row) }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") return fail("Unauthorized", 401);
    if (error instanceof z.ZodError) return fail("Invalid product payload");
    console.error(error);
    return fail("Could not create product", 500);
  }
}
