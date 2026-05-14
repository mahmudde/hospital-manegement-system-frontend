"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, FolderOpen, Loader2, Share2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createReport } from "../api";

export function ReportsWorkspace() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Lab report");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title || !category) {
      toast.error("Add a report title and category.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createReport({ title, category, notes: notes || undefined });
      toast.success("Report metadata saved. File upload can be attached when backend storage is ready.");
      setTitle("");
      setNotes("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save report.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Medical reports</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">Upload, organize, and share medical reports with doctors before or after consultations.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[{ label: "Uploaded", value: "0", helper: "Reports stored in your medical timeline.", icon: UploadCloud }, { label: "Shared", value: "0", helper: "Reports shared with doctors.", icon: Share2 }, { label: "Categories", value: "4", helper: "Lab, imaging, prescription, and discharge files.", icon: FolderOpen }, { label: "Reviewed", value: "0", helper: "Reports reviewed during consultations.", icon: FileText }].map((stat) => (
          <Card key={stat.label}><CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0"><div><CardDescription>{stat.label}</CardDescription><CardTitle className="mt-2 text-3xl">{stat.value}</CardTitle></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><stat.icon className="h-5 w-5" /></div></CardHeader><CardContent className="text-sm text-muted-foreground">{stat.helper}</CardContent></Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader><CardTitle>Upload report details</CardTitle><CardDescription>Store report metadata now and attach file storage when backend upload endpoints are available.</CardDescription></CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); void handleSubmit(); }}>
              <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Complete blood count - May 2026" />
              <Input value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Report category" />
              <Textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Add notes, abnormal values, or doctor instructions." />
              <Button type="submit" disabled={isSubmitting}>{isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />} Save Report</Button>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Next actions</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            <Button variant="outline" asChild><Link href="/explore">Share with a doctor</Link></Button>
            <Button variant="outline" asChild><Link href="/dashboard/ai-tools">Summarize with AI</Link></Button>
            <Button variant="outline" asChild><Link href="/dashboard/support">Get upload support</Link></Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
