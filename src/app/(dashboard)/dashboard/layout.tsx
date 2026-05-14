import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { AuthHydrator } from "@/features/auth/auth-hydrator";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AuthHydrator />
      <DashboardShell>{children}</DashboardShell>
    </>
  );
}
