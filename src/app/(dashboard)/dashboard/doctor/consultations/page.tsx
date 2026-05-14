import { MonitorCheck, Stethoscope, Video } from "lucide-react";
import { ModulePage } from "@/components/dashboard/module-page";

export default function DoctorConsultationsPage() {
  return (
    <ModulePage
      title="Doctor video consultations"
      description="Prepare, launch, and complete online visits with appointment-linked video rooms."
      stats={[
        { label: "Ready rooms", value: "6", helper: "Confirmed appointments with video access", icon: Video },
        { label: "Follow-ups", value: "9", helper: "Patients needing post-call review", icon: Stethoscope },
        { label: "Completed today", value: "4", helper: "Consultations closed with notes", icon: MonitorCheck }
      ]}
      actions={[
        { title: "Open appointments", description: "Join video rooms from the confirmed appointment queue.", href: "/dashboard/doctor/appointments" },
        { title: "Manage schedule", description: "Adjust online consultation availability and clinic slots.", href: "/dashboard/doctor/schedule" },
        { title: "Review reports", description: "Check patient reports before joining a video consultation.", href: "/dashboard/reports" }
      ]}
      rows={[
        { title: "Online appointments", description: "Join confirmed virtual appointments from the doctor appointment queue.", status: "Live workflow" },
        { title: "Clinical preparation", description: "Review patient notes and uploaded reports before opening the room.", status: "Before call" },
        { title: "Post-call documentation", description: "Complete prescriptions and follow-up instructions after consultation.", status: "After call" }
      ]}
    />
  );
}
