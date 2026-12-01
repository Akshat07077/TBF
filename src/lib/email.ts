import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY ?? "");
const FROM = process.env.RESEND_FROM_EMAIL ?? "noreply@threebrotherfarms.in";
const BRAND = "Three Brothers Farm";

function isConfigured() {
  const key = process.env.RESEND_API_KEY ?? "";
  return key.length > 10 && !key.startsWith("re_placeholder");
}

/* ─── OTP email ─────────────────────────────────────────────────────────────── */
export async function sendOtpEmail(to: string, otp: string): Promise<void> {
  if (!isConfigured()) {
    console.info(`[email] OTP ${otp} → ${to} (Resend not configured)`);
    return;
  }
  await resend.emails.send({
    from: `${BRAND} <${FROM}>`,
    to,
    subject: `${otp} is your ${BRAND} order tracking code`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;background:#fdf8f2;border:1px solid #d6c9b0">
        <p style="font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:#c18a43;margin:0 0 16px">Three Brothers Farm</p>
        <h1 style="font-size:28px;margin:0 0 8px;color:#47291f">Your tracking code</h1>
        <p style="color:#6b3e2e;margin:0 0 24px;font-size:15px">Use this code to view your orders. It expires in 10 minutes.</p>
        <div style="background:#ede3d1;border:1px solid #d6c9b0;padding:20px;text-align:center;border-radius:4px;margin-bottom:24px">
          <span style="font-size:36px;font-weight:700;letter-spacing:0.15em;color:#47291f">${otp}</span>
        </div>
        <p style="font-size:13px;color:#81734d">If you didn't request this, you can safely ignore this email.</p>
      </div>`,
  });
}

/* ─── Order status change email ──────────────────────────────────────────────── */
const STATUS_LABELS: Record<string, string> = {
  CONFIRMED:        "Order Confirmed",
  PACKED:           "Order Packed",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED:        "Delivered",
  CANCELLED:        "Order Cancelled",
};

const STATUS_MESSAGES: Record<string, string> = {
  CONFIRMED:        "Your order has been confirmed and we're preparing it.",
  PACKED:           "Your order is packed and ready to be dispatched.",
  OUT_FOR_DELIVERY: "Your order is on its way! Expect delivery soon.",
  DELIVERED:        "Your order has been delivered. Enjoy!",
  CANCELLED:        "Your order has been cancelled. If you have questions, please contact us.",
};

export async function sendOrderStatusEmail(to: string, orderId: string, status: string, customerName: string): Promise<void> {
  if (!isConfigured()) {
    console.info(`[email] Status ${status} for ${orderId} → ${to} (Resend not configured)`);
    return;
  }
  const label   = STATUS_LABELS[status]   ?? status;
  const message = STATUS_MESSAGES[status] ?? `Your order status has been updated to: ${status}.`;
  const trackUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/track`;

  await resend.emails.send({
    from: `${BRAND} <${FROM}>`,
    to,
    subject: `[${orderId}] ${label} — ${BRAND}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;background:#fdf8f2;border:1px solid #d6c9b0">
        <p style="font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:#c18a43;margin:0 0 16px">Three Brothers Farm</p>
        <h1 style="font-size:24px;margin:0 0 8px;color:#47291f">${label}</h1>
        <p style="color:#6b3e2e;margin:0 0 4px;font-size:15px">Hi ${customerName},</p>
        <p style="color:#6b3e2e;margin:0 0 24px;font-size:15px">${message}</p>
        <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
          <tr><td style="padding:8px 0;color:#81734d;font-size:13px">Order ID</td><td style="padding:8px 0;font-size:13px;text-align:right;font-weight:600;color:#47291f">${orderId}</td></tr>
          <tr><td style="padding:8px 0;color:#81734d;font-size:13px">Status</td><td style="padding:8px 0;font-size:13px;text-align:right;font-weight:600;color:#47291f">${label}</td></tr>
        </table>
        <a href="${trackUrl}" style="display:inline-block;background:#81734d;color:#f4eada;text-decoration:none;padding:12px 24px;border-radius:999px;font-size:14px">Track your order →</a>
        <p style="font-size:12px;color:#81734d;margin-top:24px">Questions? Reply to this email or contact us.</p>
      </div>`,
  });
}
