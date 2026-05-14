import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, CircleX, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { PaymentStatus } from "../types";

const content = {
  success: {
    icon: CheckCircle2,
    title: "Payment successful",
    description: "Your appointment payment was completed. You can view confirmation and next steps from your dashboard.",
    tone: "text-primary bg-primary/10"
  },
  failed: {
    icon: CircleX,
    title: "Payment failed",
    description: "The payment could not be completed. You can retry payment from your appointment details.",
    tone: "text-destructive bg-destructive/10"
  },
  cancelled: {
    icon: RotateCcw,
    title: "Payment cancelled",
    description: "The payment session was cancelled. Your appointment may still require payment confirmation.",
    tone: "text-amber-600 bg-amber-100 dark:bg-amber-950/40"
  }
} satisfies Record<PaymentStatus, { icon: typeof CheckCircle2; title: string; description: string; tone: string }>;

export function PaymentStatusCard({ status }: { status: PaymentStatus }) {
  const searchParams = useSearchParams();
  const item = content[status];
  const Icon = item.icon;

  // SSLCommerz passes back value_a, value_b, value_c, value_d as query parameters
  // value_d contains the doctorId - we ignore it to prevent navigation to /doctors/undefined
  const valueD = searchParams.get("value_d");
  
  // Log for debugging - remove if not needed
  if (valueD) {
    console.log("Doctor ID from SSLCommerz callback:", valueD);
  }

  return (
    <section className="grid min-h-[calc(100vh-12rem)] place-items-center px-4 py-16">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <div className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${item.tone}`}><Icon className="h-8 w-8" /></div>
          <CardTitle className="pt-4 text-2xl">{item.title}</CardTitle>
          <CardDescription>{item.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild><Link href="/dashboard/appointments">View Appointments</Link></Button>
          <Button variant="outline" asChild><Link href="/explore">Book Another Doctor</Link></Button>
        </CardContent>
      </Card>
    </section>
  );
}
