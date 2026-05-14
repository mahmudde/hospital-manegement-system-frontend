import { apiRequest } from "@/lib/api";
import type { Doctor, DoctorFilters, PaginatedDoctors } from "./types";

function buildQuery(filters: DoctorFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  return params.toString();
}

export async function getDoctors(filters: DoctorFilters): Promise<PaginatedDoctors> {
  const query = buildQuery({ limit: "10", page: "1", ...filters });
  const response = await apiRequest<any>(`/doctors?${query}`);
  
  // The API returns { success: true, data: { meta: { ... }, data: [ ... ] } }
  const payload = response.data;
  const rawData = Array.isArray(payload?.data) ? payload.data : [];
  
  return {
    data: rawData,
    meta: {
      page: Number(payload?.meta?.page ?? 1),
      limit: Number(payload?.meta?.limit ?? 10),
      total: Number(payload?.meta?.total ?? 0),
      totalPages: Number(payload?.meta?.totalPage ?? 1)
    }
  };
}

export async function getDoctor(id: string): Promise<Doctor> {
  if (!id) {
    throw new Error("Doctor ID is required");
  }
  const response = await apiRequest<any>(`/doctors/${id}`);
  return response.data;
}
