import { PageHero } from "@/components/shared/page-hero";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const faqs = [
  ["How do I book an appointment?", "Search doctors, open a profile, choose a schedule, select online or in-person care, and confirm the appointment."],
  ["When can I join a video consultation?", "You can join once the appointment is online, payment is completed, and the video session is available."],
  ["Can doctors view my reports?", "You control report sharing from the patient dashboard and can share relevant files before consultation."],
  ["What do the AI tools do?", "They help with doctor suggestions, symptom triage, prescription explanation, and admin drafting workflows."]
];

export default function HelpPage() {
  return (
    <div>
      <PageHero eyebrow="Help" title="Answers for patients and care teams" description="Find practical guidance for appointments, payments, video consultations, reports, prescriptions, AI tools, and support tickets." />
      <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-20 sm:px-6 lg:px-8">
        {faqs.map(([title, text]) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{text}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  );
}
