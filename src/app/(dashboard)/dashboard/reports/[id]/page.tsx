"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Download, Loader2, Calendar, User } from "lucide-react";
import { getReportById, type Report } from "@/features/reports/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAbsoluteFileUrl } from "@/lib/api";

export default function ReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [report, setReport] = useState<Report | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const { id } = await params;
        const result = await getReportById(id);
        setReport(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load report");
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [params]);

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="mt-4 text-center text-muted-foreground">Loading report...</p>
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

  if (!report) {
    return (
      <div className="p-6">
        <div className="rounded-lg border p-8 text-center text-muted-foreground">
          Report not found
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Report Details</h1>
          <p className="text-muted-foreground">
            View and download your medical report
          </p>
        </div>
        <div className="flex gap-2">
          {report.fileUrl && (
            <Button
              onClick={() => {
                const absoluteUrl = getAbsoluteFileUrl(report.fileUrl);
                if (absoluteUrl) window.open(absoluteUrl, "_blank");
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Download File
            </Button>
          )}
          <Button variant="outline" onClick={() => router.back()}>
            Go Back
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {report.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {report.description && (
            <div>
              <h3 className="font-medium mb-2">Description</h3>
              <p className="text-muted-foreground">{report.description}</p>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-medium text-sm text-muted-foreground">
                Upload Information
              </h3>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    Uploaded: {new Date(report.uploadedAt).toLocaleString()}
                  </span>
                </div>
                {report.fileType && (
                  <div className="flex items-center gap-2 text-sm">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span>File Type: {report.fileType}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-sm text-muted-foreground">
                Related Information
              </h3>
              <div className="space-y-1">
                {report.doctor && (
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>Doctor: {report.doctor.name}</span>
                  </div>
                )}
                {report.patient && (
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>Patient: {report.patient.name}</span>
                  </div>
                )}
                {report.appointment && (
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      Appointment:{" "}
                      {new Date(report.appointment.scheduledAt).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
