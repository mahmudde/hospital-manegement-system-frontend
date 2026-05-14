import { CalendarCheck, ChartNoAxesCombined, Clock, Video } from "lucide-react";
import { ModulePage } from "@/components/dashboard/module-page";
import { AdminAppointmentsTable } from "@/features/appointments/components/admin-appointments-table";

export default function AdminAppointmentsPage() {
  return (
    <ModulePage
      title="Appointment operations"
      description="Audit platform-wide appointment demand, confirmations, cancellations, payments, and consultation completion status."
      stats={[
        { label: "Total", value: "Audit", helper: "All appointments across platform.", icon: CalendarCheck },
        { label: "Pending", value: "Review", helper: "Awaiting confirmation/payment.", icon: Clock },
        { label: "Video", value: "Active", helper: "Online consultations.", icon: Video },
        { label: "Trends", value: "Ready", helper: "Appointment analytics cards prepared.", icon: ChartNoAxesCombined }
      ]}
      actions={[
        { title: "Doctors", description: "Filter appointment data by doctors.", href: "/dashboard/admin/doctors" },
        { title: "Payments", description: "Review paid/unpaid booking flow.", href: "/dashboard/admin/payments" },
        { title: "Support", description: "Handle appointment complaints.", href: "/dashboard/support" }
      ]}
    >
      <AdminAppointmentsTable />
    </ModulePage>
  );
}
