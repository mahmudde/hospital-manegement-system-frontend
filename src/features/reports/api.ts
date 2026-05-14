import { apiRequest } from "@/lib/api";
import type { Report, CreateReportInput } from "./types";

export type { Report, CreateReportInput } from "./types";

export async function createReport(input: CreateReportInput): Promise<Report> {
  const formData = new FormData();
  formData.append("title", input.title);
  formData.append("file", input.file);
  formData.append("patientProfileId", input.patientProfileId);
  formData.append("uploadedByUserId", input.uploadedByUserId);
  formData.append("reportCategory", input.reportCategory);
  if (input.description) formData.append("description", input.description);
  if (input.appointmentId) formData.append("appointmentId", input.appointmentId);
  if (input.sharedWithDoctorId) formData.append("sharedWithDoctorId", input.sharedWithDoctorId);

  const token = localStorage.getItem("mediconnect.auth.session");
  const session = token ? JSON.parse(token) : null;
  const accessToken = session?.accessToken;

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/medical-reports`, {
    method: "POST",
    credentials: "include",
    headers: {
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || "Failed to upload report");
  }

  const payload = await response.json();
  return payload.data || payload;
}

export async function getMyReports(patientProfileId: string): Promise<Report[]> {
  try {
    const response = await apiRequest<{ data: Report[] }>(
      `/medical-reports/patient?patientProfileId=${patientProfileId}`
    );
    return Array.isArray(response?.data) ? response.data : [];
  } catch (error) {
    console.error("Failed to fetch reports:", error);
    return [];
  }
}

export async function getReportById(id: string): Promise<Report | null> {
  try {
    const response = await apiRequest<Report | { data: Report | null }>(`/medical-reports/${id}`);
    const result = "data" in response ? response.data : response;
    return result ?? null;
  } catch (error) {
    console.error("Failed to fetch report:", error);
    return null;
  }
}

export async function getReportAccessUrl(id: string): Promise<string | null> {
  try {
    const response = await apiRequest<{ accessUrl: string } | { data: { accessUrl: string } }>(`/medical-reports/${id}/access-url`);
    const result = "data" in response ? response.data : response;
    return result.accessUrl || null;
  } catch (error) {
    console.error("Failed to fetch report access URL:", error);
    return null;
  }
}

export async function getDoctorSharedReports(doctorUserId: string): Promise<Report[]> {
  try {
    const response = await apiRequest<{ data: Report[] }>(
      `/medical-reports/doctor-shared?sharedWithDoctorId=${doctorUserId}`
    );
    return Array.isArray(response?.data) ? response.data : [];
  } catch (error) {
    console.error("Failed to fetch doctor shared reports:", error);
    return [];
  }
}
