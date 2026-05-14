"use client";

import Link from "next/link";
import { CalendarCheck, CreditCard, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { usePatientAppointments } from "../hooks";

export function AppointmentsList() {
  const { data, isLoading, isError, refetch } = usePatientAppointments();

  if (isLoading) {
    return <div className="grid gap-4">{Array.from({ length: 3 }).map((_, index) => <div key={index} className="h-32 animate-pulse rounded-2xl bg-muted" />)}</div>;
  }

  if (isError) {
    return <ErrorState title="Unable to load appointments" description="Appointments could not be loaded right now." onRetry={() => void refetch()} />;
  }

  if (!data?.length) {
    return <EmptyState title="No appointments yet" description="Explore verified doctors and create your first appointment for online or in-person consultation." action={<Button asChild><Link href="/explore">Explore Doctors</Link></Button>} />;
  }

  return (
    <div className="grid gap-4">
      {data.map((appointment) => (
        <Card key={appointment.id}>
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2"><CalendarCheck className="h-5 w-5 text-primary" /> Appointment #{appointment.id}</CardTitle>
              <CardDescription>{new Date(appointment.scheduledAt).toLocaleString()}</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{appointment.status}</span>
              <span className="rounded-full bg-secondary/10 px-3 py-1 text-secondary">{appointment.paymentStatus}</span>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Video className="h-4 w-4" /> {appointment.consultationType === "ONLINE" ? "Online video consultation" : "In-person clinic visit"}</p>
              <p className="flex items-center gap-2"><CreditCard className="h-4 w-4" /> Payable amount: ৳{appointment.payableAmount}</p>
            </div>
            {appointment.consultationType === "ONLINE" ? (
              appointment.status === "CONFIRMED" ? (
                <Button asChild>
                  <Link href={`/dashboard/appointments/${appointment.id}/video`}><Video className="h-4 w-4" /> Join Video</Link>
                </Button>
              ) : (
                <Button disabled variant="secondary">
                  <Video className="h-4 w-4" /> Join Video
                </Button>
              )
            ) : (
              <Button variant="outline">View Details</Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
