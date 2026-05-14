import { apiRequest } from "@/lib/api";
import type { Review, CreateReviewInput, UpdateReviewInput } from "./types";

export type { Review, CreateReviewInput, UpdateReviewInput } from "./types";

export async function createReview(input: CreateReviewInput): Promise<Review> {
  const response = await apiRequest<{ data: Review }>("/reviews", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return response.data || response;
}

export async function getMyReviews(): Promise<Review[]> {
  try {
    const response = await apiRequest<{ data: Review[] }>("/reviews/my-reviews");
    return Array.isArray(response?.data) ? response.data : [];
  } catch (error) {
    console.error("Failed to fetch my reviews:", error);
    return [];
  }
}

export async function updateReview(id: string, input: UpdateReviewInput): Promise<Review> {
  const response = await apiRequest<{ data: Review }>(`/reviews/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return response.data || response;
}

export async function deleteReview(id: string): Promise<void> {
  await apiRequest<void>(`/reviews/${id}`, {
    method: "DELETE",
  });
}

export async function getReviewsByDoctor(doctorId: string): Promise<Review[]> {
  const response = await apiRequest<
    | { data: Review[] }
    | { data: { data: Review[]; meta?: unknown } }
  >(`/reviews/doctor/${doctorId}`, {
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  });

  const result = response?.data;

  if (Array.isArray(result)) {
    return result;
  }

  if (result && typeof result === "object" && Array.isArray((result as any).data)) {
    return (result as any).data;
  }

  return [];
}

export async function getDoctorReceivedReviews(doctorId: string): Promise<Review[]> {
  const response = await apiRequest<
    | { data: Review[] }
    | { data: { data: Review[]; meta?: unknown } }
  >(`/reviews/doctor/${doctorId}`, {
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  });

  const result = response?.data;

  if (Array.isArray(result)) {
    return result;
  }

  if (result && typeof result === "object" && Array.isArray((result as any).data)) {
    return (result as any).data;
  }

  return [];
}
