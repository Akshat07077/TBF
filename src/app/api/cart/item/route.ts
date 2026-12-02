import { fail, ok } from "@/lib/api";
import { removeCartLine, upsertCartItem } from "@/lib/cartDb";
import type { CartLine, Frequency, PurchaseMode } from "@/types";
import { z } from "zod";

const patchSchema = z.object({
  sizeId: z.enum(["500ml", "1l", "5l"]).optional(),
  productId: z.string(),
  quantity: z.number().int(),
  mode: z.enum(["once", "subscribe"]).default("once"),
  frequency: z.enum(["daily", "weekly", "monthly"]).optional(),
  deliveryDay: z.string().optional(),
  startDate: z.string().optional(),
});

const deleteSchema = z.object({
  sizeId: z.enum(["500ml", "1l", "5l"]).optional(),
  productId: z.string(),
  mode: z.enum(["once", "subscribe"]).default("once"),
  frequency: z.enum(["daily", "weekly", "monthly"]).optional(),
  deliveryDay: z.string().optional(),
});

export async function PATCH(request: Request) {
  try {
    const body = patchSchema.parse(await request.json());
    const lines = await upsertCartItem({
      productId: body.productId,
      sizeId: body.sizeId,
      quantity: body.quantity,
      mode: body.mode as PurchaseMode,
      frequency: body.frequency as Frequency | undefined,
      deliveryDay: body.deliveryDay,
      startDate: body.startDate,
      replace: true,
    });
    return ok({ lines });
  } catch (error) {
    if (error instanceof Error && error.message === "OUT_OF_STOCK") return fail("That item is out of stock");
    if (error instanceof Error && error.message === "INVALID_SIZE") return fail("That pack size is unavailable");
    if (error instanceof z.ZodError) return fail("Invalid cart item");
    console.error(error);
    return fail("Could not update cart item", 500);
  }
}

export async function DELETE(request: Request) {
  try {
    const body = deleteSchema.parse(await request.json());
    const line: CartLine = {
      id: "",
      productId: body.productId,
      sizeId: body.sizeId,
      quantity: 0,
      mode: body.mode as PurchaseMode,
      frequency: body.frequency as Frequency | undefined,
      deliveryDay: body.deliveryDay,
    };
    const lines = await removeCartLine(line);
    return ok({ lines });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_SIZE") return fail("That pack size is unavailable");
    if (error instanceof z.ZodError) return fail("Invalid cart item");
    console.error(error);
    return fail("Could not remove cart item", 500);
  }
}
