import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAdminAppointments, getAppointment, getPatientAppointments, updateAppointmentStatus } from "./api";

export function usePatientAppointments() {
  return useQuery({
    queryKey: ["patient-appointments"],
    queryFn: getPatientAppointments
  });
}

export function useAppointment(id: string) {
  return useQuery({
    queryKey: ["appointment", id],
    queryFn: () => getAppointment(id),
    enabled: !!id
  });
}

export function useAdminAppointments() {
  return useQuery({
    queryKey: ["admin-appointments"],
    queryFn: getAdminAppointments
  });
}

export function useUpdateAppointmentStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ appointmentId, status }: { appointmentId: string; status: string }) => 
      updateAppointmentStatus(appointmentId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-appointments"] });
      queryClient.invalidateQueries({ queryKey: ["patient-appointments"] });
    }
  });
}
