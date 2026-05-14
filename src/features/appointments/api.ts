import { apiRequest } from "@/lib/api";
import type { Appointment, CreateAppointmentInput } from "./types";

export async function createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
  const response = await apiRequest<{ data: Appointment }>("/appointments", {
    method: "POST",
    body: JSON.stringify(input)
  });
  return response.data;
}

export async function getPatientAppointments(): Promise<Appointment[]> {
  const response = await apiRequest<{ data: Appointment[] }>("/appointments");
  return response.data;
}

export async function getDoctorAppointments(): Promise<Appointment[]> {
  const response = await apiRequest<{ data: Appointment[] }>(
    "/appointments/doctor/my-appointments",
    {
      headers: {
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    }
  );

  return Array.isArray(response?.data) ? response.data : [];
}

export async function getAppointment(id: string): Promise<Appointment | null> {
  const response = await apiRequest<Appointment | { data: Appointment | null }>(`/appointments/${id}`, {
    headers: {
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache'
    }
  });
  
  const result = "data" in response ? response.data : response;
  return result ?? null;
}

export async function updateAppointment(id: string, data: Partial<CreateAppointmentInput>): Promise<Appointment> {
  const response = await apiRequest<{ data: Appointment }>(`/appointments/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data)
  });
  return response.data;
}

export async function getAdminAppointments(): Promise<Appointment[]> {
  const response = await apiRequest<{ data: Appointment[] }>("/admin/appointments");
  return response.data;
}

export async function updateAppointmentStatus(appointmentId: string, status: string): Promise<Appointment> {
  const response = await apiRequest<{ data: Appointment }>(`/appointments/${appointmentId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
  return response.data;
}
