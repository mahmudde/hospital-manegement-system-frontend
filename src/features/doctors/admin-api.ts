import { apiRequest } from "@/lib/api";
import type { CreateDoctorInput, Department, Specialization } from "./types";

export async function createDoctorByAdmin(input: CreateDoctorInput): Promise<{ message: string }> {
  return apiRequest<{ message: string }>("/doctors/admin/create-doctor", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export async function getDepartments(): Promise<Department[]> {
  const response = await apiRequest<any>("/departments");
  return response.data || response;
}

export async function getSpecializations(): Promise<Specialization[]> {
  const response = await apiRequest<any>("/specializations");
  return response.data || response;
}
