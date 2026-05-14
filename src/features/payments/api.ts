import { apiRequest } from "@/lib/api";
import type { InitiatePaymentInput, PaymentSession } from "./types";

export async function initiateAppointmentPayment(input: InitiatePaymentInput): Promise<PaymentSession> {
  const response = await apiRequest<PaymentSession | { data: PaymentSession }>("/payments/sslcommerz/initiate", {
    method: "POST",
    body: JSON.stringify(input)
  });

  const result = "data" in response ? response.data : response;
  
  // Backend returns gatewayPageURL, frontend expects redirectUrl
  return {
    ...result,
    redirectUrl: (result as any).gatewayPageURL || result.redirectUrl || ""
  };
}
