import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteNavbar />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
