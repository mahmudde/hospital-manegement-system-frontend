"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import { Activity, BarChart3, Bell, Bot, CalendarCheck, CreditCard, FileText, LayoutDashboard, LifeBuoy, LogOut, Menu, Settings, Star, Stethoscope, User, Users, Video, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { AuthGuard } from "@/features/auth/components/auth-guard";
import { signOut } from "@/features/auth/api";
import { getDashboardHome, useAuthStore } from "@/features/auth/store";
import type { UserRole } from "@/features/auth/types";

const baseNavItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/dashboard/consultations", label: "Video Consults", icon: Video },
  { href: "/dashboard/payments", label: "Payments", icon: CreditCard },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
  { href: "/dashboard/prescriptions", label: "Prescriptions", icon: FileText },
  { href: "/dashboard/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
  { href: "/dashboard/ai-tools", label: "AI Tools", icon: Bot },
  { href: "/dashboard/settings", label: "Settings", icon: Settings }
];

const roleNavItems: Record<UserRole, typeof baseNavItems> = {
  PATIENT: baseNavItems,
  DOCTOR: [
    { href: "/dashboard/doctor", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/doctor/appointments", label: "Appointments", icon: CalendarCheck },
    { href: "/dashboard/doctor/consultations", label: "Video Consults", icon: Video },
    { href: "/dashboard/doctor/schedule", label: "Schedule", icon: Stethoscope },
    { href: "/dashboard/reports", label: "Patient Reports", icon: FileText },
    { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
    { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
    { href: "/dashboard/ai-tools", label: "AI Tools", icon: Bot },
    { href: "/dashboard/settings", label: "Settings", icon: Settings }
  ],
  ADMIN: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Users", icon: Users },
    { href: "/dashboard/admin/doctors", label: "Doctors", icon: Stethoscope },
    { href: "/dashboard/admin/appointments", label: "Appointments", icon: CalendarCheck },
    { href: "/dashboard/admin/payments", label: "Payments", icon: CreditCard },
    { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
    { href: "/dashboard/ai-tools", label: "AI Tools", icon: Bot },
    { href: "/dashboard/settings", label: "Settings", icon: Settings }
  ],
  MANAGER: [
    { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/manager/operations", label: "Operations", icon: Activity },
    { href: "/dashboard/admin/appointments", label: "Appointments", icon: CalendarCheck },
    { href: "/dashboard/admin/doctors", label: "Doctors", icon: Stethoscope },
    { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
    { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
    { href: "/dashboard/ai-tools", label: "AI Tools", icon: Bot },
    { href: "/dashboard/settings", label: "Settings", icon: Settings }
  ],
  RECEPTION: [
    { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/manager/operations", label: "Operations", icon: Activity },
    { href: "/dashboard/admin/appointments", label: "Appointments", icon: CalendarCheck },
    { href: "/dashboard/admin/doctors", label: "Doctors", icon: Stethoscope },
    { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
    { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
    { href: "/dashboard/ai-tools", label: "AI Tools", icon: Bot },
    { href: "/dashboard/settings", label: "Settings", icon: Settings }
  ]
};

export function DashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const session = useAuthStore((state) => state.session);
  const logout = useAuthStore((state) => state.logout);
  const role = session?.user.role ?? "PATIENT";
  const navItems = roleNavItems[role];
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const handleLogout = async () => {
    await signOut().catch(() => null);
    logout();
    router.replace("/login");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-muted/35">
        <aside className="fixed inset-y-0 left-0 hidden w-72 border-r bg-card p-4 lg:block">
          <Link href="/" className="mb-8 flex items-center gap-2 font-bold">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground"><Activity className="h-5 w-5" /></span>
            <span>MediConnect Care</span>
          </Link>
          <nav className="grid gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <item.icon className={`h-4 w-4 ${isActive ? "text-primary" : ""}`} /> {item.label}
                </Link>
              );
            })}
          </nav>
          <Button variant="outline" className="mt-6 w-full justify-start" onClick={() => void handleLogout()}>
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </aside>
        <div className="lg:pl-72">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setIsMobileNavOpen((value) => !value)} aria-label="Toggle dashboard navigation">
                {isMobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div>
              <p className="text-sm capitalize text-muted-foreground">{role.toLowerCase()} dashboard</p>
              <h1 className="font-bold">{session?.user.name ?? "Care workspace"}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/dashboard/profile" className="grid h-10 w-10 place-items-center rounded-full border bg-card"><User className="h-4 w-4" /></Link>
              <Button variant="ghost" size="sm" onClick={() => void handleLogout()}><LogOut className="h-4 w-4" /></Button>
            </div>
          </header>
          {isMobileNavOpen ? (
            <div className="border-b bg-card p-4 lg:hidden">
              <nav className="grid gap-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileNavOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <item.icon className={`h-4 w-4 ${isActive ? "text-primary" : ""}`} /> {item.label}
                    </Link>
                  );
                })}
              </nav>
              <Button variant="outline" className="mt-4 w-full justify-start" onClick={() => void handleLogout()}>
                <LogOut className="h-4 w-4" /> Logout
              </Button>
            </div>
          ) : null}
          <main className="px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
