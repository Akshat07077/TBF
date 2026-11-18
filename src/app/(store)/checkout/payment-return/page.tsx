import { PaymentReturnClient } from "@/components/checkout/PaymentReturnClient";

export const dynamic = "force-dynamic";

export default async function PaymentReturnPage({
  searchParams,
}: {
  searchParams: Promise<{ order_id?: string }>;
}) {
  const params = await searchParams;
  return <PaymentReturnClient orderId={params.order_id || ""} />;
}
