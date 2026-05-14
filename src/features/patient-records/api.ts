import { apiRequest } from "@/lib/api";

export type ReportInput = {
  title: string;
  category: string;
  notes?: string;
};

export type ReviewInput = {
  doctorId: string;
  rating: number;
  comment: string;
};

export type SupportTicketInput = {
  subject: string;
  category: string;
  priority: string;
  message: string;
};

export async function createReport(input: ReportInput) {
  return apiRequest<unknown>("/reports", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export async function createReview(input: ReviewInput) {
  return apiRequest<unknown>("/reviews", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export async function createSupportTicket(input: SupportTicketInput) {
  return apiRequest<unknown>("/support/tickets", {
    method: "POST",
    body: JSON.stringify(input)
  });
}
