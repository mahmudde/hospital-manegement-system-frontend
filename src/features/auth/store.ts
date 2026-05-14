"use client";

import { create } from "zustand";
import { getCurrentSession, getCurrentUser } from "./api";
import type { AuthSession, AuthUser, UserRole } from "./types";

const STORAGE_KEY = "mediconnect.auth.session";

function normalizeRole(role: unknown): UserRole {
  const value = String(role ?? "PATIENT").toUpperCase();
  console.log("normalizeRole input:", role, "normalized value:", value);
  if (value === "ADMIN" || value === "DOCTOR" || value === "RECEPTION" || value === "MANAGER" || value === "PATIENT") return value;
  console.log("normalizeRole: Invalid role, defaulting to PATIENT");
  return "PATIENT";
}

function readStoredSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed.user?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStoredSession(session: AuthSession | null) {
  if (typeof window === "undefined") return;
  if (!session) window.localStorage.removeItem(STORAGE_KEY);
  else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function normalizeSession(payload: unknown, fallbackEmail: string): AuthSession {
  if (!payload || typeof payload !== "object") {
    console.warn("normalizeSession: Invalid payload, returning fallback session");
    return {
      user: {
        id: fallbackEmail,
        name: fallbackEmail.split("@")[0],
        email: fallbackEmail,
        role: "PATIENT",
      },
    };
  }

  const root = payload as Record<string, unknown>;
  const data = (root.data ?? root) as Record<string, unknown> ?? {};
  const sessionSource = (data.session ?? root.session ?? data) as Record<string, unknown> ?? {};
  const userSource = (data.user ?? root.user ?? sessionSource.user ?? data.account ?? data) as Record<string, unknown> ?? {};
  const token = data.token ?? data.accessToken ?? root.token ?? root.accessToken ?? sessionSource.token ?? sessionSource.accessToken;

  console.log("normalizeSession userSource:", userSource);
  console.log("normalizeSession - checking role fields:");
  console.log("  userSource.role:", userSource.role);
  console.log("  userSource.userRole:", userSource.userRole);
  console.log("  userSource.appRole:", userSource.appRole);
  console.log("  data.role:", data.role);
  console.log("  sessionSource.role:", sessionSource.role);

  const user: AuthUser = {
    id: String(userSource.id ?? userSource._id ?? userSource.userId ?? fallbackEmail),
    name: String(userSource.name ?? userSource.fullName ?? fallbackEmail.split("@")[0]),
    email: String(userSource.email ?? fallbackEmail),
    role: normalizeRole(
      userSource.appRole ??
      userSource.userRole ??
      userSource.role ??
      data.appRole ??
      data.role ??
      sessionSource.appRole ??
      sessionSource.role
    ),
    image: userSource.image ? String(userSource.image) : userSource.profilePhoto ? String(userSource.profilePhoto) : undefined
  };

  console.log("normalizeSession result user:", user);

  return {
    user,
    accessToken: token ? String(token) : undefined
  };
}

type AuthState = {
  session: AuthSession | null;
  hasHydrated: boolean;
  setSession: (session: AuthSession) => void;
  hydrate: (options?: { force?: boolean }) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  hasHydrated: false,
  setSession: (session) => {
    writeStoredSession(session);
    set({ session, hasHydrated: true });
  },
  hydrate: async (options) => {
    const storedSession = readStoredSession();
    if (storedSession && !options?.force) {
      set({ session: storedSession, hasHydrated: true });
      return;
    }

    try {
      const sessionPayload = await getCurrentSession();
      const session = normalizeSession(sessionPayload, "");

      if (!session.user.email) {
        throw new Error("No valid session user found");
      }

      let mergedSession: AuthSession = session;

      try {
        const currentUserPayload = await getCurrentUser();
        const me =
          "data" in currentUserPayload ? currentUserPayload.data : currentUserPayload;

        mergedSession = {
          ...session,
          user: {
            ...session.user,
            id: String(me.id ?? session.user.id),
            name: String(me.name ?? session.user.name),
            email: String(me.email ?? session.user.email),
            role: normalizeRole(me.appRole ?? session.user.role),
            patientProfileId: me.patientProfile?.id,
            doctorProfileId: me.doctorProfile?.id,
          },
        };
      } catch (meError) {
        console.warn("/users/me failed during hydrate, using session only:", meError);
      }

      writeStoredSession(mergedSession);
      set({ session: mergedSession, hasHydrated: true });
      return;
    } catch (error) {
      console.warn("Session hydrate failed:", error);
      writeStoredSession(null);
      set({ session: null, hasHydrated: true });
    }
  },
  logout: () => {
    writeStoredSession(null);
    set({ session: null, hasHydrated: true });
  }
}));

export function getDashboardHome(role: UserRole) {
  if (role === "ADMIN") return "/dashboard/admin";
  if (role === "DOCTOR") return "/dashboard/doctor";
  if (role === "RECEPTION" || role === "MANAGER") return "/dashboard/manager";
  return "/dashboard";
}
