import { createSession, hashPassword } from "@/lib/auth";
import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

const bodySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  phone: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());
    const email = body.email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return fail("An account with that email already exists");

    const user = await prisma.user.create({
      data: {
        name: body.name.trim(),
        email,
        phone: body.phone?.trim() || null,
        passwordHash: await hashPassword(body.password),
        role: "CUSTOMER",
      },
    });

    await createSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return ok({
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  } catch (error) {
    if (error instanceof z.ZodError) return fail("Invalid registration payload");
    console.error(error);
    return fail("Registration failed", 500);
  }
}
