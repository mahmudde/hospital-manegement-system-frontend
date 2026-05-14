"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Upload, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createReport } from "@/features/reports/api";
import { useAuthStore } from "@/features/auth/store";
import type { ReportCategory } from "@/features/reports/types";

const REPORT_CATEGORIES: { value: ReportCategory; label: string }[] = [
  { value: "BLOOD_TEST", label: "Blood Test" },
  { value: "XRAY", label: "X-Ray" },
  { value: "MRI", label: "MRI" },
  { value: "CT_SCAN", label: "CT Scan" },
  { value: "ULTRASOUND", label: "Ultrasound" },
  { value: "ECG", label: "ECG" },
  { value: "PRESCRIPTION", label: "Prescription" },
  { value: "DIAGNOSIS", label: "Diagnosis" },
  { value: "DISCHARGE_SUMMARY", label: "Discharge Summary" },
  { value: "OTHER", label: "Other" },
];

export default function ReportUploadPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { session, hasHydrated } = useAuthStore();
  const doctorId = searchParams.get("doctorId");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reportCategory, setReportCategory] = useState<ReportCategory>("BLOOD_TEST");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect doctors away from upload page
  useEffect(() => {
    if (hasHydrated && session?.user?.role === "DOCTOR") {
      router.push("/dashboard/reports");
    }
  }, [hasHydrated, session, router]);

  if (!hasHydrated || (session?.user?.role === "DOCTOR")) {
    return (
      <div className="p-6">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="mt-4 text-center text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !file) {
      toast.error("Please provide a title and select a file.");
      return;
    }

    if (!session?.user) {
      toast.error("Session not found. Please login.");
      return;
    }

    // For patients, require patientProfileId
    // For doctors, they can upload for patients if they have the patientProfileId
    const patientProfileId = session.user.patientProfileId;
    if (!patientProfileId) {
      toast.error("Patient profile not found. Please complete your profile.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createReport({
        title,
        description: description || undefined,
        file,
        patientProfileId,
        uploadedByUserId: session.user.id,
        reportCategory,
      });
      toast.success("Report uploaded successfully.");
      if (doctorId) {
        router.push(`/doctors/${doctorId}#book#book`);
      } else {
        router.push("/dashboard/appointments");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to upload report.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Upload Medical Report</h1>
          <p className="text-muted-foreground">
            Upload your medical reports, lab results, or diagnostic documents.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Upload Report</CardTitle>
            <CardDescription>
              Fill in the report details and upload your file.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">
                  Report Title *
                </label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Blood Test Results, X-Ray Report"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="reportCategory" className="text-sm font-medium">
                  Report Category *
                </label>
                <select
                  id="reportCategory"
                  value={reportCategory}
                  onChange={(e) => setReportCategory(e.target.value as ReportCategory)}
                  className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  required
                >
                  {REPORT_CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">
                  Description (Optional)
                </label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of the report..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="file" className="text-sm font-medium">
                  Upload File *
                </label>
                <div className="flex items-center gap-4">
                  <Input
                    id="file"
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    required
                    className="flex-1"
                  />
                  {file && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileText className="h-4 w-4" />
                      <span className="max-w-[200px] truncate">{file.name}</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Accepted formats: PDF, JPG, PNG, DOC, DOCX
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Upload className="h-4 w-4 mr-2" />
                  )}
                  Upload Report
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
