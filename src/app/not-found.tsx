import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24">
      <p className="text-[11px] uppercase tracking-[0.2em] text-gold">404</p>
      <h1 className="display mt-3 text-5xl">That page is not on the farm.</h1>
      <p className="mt-3 text-muted">The link may be old. The shop is still open.</p>
      <div className="mt-6">
        <Button href="/shop">Back to the shop</Button>
      </div>
      <Link href="/" className="mt-4 inline-block text-sm text-muted">Home</Link>
    </div>
  );
}
