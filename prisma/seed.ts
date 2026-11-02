import { PrismaClient, type CouponStatus, type OrderStatus, type ProductBadge } from "@prisma/client";
import bcrypt from "bcryptjs";
import { categories } from "../src/data/categories";
import { products } from "../src/data/products";
import { productReviews } from "../src/data/reviews";
import { adminCoupons, adminOrders, adminSubscriptions, deliveryAreas } from "../src/data/admin";

const prisma = new PrismaClient();

function badge(value?: string | null): ProductBadge | null {
  if (value === "bestseller") return "BESTSELLER";
  if (value === "new") return "NEW";
  return null;
}

function orderStatus(value: string): OrderStatus {
  const map: Record<string, OrderStatus> = {
    Pending: "PENDING",
    Confirmed: "CONFIRMED",
    Packed: "PACKED",
    "Out for Delivery": "OUT_FOR_DELIVERY",
    Delivered: "DELIVERED",
    Cancelled: "CANCELLED",
  };
  return map[value] ?? "PENDING";
}

function couponStatus(value: string): CouponStatus {
  return value === "Paused" ? "PAUSED" : "ACTIVE";
}

function payment(value: string) {
  if (value.toLowerCase().includes("upi")) return "UPI" as const;
  if (value.toLowerCase().includes("card")) return "CARD" as const;
  return "COD" as const;
}

function frequency(value: string) {
  const v = value.toLowerCase();
  if (v.includes("daily")) return "DAILY" as const;
  if (v.includes("week")) return "WEEKLY" as const;
  return "MONTHLY" as const;
}

function subStatus(value: string) {
  if (value === "Paused") return "PAUSED" as const;
  if (value === "Cancelled") return "CANCELLED" as const;
  return "ACTIVE" as const;
}

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@threebrothersfarms.local";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "tbf@2026";

  await prisma.review.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.deliveryArea.deleteMany();
  await prisma.session.deleteMany();
  await prisma.address.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany({ where: { role: "ADMIN" } });

  for (const [index, category] of categories.entries()) {
    await prisma.category.create({
      data: {
        slug: category.slug,
        name: category.name,
        description: category.description,
        image: category.image,
        imageAlt: category.imageAlt,
        sortOrder: index,
      },
    });
  }

  for (const product of products) {
    await prisma.product.create({
      data: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        categorySlug: product.category,
        description: product.description,
        summary: product.summary,
        about: product.about,
        details: product.details,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        unit: product.unit,
        stock: product.stock,
        image: product.image,
        imageAlt: product.imageAlt,
        rating: product.rating,
        reviewCount: product.reviews,
        available: product.available,
        subscriptionAvailable: product.subscriptionAvailable,
        featured: Boolean(product.featured),
        badge: badge(product.badge),
        highlights: product.highlights ? [...product.highlights] : [],
      },
    });
  }

  for (const review of productReviews) {
    await prisma.review.create({
      data: {
        id: review.id,
        productId: review.productId,
        name: review.name,
        rating: review.rating,
        title: review.title,
        text: review.text,
        verified: review.verified,
        createdAt: new Date(review.date),
      },
    });
  }

  for (const [index, area] of deliveryAreas.entries()) {
    await prisma.deliveryArea.create({
      data: {
        id: area.id,
        name: area.name,
        window: area.window,
        active: area.active,
        sortOrder: index,
      },
    });
  }

  for (const coupon of adminCoupons) {
    await prisma.coupon.create({
      data: {
        id: coupon.id,
        code: coupon.code,
        detail: coupon.detail,
        status: couponStatus(coupon.status),
      },
    });
  }

  for (const order of adminOrders) {
    await prisma.order.create({
      data: {
        id: order.id,
        customerName: order.customer,
        phone: "0000000000",
        email: `${order.customer.toLowerCase().replace(/\s+/g, ".")}@example.local`,
        addressLine: "Address on file",
        area: "Local area",
        city: "City",
        pincode: "000000",
        slotLabel: order.delivery,
        payment: payment(order.payment),
        status: orderStatus(order.status),
        subtotal: order.amount,
        deliveryFee: 0,
        total: order.amount,
        items: {
          create: [
            {
              name: order.items,
              unit: "mixed",
              quantity: order.itemCount,
              price: Math.round(order.amount / Math.max(1, order.itemCount)),
              mode: "ONCE",
            },
          ],
        },
      },
    });
  }

  for (const sub of adminSubscriptions) {
    const product = products.find((item) => item.name === sub.product) ?? products[0];
    if (!product) continue;
    await prisma.subscription.create({
      data: {
        id: sub.id,
        customerName: sub.customer,
        productId: product.id,
        quantity: 1,
        unit: sub.quantity,
        frequency: frequency(sub.frequency),
        deliveryDay: sub.deliveryDay,
        status: subStatus(sub.status),
      },
    });
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, role: "ADMIN", name: "Farm Admin" },
    create: {
      email: adminEmail,
      passwordHash,
      name: "Farm Admin",
      role: "ADMIN",
    },
  });

  console.log(`Seeded ${products.length} products, admin ${adminEmail}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
