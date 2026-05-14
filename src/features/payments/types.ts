export type InitiatePaymentInput = {
  appointmentId: string;
};

export type PaymentSession = {
  paymentId?: string;
  transactionId?: string;
  redirectUrl: string;
  amount?: number;
};

export type PaymentStatus = "success" | "failed" | "cancelled";
