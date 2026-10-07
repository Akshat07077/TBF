"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { Badge } from "@/components/ui/Badge";

export default function InventoryPage() {
  const { products, adjustStock } = useAdmin();
  return (
    <div>
      <h1 className="display text-4xl">Inventory</h1>
      <p className="mt-2 text-sm text-muted">Adjust sample stock. Low is under 20. Zero marks the item out.</p>
      <div className="table-wrap mt-6">
        <table className="data">
          <thead>
            <tr><th>Product</th><th>On hand</th><th>Status</th><th>Adjust</th></tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td className="tabular-nums">{product.stock} {product.unit}</td>
                <td><Badge tone={product.status === "In stock" ? "green" : product.status === "Low" ? "gold" : "clay"}>{product.status}</Badge></td>
                <td>
                  <div className="flex gap-2">
                    <button type="button" className="h-9 border border-line px-3" onClick={() => adjustStock(product.id, -1)} aria-label={`Decrease ${product.name}`}>−</button>
                    <button type="button" className="h-9 border border-line px-3" onClick={() => adjustStock(product.id, 1)} aria-label={`Increase ${product.name}`}>+</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
