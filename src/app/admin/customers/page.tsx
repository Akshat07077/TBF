"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { formatINR } from "@/lib/format";

export default function CustomersPage() {
  const { customers } = useAdmin();
  return (
    <div>
      <h1 className="display text-4xl">Customers</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">Sample households. Names are placeholders, not real customers, and no phone numbers are invented here.</p>
      <div className="table-wrap mt-6">
        <table className="data">
          <thead>
            <tr><th>Customer</th><th>Since</th><th>Orders</th><th>Subscriptions</th><th>Spend</th></tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.since}</td>
                <td>{customer.orders}</td>
                <td>{customer.subscriptions}</td>
                <td>{formatINR(customer.spend)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
