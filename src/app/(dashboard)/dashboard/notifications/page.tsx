import { Bell, CalendarCheck, CreditCard, ShieldAlert } from "lucide-react";
import { ModulePage } from "@/components/dashboard/module-page";

export default function NotificationsPage() {
  return <ModulePage title="Notifications" description="Manage appointment reminders, payment alerts, report updates, and important account notifications." stats={[{ label: "Unread", value: "0", helper: "New notifications requiring attention.", icon: Bell }, { label: "Appointments", value: "0", helper: "Booking and schedule reminders.", icon: CalendarCheck }, { label: "Payments", value: "0", helper: "Payment and refund updates.", icon: CreditCard }, { label: "Security", value: "0", helper: "Account and privacy alerts.", icon: ShieldAlert }]} actions={[{ title: "Open appointments", description: "Review appointment notifications.", href: "/dashboard/appointments" }, { title: "Payment center", description: "Check payment related alerts.", href: "/dashboard/payments" }, { title: "Settings", description: "Manage notification preferences.", href: "/dashboard/settings" }]} rows={[{ title: "Notification inbox", description: "Recent platform notifications will appear here.", status: "Ready" }]} />;
}
