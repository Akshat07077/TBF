import { createSession, verifyPassword } from "@/lib/auth";
import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

const bodySchema = z.object({
  email: z.string().min(1),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());
    const email = body.email.includes("@") ? body.email.trim().toLowerCase() : process.env.ADMIN_EMAIL ?? "";
    // Allow "admin" as a shorthand alias for the configured admin email
    const lookup =
      body.email.trim().toLowerCase() === "admin"
        ? (process.env.ADMIN_EMAIL ?? "admin@threebrotherfarms.in")
        : email;

    const user = await prisma.user.findUnique({ where: { email: lookup } });
    if (!user || !(await verifyPassword(body.password, user.passwordHash))) {
      return fail("Wrong email or password", 401);
    }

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
    if (error instanceof z.ZodError) return fail("Invalid login payload");
    console.error(error);
    return fail("Login failed", 500);
  }
}
