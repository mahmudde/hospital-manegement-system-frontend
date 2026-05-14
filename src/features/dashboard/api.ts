import { apiRequest } from "@/lib/api";
import { getPatientAppointments, getAdminAppointments } from "../appointments/api";
import { getDoctors } from "../doctors/api";

export type DashboardStats = {
  upcomingAppointments?: number;
  pendingPayments?: number;
  sharedReports?: number;
  aiInteractions?: number;
  totalPatients?: number;
  totalDoctors?: number;
  totalAppointments?: number;
  totalPayments?: number;
  totalRevenue?: number;
  pendingReviews?: number;
  completedConsultations?: number;
  totalUsers?: number;
};

// Derive patient stats from existing appointments data
export async function getPatientDashboardStats(): Promise<DashboardStats> {
  const appointments = await getPatientAppointments();
  
  // Count upcoming appointments (future scheduled appointments)
  const upcomingAppointments = appointments.filter(
    (apt) => new Date(apt.scheduledAt) > new Date() && apt.status !== "CANCELLED"
  ).length;
  
  // Count pending payments
  const pendingPayments = appointments.filter(
    (apt) => apt.paymentStatus === "UNPAID"
  ).length;

  return {
    upcomingAppointments,
    pendingPayments,
    sharedReports: 0, // Reports feature not yet integrated
    aiInteractions: 0, // AI history not yet integrated
  };
}

// Derive doctor stats from existing data
export async function getDoctorDashboardStats(): Promise<DashboardStats> {
  // For now, return placeholder data since doctor-specific endpoints aren't available
  // This will be updated when doctor appointments endpoint is available
  return {
    totalAppointments: 0,
    completedConsultations: 0,
    pendingReviews: 0,
    totalPatients: 0,
  };
}

// Derive admin stats from existing data
export async function getAdminDashboardStats(): Promise<DashboardStats> {
  try {
    // Get doctors count
    const doctorsResponse = await getDoctors({ page: "1", limit: "1" });
    const totalDoctors = doctorsResponse.meta?.total ?? 0;

    // Get admin appointments for stats
    const adminAppointments = await getAdminAppointments();
    const totalAppointments = adminAppointments.length;

    // Calculate revenue from paid appointments
    const totalRevenue = adminAppointments
      .filter((apt) => apt.paymentStatus === "PAID")
      .reduce((sum, apt) => sum + (apt.payableAmount || 0), 0);

    return {
      totalUsers: 0, // User count not available from existing endpoints
      totalDoctors,
      totalAppointments,
      totalRevenue,
    };
  } catch (error) {
    return {
      totalUsers: 0,
      totalDoctors: 0,
      totalAppointments: 0,
      totalRevenue: 0,
    };
  }
}
