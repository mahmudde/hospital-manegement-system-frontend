export interface Review {
  id: string;
  appointmentId: string;
  doctorId: string;
  patientId?: string;
  rating: number;
  comment?: string;
  createdAt: string;
  patient?: {
    id: string;
    name?: string;
    image?: string;
  };
}

export interface CreateReviewInput {
  appointmentId: string;
  doctorId: string;
  rating: number;
  comment?: string;
}

export interface UpdateReviewInput {
  rating?: number;
  comment?: string;
}
