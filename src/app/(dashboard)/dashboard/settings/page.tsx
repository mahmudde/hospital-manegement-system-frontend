import { Bell, KeyRound, Shield, UserCog } from "lucide-react";
import { ModulePage } from "@/components/dashboard/module-page";

export default function SettingsPage() {
  return <ModulePage title="Settings" description="Manage profile preferences, password, notifications, privacy, accessibility, and account security." stats={[{ label: "Profile", value: "Ready", helper: "Personal and contact settings.", icon: UserCog }, { label: "Security", value: "2FA", helper: "Password and account protection flow.", icon: Shield }, { label: "Notifications", value: "On", helper: "Email and platform alerts.", icon: Bell }, { label: "Access", value: "Role", helper: "Role-aware dashboard settings.", icon: KeyRound }]} actions={[{ title: "Edit profile", description: "Update personal information.", href: "/dashboard/profile" }, { title: "Notifications", description: "Review alert inbox and preferences.", href: "/dashboard/notifications" }, { title: "Support", description: "Request account support.", href: "/dashboard/support" }]} rows={[{ title: "Account preferences", description: "Settings forms will be wired to profile and auth endpoints.", status: "Ready" }]} />;
}
