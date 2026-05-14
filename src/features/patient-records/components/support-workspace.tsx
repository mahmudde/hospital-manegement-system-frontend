"use client";

import { useState } from "react";
import Link from "next/link";
import { Headphones, LifeBuoy, Loader2, MessageCircle, Send, TimerReset } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createSupportTicket } from "../api";

export function SupportWorkspace() {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("Appointment");
  const [priority, setPriority] = useState("NORMAL");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!subject || !message) {
      toast.error("Add a subject and support message.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createSupportTicket({ subject, category, priority, message });
      toast.success("Support ticket created.");
      setSubject("");
      setMessage("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create support ticket.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div><h2 className="text-3xl font-black tracking-tight">Support</h2><p className="mt-2 max-w-3xl text-muted-foreground">Create and track support tickets for appointments, payments, reports, prescriptions, video calls, and account access.</p></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[{ label: "Open tickets", value: "0", helper: "Tickets waiting for resolution.", icon: LifeBuoy }, { label: "In progress", value: "0", helper: "Tickets assigned to support.", icon: TimerReset }, { label: "Resolved", value: "0", helper: "Completed support conversations.", icon: Headphones }, { label: "Messages", value: "0", helper: "Support thread updates.", icon: MessageCircle }].map((stat) => (
          <Card key={stat.label}><CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0"><div><CardDescription>{stat.label}</CardDescription><CardTitle className="mt-2 text-3xl">{stat.value}</CardTitle></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><stat.icon className="h-5 w-5" /></div></CardHeader><CardContent className="text-sm text-muted-foreground">{stat.helper}</CardContent></Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader><CardTitle>Create support ticket</CardTitle><CardDescription>Send a clear issue summary to the care operations team.</CardDescription></CardHeader>
          <CardContent><form className="space-y-4" onSubmit={(event) => { event.preventDefault(); void handleSubmit(); }}><Input value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Payment failed after appointment booking" /><Input value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Category" /><Input value={priority} onChange={(event) => setPriority(event.target.value)} placeholder="Priority" /><Textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Describe the issue, appointment ID, payment reference, or affected feature." /><Button type="submit" disabled={isSubmitting}>{isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Create Ticket</Button></form></CardContent>
        </Card>
        <Card><CardHeader><CardTitle>Common help areas</CardTitle></CardHeader><CardContent className="grid gap-3"><Button variant="outline" asChild><Link href="/dashboard/payments">Payment help</Link></Button><Button variant="outline" asChild><Link href="/dashboard/appointments">Appointment help</Link></Button><Button variant="outline" asChild><Link href="/dashboard/consultations">Video call help</Link></Button></CardContent></Card>
      </div>
    </div>
  );
}
