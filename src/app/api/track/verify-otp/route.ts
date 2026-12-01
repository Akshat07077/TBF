import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { SignJWT } from "jose";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  code:  z.string().length(6),
});

function secret() {
  const v = process.env.AUTH_SECRET;
  if (!v) throw new Error("AUTH_SECRET missing");
  return new TextEncoder().encode(v);
}

export async function POST(request: Request) {
  try {
    const { email, code } = schema.parse(await request.json());
    const normalised = email.trim().toLowerCase();

    // Find the most recent valid, unverified OTP for this email
    const otp = await prisma.orderOtp.findFirst({
      where: {
        email: normalised,
        verified: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!otp) {
      return fail("OTP expired or not found. Please request a new one.", 400);
    }

    // Max 5 wrong attempts before the OTP is locked
    if (otp.attempts >= 5) {
      await prisma.orderOtp.update({ where: { id: otp.id }, data: { expiresAt: new Date(0) } });
      return fail("Too many incorrect attempts. Please request a new OTP.", 400);
    }

    if (otp.code !== code) {
      await prisma.orderOtp.update({ where: { id: otp.id }, data: { attempts: { increment: 1 } } });
      const remaining = 4 - otp.attempts;
      return fail(`Incorrect OTP. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`, 400);
    }

    // Mark OTP as verified so it can't be reused
    await prisma.orderOtp.update({ where: { id: otp.id }, data: { verified: true } });

    // Issue a short-lived JWT tracking token (1 hour) scoped to this email
    const token = await new SignJWT({ email: normalised, purpose: "order_tracking" })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(secret());

    return ok({ token });
  } catch (error) {
    if (error instanceof z.ZodError) return fail("Invalid request.", 400);
    console.error(error);
    return fail("Verification failed. Please try again.", 500);
  }
}
