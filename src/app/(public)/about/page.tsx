import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHero } from "@/components/shared/page-hero";

const values = ["Trustworthy clinical access", "Secure medical records", "Useful AI assistance", "Clear operational dashboards"];

export default function AboutPage() {
  return (
    <div>
      <PageHero eyebrow="About" title="Built for connected modern healthcare" description="MediConnect Care combines appointment booking, telemedicine, payments, prescriptions, reports, support, reviews, and AI workflows into a calm digital healthcare experience." />
      <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-20 sm:px-6 md:grid-cols-2 lg:px-8">
        {values.map((value) => (
          <Card key={value}>
            <CardHeader>
              <CardTitle>{value}</CardTitle>
              <CardDescription>Every screen is designed to help patients, doctors, managers, and admins complete real healthcare tasks with confidence.</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  );
}
