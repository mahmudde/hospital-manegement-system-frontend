import { apiRequest, type ApiResponse } from "@/lib/api";

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  image?: string | null;
  role?: string;
  appRole?: string;
};

export type UpdateProfileInput = {
  name?: string;
  phone?: string;
  image?: string;
};

export async function getMyProfile() {
  const response = await apiRequest<ApiResponse<UserProfile>>("/users/me");
  return response.data;
}

export async function updateMyProfile(input: UpdateProfileInput) {
  const response = await apiRequest<ApiResponse<UserProfile>>("/users/me", {
    method: "PATCH",
    body: JSON.stringify(input)
  });
  return response.data;
}
