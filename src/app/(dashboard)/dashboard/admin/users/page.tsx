import { Shield, UserCheck, UserCog, Users } from "lucide-react";
import { ModulePage } from "@/components/dashboard/module-page";

export default function AdminUsersPage() {
  return <ModulePage title="User management" description="Manage patients, doctors, admins, managers, account status, roles, verification, and access controls." stats={[{ label: "Users", value: "0", helper: "Registered platform users.", icon: Users }, { label: "Patients", value: "0", helper: "Patient accounts.", icon: UserCheck }, { label: "Staff", value: "0", helper: "Doctor, admin, and manager accounts.", icon: UserCog }, { label: "Roles", value: "4", helper: "Role-based access model ready.", icon: Shield }]} actions={[{ title: "Doctors", description: "Review doctor profiles and verification.", href: "/dashboard/admin/doctors" }, { title: "Support", description: "Resolve account access issues.", href: "/dashboard/support" }, { title: "Settings", description: "Configure system policies.", href: "/dashboard/settings" }]} rows={[{ title: "User directory", description: "Admin user table with search, filters, role updates, and status actions will appear here.", status: "Ready" }]} />;
}
