"use client";

import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { useDoctorDashboardStats } from "@/features/dashboard/hooks";

export default function DoctorDashboardPage() {
  const { data: stats, isLoading, isError, error } = useDoctorDashboardStats();

  return (
    <DashboardOverview
      title="Doctor overview"
      description="Review schedules, appointments, consultations, video sessions, shared reports, prescriptions, and patient reviews."
      stats={stats}
      isLoading={isLoading}
      isError={isError}
      error={error instanceof Error ? error.message : undefined}
    />
  );
}
