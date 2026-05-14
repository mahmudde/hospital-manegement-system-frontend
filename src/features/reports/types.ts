export type ReportCategory =
  | "BLOOD_TEST"
  | "XRAY"
  | "MRI"
  | "CT_SCAN"
  | "ULTRASOUND"
  | "ECG"
  | "PRESCRIPTION"
  | "DIAGNOSIS"
  | "DISCHARGE_SUMMARY"
  | "OTHER";

export interface Report {
  id: string;
  title: string;
  description?: string;
  fileUrl?: string;
  fileType?: string;
  uploadedAt: string;
  patientId: string;
  doctorId?: string;
  appointmentId?: string;
  patient?: {
    id: string;
    name: string;
  };
  doctor?: {
    id: string;
    name: string;
  };
  appointment?: {
    id: string;
    scheduledAt: string;
  };
}

export interface CreateReportInput {
  title: string;
  description?: string;
  file: File;
  patientProfileId: string;
  uploadedByUserId: string;
  reportCategory: ReportCategory;
  appointmentId?: string;
  sharedWithDoctorId?: string;
}
