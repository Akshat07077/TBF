import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/db";
import { sendOtpEmail } from "@/lib/email";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
});

/** 6-digit numeric OTP */
function generateOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function POST(request: Request) {
  try {
    const { email } = schema.parse(await request.json());
    const normalised = email.trim().toLowerCase();

    // Rate limit: max 3 OTP requests per email in any 10-minute window
    const windowStart = new Date(Date.now() - 10 * 60 * 1000);
    const recent = await prisma.orderOtp.count({
      where: { email: normalised, createdAt: { gte: windowStart } },
    });
    if (recent >= 3) {
      return fail("Too many requests. Please wait 10 minutes before trying again.", 429);
    }

    // Check this email has at least one order
    const hasOrder = await prisma.order.findFirst({
      where: { email: normalised },
      select: { id: true },
    });
    if (!hasOrder) {
      // Don't reveal whether email exists — same message either way
      return ok({ sent: true });
    }

    // Expire all previous unused OTPs for this email
    await prisma.orderOtp.updateMany({
      where: { email: normalised, verified: false },
      data: { expiresAt: new Date(0) },
    });

    // Create new OTP — expires in 10 minutes
    const code = generateOtp();
    await prisma.orderOtp.create({
      data: {
        email: normalised,
        code,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });

    // Send email (fire-and-forget — don't block response on email errors)
    sendOtpEmail(normalised, code).catch((err) =>
      console.error("[track] OTP email failed:", err),
    );

    return ok({ sent: true });
  } catch (error) {
    if (error instanceof z.ZodError) return fail("Please enter a valid email address.", 400);
    console.error(error);
    return fail("Could not send OTP. Please try again.", 500);
  }
}
