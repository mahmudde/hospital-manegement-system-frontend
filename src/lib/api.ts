export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1";
export const AUTH_BASE_URL = process.env.NEXT_PUBLIC_AUTH_BASE_URL ?? "http://localhost:5000/api/auth";

// Get backend base URL for file uploads (without /api/v1 suffix)
export function getBackendBaseUrl(): string {
  const baseUrl = API_BASE_URL.replace(/\/api\/v1$/, "");
  return baseUrl;
}

// Convert relative URL to absolute backend URL for files
export function getAbsoluteFileUrl(relativeUrl: string | null | undefined): string | null {
  if (!relativeUrl) return null;
  if (relativeUrl.startsWith("http://") || relativeUrl.startsWith("https://")) {
    return relativeUrl;
  }
  return `${getBackendBaseUrl()}${relativeUrl.startsWith("/") ? relativeUrl : `/${relativeUrl}`}`;
}

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function getStoredAccessToken() {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem("mediconnect.auth.session");
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as { accessToken?: string };
    return parsed.accessToken ?? null;
  } catch {
    return null;
  }
}

export { getStoredAccessToken };

function clearStoredAuthOnUnauthorized() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("mediconnect.auth.session");
  if (window.location.pathname.startsWith("/dashboard")) {
    window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
  }
}

export async function apiRequest<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const token = getStoredAccessToken();

  const { headers: initHeaders, ...restInit } = init ?? {};

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...restInit,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(initHeaders ?? {}),
    },
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401) clearStoredAuthOnUnauthorized();

    console.error("API Error Response:", {
      path,
      status: response.status,
      payload,
    });

    throw new ApiError(
      payload?.message ?? "Request failed. Please try again.",
      response.status
    );
  }

  return payload as T;
}
