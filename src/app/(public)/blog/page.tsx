import { PageHero } from "@/components/shared/page-hero";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const articles = [
  ["Preparing for your first telemedicine visit", "A practical checklist for internet connection, reports, symptoms, medication history, and follow-up questions."],
  ["How secure report sharing improves care", "Why doctors make better decisions when patients provide structured records before consultations."],
  ["Understanding prescription instructions", "How clear medicine schedules, lab tests, warnings, and follow-up plans improve recovery."],
  ["When symptom triage can help", "AI triage can organize symptoms and urgency signals, but emergency symptoms still need immediate care."]
];

export default function BlogPage() {
  return (
    <div>
      <PageHero eyebrow="Health Articles" title="Helpful healthcare guidance" description="Readable, patient-friendly articles focused on digital care, appointments, telemedicine, reports, prescriptions, and safety." />
      <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-20 sm:px-6 md:grid-cols-2 lg:px-8">
        {articles.map(([title, text]) => (
          <Card key={title} className="transition-transform hover:-translate-y-1">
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
