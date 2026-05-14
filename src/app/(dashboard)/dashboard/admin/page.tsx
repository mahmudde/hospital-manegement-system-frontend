"use client";

import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { useAdminDashboardStats } from "@/features/dashboard/hooks";

export default function AdminDashboardPage() {
  const { data: stats, isLoading, isError, error } = useAdminDashboardStats();

  return (
    <DashboardOverview
      title="Admin overview"
      description="Monitor users, doctors, appointments, payments, support tickets, reviews, analytics, system settings, and AI history."
      stats={stats}
      isLoading={isLoading}
      isError={isError}
      error={error instanceof Error ? error.message : undefined}
    />
  );
}
