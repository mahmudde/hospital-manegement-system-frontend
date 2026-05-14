import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardStats } from "@/features/dashboard/api";

export interface DashboardOverviewProps {
  title: string;
  description: string;
  stats?: DashboardStats;
  isLoading?: boolean;
  isError?: boolean;
  error?: string;
}

const patientStatsConfig = [
  { key: "upcomingAppointments" as const, label: "Upcoming appointments", helper: "Your scheduled appointments" },
  { key: "pendingPayments" as const, label: "Pending payments", helper: "Payments awaiting completion" },
  { key: "sharedReports" as const, label: "Shared reports", helper: "Medical reports shared with you" },
  { key: "aiInteractions" as const, label: "AI interactions", helper: "AI tools and consultations used" },
];

const doctorStatsConfig = [
  { key: "totalAppointments" as const, label: "Total appointments", helper: "All patient appointments" },
  { key: "completedConsultations" as const, label: "Completed consultations", helper: "Finished video/in-person sessions" },
  { key: "pendingReviews" as const, label: "Pending reviews", helper: "Patient reviews awaiting response" },
  { key: "totalPatients" as const, label: "Total patients", helper: "Unique patients treated" },
];

const adminStatsConfig = [
  { key: "totalUsers" as const, label: "Total users", helper: "Registered users in system" },
  { key: "totalDoctors" as const, label: "Total doctors", helper: "Active doctor profiles" },
  { key: "totalAppointments" as const, label: "Total appointments", helper: "All scheduled appointments" },
  { key: "totalRevenue" as const, label: "Total revenue", helper: "Revenue from all payments" },
];

export function DashboardOverview({ title, description, stats, isLoading, isError, error }: DashboardOverviewProps) {
  // Determine which stats config to use based on title
  const statsConfig = title.toLowerCase().includes("patient") 
    ? patientStatsConfig 
    : title.toLowerCase().includes("doctor")
    ? doctorStatsConfig
    : adminStatsConfig;

  if (isError) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-black tracking-tight">{title}</h2>
          <p className="mt-2 text-muted-foreground">{description}</p>
        </div>
        <div className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
          {error || "Unable to load dashboard statistics. Please try again."}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-black tracking-tight">{title}</h2>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statsConfig.map(({ key, label, helper }) => (
          <Card key={key}>
            <CardHeader>
              <CardDescription>{label}</CardDescription>
              {isLoading ? (
                <CardTitle className="text-3xl text-muted-foreground">Loading...</CardTitle>
              ) : (
                <CardTitle className="text-3xl">{stats?.[key] ?? 0}</CardTitle>
              )}
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{helper}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
