import { ok, fail } from "@/lib/api";
import { prisma } from "@/lib/db";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const pincode = request.nextUrl.searchParams.get("pincode")?.trim();

    if (!pincode || !/^\d{6}$/.test(pincode)) {
      return fail("Please enter a valid 6-digit pincode.", 400);
    }

    // Find an active delivery area that contains this pincode
    const area = await prisma.deliveryArea.findFirst({
      where: {
        active: true,
        pincodes: { has: pincode },
      },
      select: { name: true, window: true },
    });

    if (!area) {
      return ok({ serviceable: false });
    }

    return ok({ serviceable: true, areaName: area.name, window: area.window });
  } catch (error) {
    console.error(error);
    return fail("Could not check delivery availability.", 500);
  }
}
