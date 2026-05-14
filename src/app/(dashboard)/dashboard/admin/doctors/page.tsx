import { BadgeCheck, Building2, Stethoscope, UserPlus } from "lucide-react";
import { ModulePage } from "@/components/dashboard/module-page";

export default function AdminDoctorsPage() {
  return (
    <ModulePage
      title="Doctor management"
      description="Manage doctor profiles, departments, specializations, verification, fees, availability, and public discoverability."
      stats={[
        { label: "Doctors", value: "0", helper: "Doctor profiles in platform.", icon: Stethoscope },
        { label: "Verified", value: "0", helper: "Approved doctors.", icon: BadgeCheck },
        { label: "Departments", value: "0", helper: "Clinical departments configured.", icon: Building2 },
        { label: "Invites", value: "0", helper: "Doctor onboarding queue.", icon: UserPlus }
      ]}
      actions={[
        { title: "Create Doctor", description: "Register a new doctor profile directly.", href: "/dashboard/admin/doctors/create" },
        { title: "Explore public list", description: "Review doctor listing experience.", href: "/explore" },
        { title: "Users", description: "Manage doctor user accounts.", href: "/dashboard/admin/users" },
        { title: "Appointments", description: "Audit doctor appointment activity.", href: "/dashboard/admin/appointments" }
      ]}
      rows={[
        { title: "Doctor directory", description: "Doctor CRUD, approval, filters, and verification actions will appear here.", status: "Ready" }
      ]}
    />
  );
}
