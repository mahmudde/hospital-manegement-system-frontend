import { AUTH_BASE_URL, API_BASE_URL, apiRequest, getStoredAccessToken, type ApiResponse } from "@/lib/api";
import type { DemoCredentials } from "./types";

async function authRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${AUTH_BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    },
    ...init
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message ?? "Authentication request failed. Please try again.");
  }

  return payload as T;
}

export async function getDemoCredentials() {
  const response = await apiRequest<ApiResponse<DemoCredentials>>("/demo/credentials");
  return response.data;
}

export async function signInWithEmail(input: { email: string; password: string }) {
  return authRequest<unknown>("/sign-in/email", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export async function signInWithGoogle(callbackURL: string) {
  return authRequest<{ url?: string; data?: { url?: string } }>("/sign-in/social", {
    method: "POST",
    body: JSON.stringify({ provider: "google", callbackURL })
  });
}

export async function registerWithEmail(input: { name: string; email: string; password: string }) {
  return authRequest<unknown>("/sign-up/email", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export async function requestPasswordReset(input: { email: string }) {
  return authRequest<unknown>("/forget-password", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export async function resetPassword(input: { token: string; password: string }) {
  return authRequest<unknown>("/reset-password", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export async function getCurrentSession() {
  return authRequest<unknown>("/get-session");
}

export async function getCurrentUser() {
  const token = getStoredAccessToken();

  const response = await fetch(`${API_BASE_URL}/users/me`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message ?? "Failed to fetch current user");
  }

  return payload as
    | {
        id: string;
        name: string;
        email: string;
        appRole: string;
        patientProfile?: { id: string };
        doctorProfile?: { id: string };
      }
    | {
        data: {
          id: string;
          name: string;
          email: string;
          appRole: string;
          patientProfile?: { id: string };
          doctorProfile?: { id: string };
        };
      };
}

export async function signOut() {
  return authRequest<unknown>("/sign-out", { method: "POST" });
}
