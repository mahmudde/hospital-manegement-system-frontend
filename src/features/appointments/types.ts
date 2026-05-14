export type ConsultationType = "ONLINE" | "IN_PERSON";

export type CreateAppointmentInput = {
  patientId: string;
  doctorId: string;
  availabilitySlotId?: string;
  clinicLocationId?: string;
  consultationType: ConsultationType;
  scheduledAt: string;
  startAt: string;
  endAt: string;
  reasonForVisit?: string;
  symptomsSummary?: string;
};

export type Appointment = {
  id: string;
  doctorId: string;
  consultationType: ConsultationType;
  scheduledAt: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  paymentStatus: "UNPAID" | "PAID" | "FAILED" | "REFUNDED";
  payableAmount: number;
};
