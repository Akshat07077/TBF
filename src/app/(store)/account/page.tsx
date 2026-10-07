import { AccountView } from "@/components/account/AccountView";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <div className="shell py-10 md:py-14">
      <AccountView />
    </div>
  );
}
