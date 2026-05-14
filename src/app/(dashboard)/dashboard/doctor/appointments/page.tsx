"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getDoctorAppointments, updateAppointmentStatus } from "@/features/appointments/api";
import type { Appointment } from "@/features/appointments/types";

const ALLOWED_STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW", "RESCHEDULED"] as const;

export default function DoctorAppointmentsPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAppointments() {
      try {
        setIsLoading(true);
        setError(null);

        const result = await getDoctorAppointments();
        console.log("doctor appointments result", result);

        if (!cancelled) {
          setAppointments(Array.isArray(result) ? result : []);
        }
      } catch (err) {
        console.error("doctor appointments load error", err);

        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load doctor appointments"
          );
          setAppointments([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadAppointments();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleStatusChange = async (appointmentId: string, newStatus: string) => {
    try {
      setUpdatingStatusId(appointmentId);
      const updatedAppointment = await updateAppointmentStatus(appointmentId, newStatus);
      setAppointments((prev) =>
        prev.map((apt) => (apt.id === appointmentId ? updatedAppointment : apt))
      );
    } catch (err) {
      console.error("Failed to update appointment status:", err);
      setError(err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const stats = useMemo(() => {
    const today = new Date().toDateString();

    return {
      today: appointments.filter(
        (a) => a.scheduledAt && new Date(a.scheduledAt).toDateString() === today
      ).length,
      pending: appointments.filter((a) => a.status === "PENDING").length,
      online: appointments.filter((a) => a.consultationType === "ONLINE").length,
      withPrescription: appointments.filter((a) => !!(a as any).prescription).length,
    };
  }, [appointments]);

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="mt-4 text-center text-muted-foreground">
          Loading doctor appointments...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="p-6">
        <div className="rounded-xl border p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">No Appointments Found</h2>
          <p className="text-muted-foreground">
            No appointments are currently assigned to this doctor.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Doctor Appointments</h1>
        <p className="text-muted-foreground">
          Review assigned consultations, video-call readiness, and prescription workflow.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">Today</p>
          <p className="mt-2 text-3xl font-bold">{stats.today}</p>
        </div>
        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="mt-2 text-3xl font-bold">{stats.pending}</p>
        </div>
        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">Online</p>
          <p className="mt-2 text-3xl font-bold">{stats.online}</p>
        </div>
        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">Prescription Issued</p>
          <p className="mt-2 text-3xl font-bold">{stats.withPrescription}</p>
        </div>
      </div>

      <div className="grid gap-4">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="rounded-xl border p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  Appointment #{(appointment as any).appointmentNumber ?? appointment.id}
                </h3>

                <p className="text-sm text-muted-foreground">
                  Patient: {(appointment as any)?.patient?.name || "Unknown"}
                </p>

                <p className="text-sm text-muted-foreground">
                  Type: {appointment.consultationType}
                </p>

                <div className="flex items-center gap-2">
                  <p className="text-sm text-muted-foreground">Status:</p>
                  <select
                    value={appointment.status}
                    onChange={(e) => handleStatusChange(appointment.id, e.target.value)}
                    disabled={updatingStatusId === appointment.id}
                    className="rounded border px-2 py-1 text-sm disabled:opacity-50"
                  >
                    {ALLOWED_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  {updatingStatusId === appointment.id && (
                    <span className="text-xs text-muted-foreground">Updating...</span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground">
                  Payment: {appointment.paymentStatus}
                </p>

                {appointment.scheduledAt ? (
                  <p className="text-sm text-muted-foreground">
                    Scheduled: {new Date(appointment.scheduledAt).toLocaleString()}
                  </p>
                ) : null}

                {(appointment as any)?.reasonForVisit ? (
                  <p className="text-sm">
                    <span className="font-medium">Reason:</span>{" "}
                    {(appointment as any).reasonForVisit}
                  </p>
                ) : null}

                {(appointment as any)?.symptomsSummary ? (
                  <p className="text-sm">
                    <span className="font-medium">Symptoms:</span>{" "}
                    {(appointment as any).symptomsSummary}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() =>
                    router.push(`/dashboard/appointments/${appointment.id}/video`)
                  }
                  disabled={appointment.status !== "CONFIRMED"}
                >
                  Open Video Consult
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}