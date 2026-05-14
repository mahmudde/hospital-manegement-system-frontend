import { AppointmentsList } from "@/features/appointments/components/appointments-list";

export default function DashboardAppointmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-black tracking-tight">My appointments</h2>
        <p className="mt-2 text-muted-foreground">Track online and in-person consultations, payment status, and appointment progress.</p>
      </div>
      <AppointmentsList />
    </div>
  );
}
