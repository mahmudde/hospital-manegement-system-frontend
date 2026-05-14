"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  createPrescription,
  generatePrescriptionPdf,
  type CreatePrescriptionPayload,
  type Prescription,
} from "@/features/prescriptions/api";

type Props = {
  appointmentId: string;
  patientProfileId: string;
  doctorId: string;
  existingPrescription?: Prescription | null;
  onCreated?: (prescription: Prescription) => void;
};

type FormValues = {
  diagnosis: string;
  advice: string;
  followUpInstructions: string;
  followUpDate: string;
  items: Array<{
    medicineName: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions?: string;
  }>;
  labTests: Array<{
    testName: string;
    notes?: string;
  }>;
};

export function PrescriptionForm({
  appointmentId,
  patientProfileId,
  doctorId,
  existingPrescription,
  onCreated,
}: Props) {
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedPrescription, setSavedPrescription] = useState<Prescription | null>(
    existingPrescription ?? null
  );

  const form = useForm<FormValues>({
    defaultValues: {
      diagnosis: existingPrescription?.diagnosis ?? "",
      advice: existingPrescription?.advice ?? "",
      followUpInstructions: existingPrescription?.followUpInstructions ?? "",
      followUpDate: existingPrescription?.followUpDate
        ? existingPrescription.followUpDate.slice(0, 16)
        : "",
      items:
        existingPrescription?.items?.map((item) => ({
          medicineName: item.medicineName,
          dosage: item.dosage,
          frequency: item.frequency,
          duration: item.duration,
          instructions: item.instructions ?? "",
        })) ?? [
          {
            medicineName: "",
            dosage: "",
            frequency: "",
            duration: "",
            instructions: "",
          },
        ],
      labTests:
        existingPrescription?.labTests?.map((test) => ({
          testName: test.testName,
          notes: test.notes ?? "",
        })) ?? [],
    },
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = form;

  const itemsFieldArray = useFieldArray({
    control,
    name: "items",
  });

  const labTestsFieldArray = useFieldArray({
    control,
    name: "labTests",
  });

  const onSubmit = async (values: FormValues) => {
    try {
      setError(null);
      setIsSaving(true);

      const payload: CreatePrescriptionPayload = {
        appointmentId,
        patientProfileId,
        doctorId,
        diagnosis: values.diagnosis || undefined,
        advice: values.advice || undefined,
        followUpInstructions: values.followUpInstructions || undefined,
        followUpDate: values.followUpDate
          ? new Date(values.followUpDate).toISOString()
          : undefined,
        items: values.items.filter((item) => item.medicineName.trim()),
        labTests: values.labTests.filter((test) => test.testName.trim()),
      };

      const prescription = await createPrescription(payload);
      setSavedPrescription(prescription);
      onCreated?.(prescription);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save prescription");
    } finally {
      setIsSaving(false);
    }
  };

  const handleGeneratePdf = async () => {
    if (!savedPrescription?.id) return;

    try {
      setError(null);
      setIsGeneratingPdf(true);
      const result = await generatePrescriptionPdf(savedPrescription.id);
      setSavedPrescription(result.prescription);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate prescription PDF"
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border p-6">
      <div>
        <h2 className="text-xl font-semibold">Prescription</h2>
        <p className="text-sm text-muted-foreground">
          Write medicines, advice, follow-up instructions, and lab tests.
        </p>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Diagnosis</label>
            <textarea
              {...register("diagnosis")}
              rows={4}
              className="w-full rounded-lg border px-3 py-2"
              placeholder="Enter diagnosis"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Advice</label>
            <textarea
              {...register("advice")}
              rows={4}
              className="w-full rounded-lg border px-3 py-2"
              placeholder="Enter advice"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Follow-up Instructions
            </label>
            <textarea
              {...register("followUpInstructions")}
              rows={3}
              className="w-full rounded-lg border px-3 py-2"
              placeholder="Enter follow-up instructions"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Follow-up Date</label>
            <input
              type="datetime-local"
              {...register("followUpDate")}
              className="w-full rounded-lg border px-3 py-2"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Medicines</h3>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                itemsFieldArray.append({
                  medicineName: "",
                  dosage: "",
                  frequency: "",
                  duration: "",
                  instructions: "",
                })
              }
            >
              Add Medicine
            </Button>
          </div>

          {itemsFieldArray.fields.map((field, index) => (
            <div key={field.id} className="grid gap-3 rounded-xl border p-4">
              <input
                {...register(`items.${index}.medicineName`)}
                placeholder="Medicine name"
                className="rounded-lg border px-3 py-2"
              />
              <input
                {...register(`items.${index}.dosage`)}
                placeholder="Dosage"
                className="rounded-lg border px-3 py-2"
              />
              <input
                {...register(`items.${index}.frequency`)}
                placeholder="Frequency"
                className="rounded-lg border px-3 py-2"
              />
              <input
                {...register(`items.${index}.duration`)}
                placeholder="Duration"
                className="rounded-lg border px-3 py-2"
              />
              <input
                {...register(`items.${index}.instructions`)}
                placeholder="Instructions"
                className="rounded-lg border px-3 py-2"
              />
              <Button
                type="button"
                variant="destructive"
                onClick={() => itemsFieldArray.remove(index)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Lab Tests</h3>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                labTestsFieldArray.append({
                  testName: "",
                  notes: "",
                })
              }
            >
              Add Lab Test
            </Button>
          </div>

          {labTestsFieldArray.fields.map((field, index) => (
            <div key={field.id} className="grid gap-3 rounded-xl border p-4">
              <input
                {...register(`labTests.${index}.testName`)}
                placeholder="Test name"
                className="rounded-lg border px-3 py-2"
              />
              <input
                {...register(`labTests.${index}.notes`)}
                placeholder="Notes"
                className="rounded-lg border px-3 py-2"
              />
              <Button
                type="button"
                variant="destructive"
                onClick={() => labTestsFieldArray.remove(index)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={isSaving || !!savedPrescription}>
            {isSaving ? "Saving..." : savedPrescription ? "Already Saved" : "Save Prescription"}
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={!savedPrescription?.id || isGeneratingPdf}
            onClick={handleGeneratePdf}
          >
            {isGeneratingPdf ? "Generating PDF..." : "Generate PDF"}
          </Button>

          {savedPrescription?.pdfUrl ? (
            <a
              href={savedPrescription.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium"
            >
              View PDF
            </a>
          ) : null}
        </div>
      </form>
    </div>
  );
}
