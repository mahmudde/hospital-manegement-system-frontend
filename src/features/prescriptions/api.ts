import { apiRequest } from "@/lib/api";

export type PrescriptionItemInput = {
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  sortOrder?: number;
};

export type PrescriptionLabTestInput = {
  testName: string;
  notes?: string;
};

export type Prescription = {
  id: string;
  appointmentId: string;
  patientProfileId: string;
  doctorId: string;
  diagnosis?: string;
  advice?: string;
  followUpInstructions?: string;
  followUpDate?: string;
  pdfUrl?: string;
  pdfStoragePath?: string;
  issuedAt: string;
  createdAt: string;
  updatedAt: string;
  items?: Array<{
    id: string;
    medicineName: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions?: string;
    sortOrder: number;
  }>;
  labTests?: Array<{
    id: string;
    testName: string;
    notes?: string;
  }>;
  patientProfile?: {
    id: string;
    user?: {
      id: string;
      name?: string;
      email?: string;
    };
  };
  doctor?: {
    id: string;
    name?: string;
    email?: string;
  };
  appointment?: {
    id: string;
    scheduledAt?: string;
  };
};

export type CreatePrescriptionPayload = {
  appointmentId: string;
  patientProfileId: string;
  doctorId: string;
  diagnosis?: string;
  advice?: string;
  followUpInstructions?: string;
  followUpDate?: string;
  items?: PrescriptionItemInput[];
  labTests?: PrescriptionLabTestInput[];
};

export async function getPrescriptionByAppointment(appointmentId: string) {
  const response = await apiRequest<Prescription | { data: Prescription | null }>(
    `/prescriptions/appointment/${appointmentId}` 
  );

  return "data" in response ? response.data : response;
}

export async function getPatientPrescriptions(patientProfileId: string) {
  const response = await apiRequest<Prescription[] | { data: Prescription[] }>(
    `/prescriptions/patient/${patientProfileId}` 
  );

  return "data" in response ? response.data : response;
}

export async function getMyPrescriptions(): Promise<Prescription[]> {
  const response = await apiRequest<Prescription[] | { data: Prescription[] | null }>(
    `/prescriptions/my-prescriptions` 
  );

  const result = "data" in response ? response.data : response;

  return Array.isArray(result) ? result : [];
}

export async function getMyAuthoredPrescriptions(): Promise<Prescription[]> {
  const response = await apiRequest<Prescription[] | { data: Prescription[] | null }>(
    `/prescriptions/my-authored` 
  );

  const result = "data" in response ? response.data : response;

  return Array.isArray(result) ? result : [];
}

export async function getPrescriptionById(id: string) {
  const response = await apiRequest<Prescription | { data: Prescription }>(
    `/prescriptions/${id}` 
  );

  return "data" in response ? response.data : response;
}

export async function createPrescription(payload: CreatePrescriptionPayload) {
  const response = await apiRequest<Prescription | { data: Prescription }>(
    `/prescriptions`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );

  return "data" in response ? response.data : response;
}

export async function updatePrescription(
  id: string,
  payload: {
    diagnosis?: string;
    advice?: string;
    followUpInstructions?: string;
    followUpDate?: string;
  }
) {
  const response = await apiRequest<Prescription | { data: Prescription }>(
    `/prescriptions/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    }
  );

  return "data" in response ? response.data : response;
}

export async function generatePrescriptionPdf(id: string) {
  const response = await apiRequest<
    | {
        fileName: string;
        pdfUrl: string;
        pdfStoragePath: string;
        prescription: Prescription;
      }
    | {
        data: {
          fileName: string;
          pdfUrl: string;
          pdfStoragePath: string;
          prescription: Prescription;
        };
      }
  >(`/prescriptions/${id}/generate-pdf`, {
    method: "POST",
  });

  return "data" in response ? response.data : response;
}
