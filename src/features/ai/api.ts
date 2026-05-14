import { apiRequest } from "@/lib/api";

export type AiDoctorSuggestionInput = {
  symptoms: string;
  preferredConsultationType?: "ONLINE" | "IN_PERSON";
};

export type AiTriageInput = {
  symptoms: string;
  age?: number;
  gender?: string;
};

export type AiPrescriptionExplanationInput = {
  prescriptionId: string;
  language?: "ENGLISH" | "BANGLA";
};

export type AiAdminDraftInput = {
  task: "DOCTOR_PROFILE_DRAFT" | "DEPARTMENT_DESCRIPTION" | "NOTIFICATION_DRAFT" | "SUPPORT_REPLY_DRAFT";
  input: string;
};

export type AiResponse = {
  answer: string;
  suggestions?: string[];
};

function normalizeAiResponse(payload: unknown, fallback: string): AiResponse {
  const root = payload as Record<string, unknown>;
  const data = (root.data ?? root) as Record<string, unknown>;
  const ai = (data.ai ?? data) as Record<string, unknown>;
  return {
    answer: String(data.answer ?? data.summary ?? data.message ?? ai.summary ?? ai.bookingSummary ?? ai.raw ?? JSON.stringify(ai, null, 2) ?? fallback),
    suggestions: Array.isArray(data.suggestions) ? data.suggestions.map(String) : undefined
  };
}

export async function getDoctorSuggestion(input: AiDoctorSuggestionInput): Promise<AiResponse> {
  const response = await apiRequest<unknown>("/ai/doctor-suggestion", {
    method: "POST",
    body: JSON.stringify(input)
  });

  return normalizeAiResponse(response, "The AI doctor suggestion could not be generated right now.");
}

export async function getTriage(input: AiTriageInput): Promise<AiResponse> {
  const response = await apiRequest<unknown>("/ai/triage", {
    method: "POST",
    body: JSON.stringify(input)
  });

  return normalizeAiResponse(response, "The AI triage could not be generated right now.");
}

export async function explainPrescription(input: AiPrescriptionExplanationInput): Promise<AiResponse> {
  const response = await apiRequest<unknown>("/ai/prescription-explanation", {
    method: "POST",
    body: JSON.stringify(input)
  });

  return normalizeAiResponse(response, "The prescription explanation could not be generated right now.");
}

export async function generateAdminDraft(input: AiAdminDraftInput): Promise<AiResponse> {
  const response = await apiRequest<unknown>("/ai/admin-draft", {
    method: "POST",
    body: JSON.stringify(input)
  });

  return normalizeAiResponse(response, "The admin draft could not be generated right now.");
}

export async function getAdminAiHistory() {
  return apiRequest<unknown>("/ai/admin-history");
}
