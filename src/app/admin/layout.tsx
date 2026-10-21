import { AdminGate } from "@/components/admin/AdminGate";
import { AdminProvider } from "@/components/admin/AdminState";
import { AdminShell } from "@/components/admin/AdminShell";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Farm desk",
  description: "Operations desk for Three Brothers Farms.",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminProvider>
      <AdminGate>
        <Suspense fallback={<div className="min-h-full bg-paper" />}>
          <AdminShell>{children}</AdminShell>
        </Suspense>
      </AdminGate>
    </AdminProvider>
  );
}
