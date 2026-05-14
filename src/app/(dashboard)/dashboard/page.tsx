"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { usePatientDashboardStats } from "@/features/dashboard/hooks";
import { getMyPrescriptions, type Prescription } from "@/features/prescriptions/api";
import { Button } from "@/components/ui/button";
import { getAbsoluteFileUrl } from "@/lib/api";

export default function PatientDashboardPage() {
  const router = useRouter();
  const { data: stats, isLoading, isError, error } = usePatientDashboardStats();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [isLoadingPrescriptions, setIsLoadingPrescriptions] = useState(true);

  useEffect(() => {
    async function loadPrescriptions() {
      try {
        const result = await getMyPrescriptions();
        console.log("Patient dashboard prescriptions result:", result);
        setPrescriptions(Array.isArray(result) ? result.slice(0, 3) : []);
      } catch (err) {
        console.error("Patient dashboard prescriptions error:", err);
        setPrescriptions([]);
      } finally {
        setIsLoadingPrescriptions(false);
      }
    }

    loadPrescriptions();
  }, []);

  return (
    <div className="space-y-6">
      <DashboardOverview
        title="Patient overview"
        description="Track appointments, payments, reports, prescriptions, support, notifications, reviews, and AI tools."
        stats={stats}
        isLoading={isLoading}
        isError={isError}
        error={error instanceof Error ? error.message : undefined}
      />

      <div className="rounded-2xl border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">Recent Prescriptions</h2>
            <p className="text-sm text-muted-foreground">
              Your latest prescriptions with PDF download
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/dashboard/prescriptions")}
          >
            View All
          </Button>
        </div>

        {isLoadingPrescriptions ? (
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-lg bg-muted" />
            ))}
          </div>
        ) : prescriptions.length === 0 ? (
          <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            No prescriptions found. Prescriptions will appear here after your consultations.
          </div>
        ) : (
          <div className="space-y-3">
            {prescriptions.map((prescription) => (
              <div key={prescription.id} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium">
                        Prescription #{prescription.id.slice(0, 8)}
                      </p>
                      {prescription.pdfUrl ? (
                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                          PDF Available
                        </span>
                      ) : (
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                          No PDF
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Doctor: {prescription.doctor?.name || "Unknown"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Issued: {new Date(prescription.issuedAt).toLocaleString()}
                    </p>
                    {prescription.diagnosis && (
                      <p className="text-sm mt-2">
                        <span className="font-medium">Diagnosis:</span>{" "}
                        {prescription.diagnosis}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        router.push(`/dashboard/prescriptions/${prescription.id}`)
                      }
                    >
                      View Details
                    </Button>
                    {prescription.pdfUrl && (
                      <Button
                        size="sm"
                        onClick={() => {
                          const absoluteUrl = getAbsoluteFileUrl(prescription.pdfUrl);
                          if (absoluteUrl) window.open(absoluteUrl, "_blank");
                        }}
                      >
                        Download PDF
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
