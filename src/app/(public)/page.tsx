import Link from "next/link";
import { ArrowRight, Bot, CalendarCheck, FileText, ShieldCheck, Star, Stethoscope, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  { icon: CalendarCheck, title: "Smart appointments", text: "Find verified doctors, compare fees, choose schedules, and book online or in-person visits." },
  { icon: Video, title: "Telemedicine", text: "Join secure video consultations after payment with clear waiting and session states." },
  { icon: FileText, title: "Reports & prescriptions", text: "Upload medical reports, share with doctors, and access prescription PDFs from your dashboard." },
  { icon: Bot, title: "AI assistance", text: "Use symptom triage, doctor suggestions, prescription explanations, and admin drafting tools." }
];

const stats = [
  ["24/7", "Digital access"],
  ["4", "AI workflows"],
  ["100%", "Role-aware dashboards"],
  ["SSL", "Payment ready"]
];

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.16),transparent_35%),radial-gradient(circle_at_bottom_right,hsl(var(--secondary)/0.14),transparent_30%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border bg-card px-4 py-2 text-sm font-medium text-muted-foreground">
              AI-powered appointments, telemedicine, and patient engagement
            </div>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">
                Premium digital healthcare for hospitals, clinics, doctors, and patients.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                MediConnect Care helps patients discover doctors, book appointments, pay securely, join video consultations, manage reports, understand prescriptions, and stay connected through one polished platform.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/explore">Explore Doctors <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/register">Create Patient Account</Link>
              </Button>
            </div>
          </div>
          <Card className="p-3">
            <CardContent className="space-y-4 p-5">
              <div className="rounded-2xl bg-primary/10 p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground"><Stethoscope /></div>
                  <div>
                    <h2 className="font-bold">Today’s care board</h2>
                    <p className="text-sm text-muted-foreground">Live-ready clinical workflow</p>
                  </div>
                </div>
                <div className="grid gap-3">
                  {[
                    "Online appointment confirmed with cardiologist",
                    "Payment completed and video room ready",
                    "Medical report shared before consultation",
                    "Prescription PDF generated after session"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-xl bg-card p-3 text-sm"><ShieldCheck className="h-4 w-4 text-primary" /> {item}</div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-bold tracking-tight">Everything patients and care teams need</h2>
            <p className="text-muted-foreground">Built around real hospital workflows: discovery, booking, payment, consultation, records, engagement, and administration.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.title} className="transition-transform hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-2 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><service.icon className="h-5 w-5" /></div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.text}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border p-6 text-center">
              <div className="text-4xl font-black text-primary">{value}</div>
              <div className="mt-2 text-sm text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {["Patients get calm guided care", "Doctors see clinical context early", "Admins track operations clearly"].map((title) => (
            <Card key={title}>
              <CardHeader>
                <div className="flex text-amber-500"><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /></div>
                <CardTitle>{title}</CardTitle>
                <CardDescription>Designed with polished loading, empty, success, and failure states so every workflow feels production-ready.</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-primary p-8 text-center text-primary-foreground shadow-soft md:p-12">
          <h2 className="text-3xl font-black tracking-tight">Ready to experience connected healthcare?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-primary-foreground/85">Start by exploring verified doctors or create your account to manage appointments, payments, reports, prescriptions, AI tools, and support tickets.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="accent" asChild><Link href="/explore">Find a Doctor</Link></Button>
            <Button variant="outline" className="border-primary-foreground/40 bg-transparent hover:bg-primary-foreground/10" asChild><Link href="/login">Sign In</Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
