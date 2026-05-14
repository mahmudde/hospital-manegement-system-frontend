import Link from "next/link";
import { CalendarClock, Download, FileText, Pill, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const prescriptions = [
  { title: "Post-consultation prescription", doctor: "Assigned doctor", status: "Awaiting issue", followUp: "After completed consultation" },
  { title: "Medication plan", doctor: "Care team", status: "Ready for backend data", followUp: "Shown after prescription API integration" }
];

export function PrescriptionsWorkspace() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Prescriptions</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">Access doctor-issued prescriptions, dosage instructions, follow-up dates, and printable medication plans.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[{ label: "Active", value: "0", helper: "Current prescriptions from doctors.", icon: Pill }, { label: "Follow-ups", value: "0", helper: "Upcoming review instructions.", icon: CalendarClock }, { label: "Printable", value: "PDF", helper: "Prescription download flow ready.", icon: Printer }, { label: "History", value: "0", helper: "Previous prescriptions archive.", icon: FileText }].map((stat) => (
          <Card key={stat.label}><CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0"><div><CardDescription>{stat.label}</CardDescription><CardTitle className="mt-2 text-3xl">{stat.value}</CardTitle></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><stat.icon className="h-5 w-5" /></div></CardHeader><CardContent className="text-sm text-muted-foreground">{stat.helper}</CardContent></Card>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle>Prescription archive</CardTitle><CardDescription>Doctor-issued prescriptions will appear here after consultations.</CardDescription></CardHeader>
        <CardContent className="space-y-3">
          {prescriptions.map((item) => (
            <div key={item.title} className="flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between">
              <div><h3 className="font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground">{item.doctor} · {item.followUp}</p></div>
              <div className="flex flex-wrap gap-2"><span className="rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary">{item.status}</span><Button size="sm" variant="outline"><Download className="h-4 w-4" /> Download</Button></div>
            </div>
          ))}
        </CardContent>
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card><CardHeader><CardTitle>Appointments</CardTitle><CardDescription>Open consultations linked with prescriptions.</CardDescription></CardHeader><CardContent><Button variant="outline" asChild><Link href="/dashboard/appointments">Open</Link></Button></CardContent></Card>
        <Card><CardHeader><CardTitle>Reports</CardTitle><CardDescription>Review related medical reports.</CardDescription></CardHeader><CardContent><Button variant="outline" asChild><Link href="/dashboard/reports">Open</Link></Button></CardContent></Card>
        <Card><CardHeader><CardTitle>Support</CardTitle><CardDescription>Ask for prescription correction support.</CardDescription></CardHeader><CardContent><Button variant="outline" asChild><Link href="/dashboard/support">Open</Link></Button></CardContent></Card>
      </div>
    </div>
  );
}
