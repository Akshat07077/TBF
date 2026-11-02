import { fail, ok } from "@/lib/api";
import { listOrdersForUser, placeOrder } from "@/lib/ordersDb";
import { z } from "zod";

export async function GET() {
  try {
    const orders = await listOrdersForUser();
    return ok({ orders });
  } catch (error) {
    console.error(error);
    return fail("Could not load orders", 500);
  }
}

const bodySchema = z.object({
  customerName: z.string().min(2),
  phone: z.string().regex(/^\d{10}$/),
  email: z.string().email().optional().or(z.literal("")),
  addressLine: z.string().min(4),
  area: z.string().optional(),
  city: z.string().min(2),
  pincode: z.string().regex(/^\d{6}$/),
  payment: z.enum(["upi", "card", "cod", "online"]),
});

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());
    if (body.payment === "online") {
      return fail("Use Cashfree checkout for online payments", 400);
    }
    const order = await placeOrder({
      customerName: body.customerName,
      phone: body.phone,
      email: body.email || undefined,
      addressLine: body.addressLine,
      area: body.area,
      city: body.city,
      pincode: body.pincode,
      payment: body.payment,
    });
    return ok({ order }, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "EMPTY_CART") return fail("Your cart is empty");
      if (error.message.startsWith("STOCK:")) return fail(`${error.message.slice(6)} is low on stock`);
    }
    if (error instanceof z.ZodError) return fail("Invalid order details");
    console.error(error);
    return fail("Could not place order", 500);
  }
}
