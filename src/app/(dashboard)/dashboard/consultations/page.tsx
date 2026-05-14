import Link from "next/link";
import { Video, ShieldCheck, Clock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const consultationReadiness = [
  { title: "Confirm appointment", description: "Join only after your online appointment is confirmed and paid.", icon: Clock },
  { title: "Prepare documents", description: "Keep reports, prescriptions, and symptoms summary ready before joining.", icon: FileText },
  { title: "Private environment", description: "Use a quiet room, stable network, and headphones for privacy.", icon: ShieldCheck }
];

export default function ConsultationsPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-secondary p-8 text-primary-foreground shadow-clinical">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-foreground/75">Telemedicine</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Join secure online consultations from your dashboard.</h1>
          <p className="mt-4 text-primary-foreground/80">Video rooms are linked to paid online appointments. Open your appointment list and join the room when the doctor is ready.</p>
          <Button className="mt-6" variant="secondary" asChild><Link href="/dashboard/appointments"><Video className="h-4 w-4" /> View Online Appointments</Link></Button>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {consultationReadiness.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><item.icon className="h-5 w-5 text-primary" /> {item.title}</CardTitle>
            </CardHeader>
            <CardContent><CardDescription>{item.description}</CardDescription></CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
