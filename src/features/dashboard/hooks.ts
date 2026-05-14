import { useQuery } from "@tanstack/react-query";
import { getAdminDashboardStats, getDoctorDashboardStats, getPatientDashboardStats, type DashboardStats } from "./api";

export function usePatientDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "patient", "stats"],
    queryFn: getPatientDashboardStats,
  });
}

export function useDoctorDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "doctor", "stats"],
    queryFn: getDoctorDashboardStats,
  });
}

export function useAdminDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "admin", "stats"],
    queryFn: getAdminDashboardStats,
  });
}
