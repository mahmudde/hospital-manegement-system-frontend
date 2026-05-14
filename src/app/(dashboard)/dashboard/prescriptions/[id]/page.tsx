"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getPrescriptionById, type Prescription } from "@/features/prescriptions/api";
import { Button } from "@/components/ui/button";
import { getAbsoluteFileUrl } from "@/lib/api";

export default function PrescriptionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [prescription, setPrescription] = useState<Prescription | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const { id } = await params;
        const result = await getPrescriptionById(id);
        setPrescription(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load prescription");
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [params]);

  if (isLoading) return <div className="p-6">Loading prescription...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!prescription) return <div className="p-6">Prescription not found</div>;

  return (
    <div className="space-y-6 p-6">
      <div className="rounded-2xl border p-6">
        <h1 className="text-2xl font-semibold">Prescription Details</h1>
        <p className="text-sm text-muted-foreground">
          Issued on {new Date(prescription.issuedAt).toLocaleString()}
        </p>
      </div>

      <div className="rounded-2xl border p-6">
        <h2 className="mb-2 text-lg font-semibold">Diagnosis</h2>
        <p>{prescription.diagnosis || "No diagnosis provided"}</p>
      </div>

      <div className="rounded-2xl border p-6">
        <h2 className="mb-2 text-lg font-semibold">Advice</h2>
        <p>{prescription.advice || "No advice provided"}</p>
      </div>

      <div className="rounded-2xl border p-6">
        <h2 className="mb-4 text-lg font-semibold">Medicines</h2>
        <div className="space-y-3">
          {prescription.items?.length ? (
            prescription.items.map((item) => (
              <div key={item.id} className="rounded-lg border p-4">
                <p className="font-medium">{item.medicineName}</p>
                <p className="text-sm text-muted-foreground">
                  {item.dosage} • {item.frequency} • {item.duration}
                </p>
                {item.instructions ? (
                  <p className="mt-2 text-sm">{item.instructions}</p>
                ) : null}
              </div>
            ))
          ) : (
            <p>No medicines added.</p>
          )}
        </div>
      </div>

      <div className="rounded-2xl border p-6">
        <h2 className="mb-4 text-lg font-semibold">Lab Tests</h2>
        <div className="space-y-3">
          {prescription.labTests?.length ? (
            prescription.labTests.map((test) => (
              <div key={test.id} className="rounded-lg border p-4">
                <p className="font-medium">{test.testName}</p>
                {test.notes ? <p className="text-sm text-muted-foreground">{test.notes}</p> : null}
              </div>
            ))
          ) : (
            <p>No lab tests added.</p>
          )}
        </div>
      </div>

      {prescription.followUpInstructions ? (
        <div className="rounded-2xl border p-6">
          <h2 className="mb-2 text-lg font-semibold">Follow-up Instructions</h2>
          <p>{prescription.followUpInstructions}</p>
          {prescription.followUpDate ? (
            <p className="mt-2 text-sm text-muted-foreground">
              Follow-up date: {new Date(prescription.followUpDate).toLocaleString()}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        {prescription.pdfUrl ? (
          <a
            href={getAbsoluteFileUrl(prescription.pdfUrl) || "#"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Download PDF
          </a>
        ) : null}
        <Button
          variant="outline"
          onClick={() => router.back()}
        >
          Go Back
        </Button>
      </div>
    </div>
  );
}
