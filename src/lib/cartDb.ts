import { prisma } from "@/lib/db";
import { getOrCreateGuestToken, getSessionUser } from "@/lib/auth";
import { toDbFrequency, toDbMode, toUiFrequency, toUiMode } from "@/lib/api";
import { mapProduct } from "@/lib/mappers";
import { productSizeVariants, variantPrice } from "@/lib/productVariants";
import type { Product as DbProduct } from "@prisma/client";
import { lineId } from "@/lib/format";
import type { CartLine, Frequency, PurchaseMode } from "@/types";

export async function resolveCart() {
  const user = await getSessionUser();
  if (user) {
    const cart =
      (await prisma.cart.findUnique({ where: { userId: user.id }, include: { items: { include: { product: true } } } })) ??
      (await prisma.cart.create({ data: { userId: user.id }, include: { items: { include: { product: true } } } }));
    return { cart, user };
  }
  const guestToken = await getOrCreateGuestToken();
  const cart =
    (await prisma.cart.findUnique({ where: { guestToken }, include: { items: { include: { product: true } } } })) ??
    (await prisma.cart.create({ data: { guestToken }, include: { items: { include: { product: true } } } }));
  return { cart, user: null };
}

export function mapCartItems(items: Array<{
  productId: string;
  quantity: number;
  mode: string;
  frequency: string | null;
  deliveryDay: string | null;
  startDate: string | null;
  sizeId: string;
  product: DbProduct;
}>): CartLine[] {
  return items.map((item) => {
    const mode = toUiMode(item.mode) as PurchaseMode;
    const frequency = toUiFrequency(item.frequency) as Frequency | undefined;
    const variant = productSizeVariants(mapProduct(item.product)).find((size) => size.id === item.sizeId);
    return {
      sizeId: item.sizeId,
      unitPrice: variant ? variantPrice(item.product.price, variant) : item.product.price,
      id: lineId({
        productId: item.productId,
        sizeId: item.sizeId,
        mode,
        frequency,
        deliveryDay: item.deliveryDay ?? undefined,
      }),
      productId: item.productId,
      quantity: item.quantity,
      mode,
      frequency,
      deliveryDay: item.deliveryDay ?? undefined,
      startDate: item.startDate ?? undefined,
    };
  });
}

export async function getCartLines() {
  const { cart } = await resolveCart();
  return mapCartItems(cart.items);
}

export async function upsertCartItem(input: {
  productId: string;
  quantity: number;
  mode?: PurchaseMode;
  frequency?: Frequency;
  deliveryDay?: string;
  startDate?: string;
  sizeId?: string;
  replace?: boolean;
}) {
  const product = await prisma.product.findUnique({ where: { id: input.productId } });
  if (!product || !product.available || product.stock <= 0) {
    throw new Error("OUT_OF_STOCK");
  }

  const sizeId = input.sizeId ?? "1l";
  if (!productSizeVariants(mapProduct(product)).some((size) => size.id === sizeId)) {
    throw new Error("INVALID_SIZE");
  }

  const { cart } = await resolveCart();
  const mode = toDbMode(input.mode);
  const frequency = toDbFrequency(input.frequency);

  const existing = await prisma.cartItem.findFirst({
    where: {
      cartId: cart.id,
      productId: input.productId,
      sizeId,
      mode,
      frequency: frequency ?? null,
      deliveryDay: input.deliveryDay ?? null,
    },
  });

  if (existing) {
    const quantity = input.replace ? input.quantity : existing.quantity + input.quantity;
    if (quantity <= 0) {
      await prisma.cartItem.delete({ where: { id: existing.id } });
    } else {
      await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: input.replace ? quantity : { increment: input.quantity }, startDate: input.startDate ?? existing.startDate },
      });
    }
  } else if (input.quantity > 0) {
    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId: input.productId,
        sizeId,
        quantity: input.quantity,
        mode,
        frequency: frequency ?? undefined,
        deliveryDay: input.deliveryDay,
        startDate: input.startDate,
      },
    });
  }

  return getCartLines();
}

export async function removeCartLine(line: CartLine) {
  const { cart } = await resolveCart();
  await prisma.cartItem.deleteMany({
    where: {
      cartId: cart.id,
      productId: line.productId,
      sizeId: line.sizeId ?? "1l",
      mode: toDbMode(line.mode),
      frequency: toDbFrequency(line.frequency) ?? null,
      deliveryDay: line.deliveryDay ?? null,
    },
  });
  return getCartLines();
}

export async function clearCart() {
  const { cart } = await resolveCart();
  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  return [] as CartLine[];
}
