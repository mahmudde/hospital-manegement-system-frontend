"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Upload, Loader2, Download, Eye } from "lucide-react";
import { getMyReports, getDoctorSharedReports, getReportAccessUrl, type Report } from "@/features/reports/api";
import { Button } from "@/components/ui/button";
import { getAbsoluteFileUrl } from "@/lib/api";
import { useAuthStore } from "@/features/auth/store";

export default function ReportsPage() {
  const router = useRouter();
  const { session, hasHydrated } = useAuthStore();
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadReports() {
      if (!hasHydrated || !session?.user) {
        setError("Session not found");
        setIsLoading(false);
        return;
      }

      try {
        let result: Report[] = [];

        if (session.user.role === "DOCTOR") {
          result = await getDoctorSharedReports(session.user.id);
          console.log("Doctor shared reports result:", result);
        } else if (session.user.patientProfileId) {
          result = await getMyReports(session.user.patientProfileId);
          console.log("Patient reports result:", result);
        } else {
          setError("Patient profile not found");
          setIsLoading(false);
          return;
        }

        result.forEach((r) => console.log("Report fileUrl:", r.fileUrl));
        setReports(Array.isArray(result) ? result : []);
      } catch (err) {
        console.error("Reports load error:", err);
        setError(err instanceof Error ? err.message : "Failed to load reports");
        setReports([]);
      } finally {
        setIsLoading(false);
      }
    }

    loadReports();
  }, [hasHydrated, session]);

  const handleDownload = async (reportId: string, fileUrl?: string) => {
    try {
      setDownloadingId(reportId);

      let url: string | null = null;

      if (fileUrl) {
        url = getAbsoluteFileUrl(fileUrl);
      } else {
        url = await getReportAccessUrl(reportId);
      }

      if (url) {
        window.open(url, "_blank");
      } else {
        console.error("No download URL available for report:", reportId);
      }
    } catch (err) {
      console.error("Failed to download report:", err);
    } finally {
      setDownloadingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="mt-4 text-center text-muted-foreground">Loading reports...</p>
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

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">
            {session?.user?.role === "DOCTOR" ? "Shared Medical Reports" : "Medical Reports"}
          </h1>
          <p className="text-muted-foreground">
            {session?.user?.role === "DOCTOR"
              ? "View medical reports shared by patients."
              : "View and download your medical reports and lab results."}
          </p>
        </div>
        {session?.user?.role !== "DOCTOR" && (
          <Button onClick={() => router.push("/dashboard/reports/upload")}>
            <Upload className="h-4 w-4 mr-2" />
            Upload Report
          </Button>
        )}
      </div>

      {reports.length === 0 ? (
        <div className="rounded-xl border p-8 text-center">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Reports Found</h2>
          <p className="text-muted-foreground mb-4">
            {session?.user?.role === "DOCTOR"
              ? "No reports have been shared with you yet."
              : "You haven't uploaded any medical reports yet."}
          </p>
          {session?.user?.role !== "DOCTOR" && (
            <Button onClick={() => router.push("/dashboard/reports/upload")}>
              Upload Your First Report
            </Button>
          )}
        </div>
      ) : (
        <div className="rounded-xl border overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium">Report Title</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Patient Name</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Category</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Uploaded Date</th>
                <th className="px-6 py-3 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <div className="font-medium">{report.title}</div>
                    {report.description && (
                      <div className="text-sm text-muted-foreground mt-1 truncate max-w-xs">
                        {report.description}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {report.patient?.name || "Unknown"}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {report.fileType || "-"}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(report.uploadedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => router.push(`/dashboard/reports/${report.id}`)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleDownload(report.id, report.fileUrl)}
                        disabled={downloadingId === report.id}
                      >
                        {downloadingId === report.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Download className="h-4 w-4 mr-1" />
                        )}
                        Download
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
