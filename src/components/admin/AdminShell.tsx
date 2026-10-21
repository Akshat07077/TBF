"use client";

import { adminLogout } from "@/components/admin/AdminGate";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/format";
import {
  Boxes,
  ClipboardList,
  LayoutDashboard,
  MapPinned,
  Package,
  Repeat,
  Ticket,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/subscriptions", label: "Subscriptions", icon: Repeat },
  { href: "/admin/products", label: "CMS · Products", icon: Package },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket },
  { href: "/admin/delivery", label: "Delivery", icon: MapPinned },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-full bg-paper lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="bg-[#14241c] text-cream lg:min-h-full">
        <div className="px-5 py-5">
          <Logo tone="light" />
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-cream/50">Farm desk</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 lg:block lg:space-y-1 lg:overflow-visible" aria-label="Desk">
          {links.map((link) => {
            const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex shrink-0 items-center gap-2 px-3 py-2 text-sm",
                  active ? "bg-white/10 text-cream" : "text-cream/70 hover:bg-white/5 hover:text-cream",
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon size={16} />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden space-y-3 px-5 py-6 lg:block">
          <Link href="/" className="block text-sm text-cream/70 hover:text-cream">View the shop</Link>
          <button type="button" onClick={adminLogout} className="text-sm text-cream/70 hover:text-cream">
            Logout
          </button>
        </div>
      </aside>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Operations</p>
            <p className="text-sm text-muted">Orders, subscriptions, and delivery</p>
          </div>
          <span className="flex items-center gap-4 lg:hidden">
            <Link href="/" className="text-sm underline-offset-4 hover:underline">View the shop</Link>
            <button type="button" onClick={adminLogout} className="text-sm underline-offset-4 hover:underline">Logout</button>
          </span>
        </div>
        <div className="px-5 py-6 sm:px-8">{children}</div>
      </div>
    </div>
  );
}
