import { fail, ok } from "@/lib/api";
import { clearCart, getCartLines, upsertCartItem } from "@/lib/cartDb";
import type { Frequency, PurchaseMode } from "@/types";
import { z } from "zod";

export async function GET() {
  try {
    const lines = await getCartLines();
    return ok({ lines });
  } catch (error) {
    console.error(error);
    return fail("Could not load cart", 500);
  }
}

const postSchema = z.object({
  sizeId: z.enum(["500ml", "1l", "5l"]).optional(),
  productId: z.string().min(1),
  quantity: z.number().int().positive().default(1),
  mode: z.enum(["once", "subscribe"]).optional(),
  frequency: z.enum(["daily", "weekly", "monthly"]).optional(),
  deliveryDay: z.string().optional(),
  startDate: z.string().optional(),
  replace: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const body = postSchema.parse(await request.json());
    const lines = await upsertCartItem({
      productId: body.productId,
      sizeId: body.sizeId,
      quantity: body.quantity,
      mode: body.mode as PurchaseMode | undefined,
      frequency: body.frequency as Frequency | undefined,
      deliveryDay: body.deliveryDay,
      startDate: body.startDate,
      replace: body.replace,
    });
    return ok({ lines });
  } catch (error) {
    if (error instanceof Error && error.message === "OUT_OF_STOCK") return fail("That item is out of stock");
    if (error instanceof Error && error.message === "INVALID_SIZE") return fail("That pack size is unavailable");
    if (error instanceof z.ZodError) return fail("Invalid cart payload");
    console.error(error);
    return fail("Could not update cart", 500);
  }
}

export async function DELETE() {
  try {
    const lines = await clearCart();
    return ok({ lines });
  } catch (error) {
    console.error(error);
    return fail("Could not clear cart", 500);
  }
}
