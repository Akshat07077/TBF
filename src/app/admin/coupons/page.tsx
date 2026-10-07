"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { Badge } from "@/components/ui/Badge";

export default function CouponsPage() {
  const { coupons, setCouponStatus } = useAdmin();
  return (
    <div>
      <h1 className="display text-4xl">Coupons</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">Sample codes for the demonstration. They do not discount the shop checkout yet.</p>
      <div className="table-wrap mt-6">
        <table className="data">
          <thead>
            <tr><th>Code</th><th>Detail</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {coupons.map((coupon) => (
              <tr key={coupon.id}>
                <td className="font-medium tracking-wide">{coupon.code}</td>
                <td>{coupon.detail}</td>
                <td><Badge tone={coupon.status === "Active" ? "green" : "gold"}>{coupon.status}</Badge></td>
                <td>
                  <button
                    type="button"
                    className="text-sm underline-offset-4 hover:underline"
                    onClick={() => setCouponStatus(coupon.id, coupon.status === "Active" ? "Paused" : "Active")}
                  >
                    {coupon.status === "Active" ? "Pause" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
