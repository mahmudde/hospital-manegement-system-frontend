export type DemoCredentials = {
  admin: { email: string; password: string };
  patient: { email: string; password: string };
  doctor: { email: string; password: string };
};

export type UserRole = "PATIENT" | "DOCTOR" | "ADMIN" | "RECEPTION" | "MANAGER";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  image?: string;
  patientProfileId?: string;
  doctorProfileId?: string;
};

export type AuthSession = {
  user: AuthUser;
  accessToken?: string;
};
