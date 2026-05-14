"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMyAuthoredPrescriptions, type Prescription } from "@/features/prescriptions/api";
import { useAuthStore, getDashboardHome } from "@/features/auth/store";
import { Button } from "@/components/ui/button";

export default function DoctorPrescriptionsPage() {
  const router = useRouter();
  const { session, hasHydrated } = useAuthStore();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasHydrated) return;

    const role = session?.user?.role;

    if (!role) {
      setIsLoading(false);
      setError("Session not found");
      return;
    }

    if (role !== "DOCTOR") {
      router.replace(getDashboardHome(role));
      return;
    }
  }, [hasHydrated, session, router]);

  useEffect(() => {
    async function loadPrescriptions() {
      try {
        setError(null);

        const result = await getMyAuthoredPrescriptions();

        if (Array.isArray(result)) {
          setPrescriptions(result);
        } else {
          setPrescriptions([]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load prescriptions");
        setPrescriptions([]);
      } finally {
        setIsLoading(false);
      }
    }

    if (hasHydrated && session?.user?.role === "DOCTOR") {
      loadPrescriptions();
    }
  }, [hasHydrated, session]);

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="mt-4 text-center text-muted-foreground">Loading prescriptions...</p>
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

  if (!prescriptions.length) {
    return (
      <div className="p-6">
        <div className="rounded-lg border p-8 text-center">
          <h1 className="text-2xl font-semibold mb-2">No Prescriptions Found</h1>
          <p className="text-muted-foreground">You haven't issued any prescriptions yet.</p>
          <p className="text-sm text-muted-foreground mt-4">
            Prescriptions can be created during video consultations.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">My Prescriptions</h1>
        <p className="text-muted-foreground">View prescriptions you've issued to patients.</p>
      </div>

      <div className="grid gap-4">
        {prescriptions.map((prescription) => (
          <div key={prescription.id} className="rounded-xl border p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold">Prescription #{prescription.id.slice(0, 8)}</h3>
                  {prescription.pdfUrl ? (
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                      PDF Available
                    </span>
                  ) : (
                    <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
                      No PDF
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-muted-foreground mb-1">
                  Patient: {prescription.patientProfile?.user?.name || "Unknown"}
                </p>
                
                <p className="text-sm text-muted-foreground mb-1">
                  Issued: {new Date(prescription.issuedAt).toLocaleString()}
                </p>
                
                {prescription.appointment?.scheduledAt && (
                  <p className="text-sm text-muted-foreground mb-3">
                    Appointment: {new Date(prescription.appointment.scheduledAt).toLocaleString()}
                  </p>
                )}
                
                {prescription.diagnosis && (
                  <p className="text-sm mb-3">
                    <span className="font-medium">Diagnosis:</span> {prescription.diagnosis}
                  </p>
                )}
                
                <div className="flex flex-wrap gap-2 mt-4">
                  <Button
                    size="sm"
                    onClick={() => router.push(`/dashboard/prescriptions/${prescription.id}`)}
                  >
                    View Details
                  </Button>
                  
                  {prescription.pdfUrl && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(prescription.pdfUrl, "_blank")}
                    >
                      Download PDF
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
