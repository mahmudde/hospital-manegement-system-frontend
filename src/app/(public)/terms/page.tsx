import { PageHero } from "@/components/shared/page-hero";

export default function TermsPage() {
  return (
    <div>
      <PageHero eyebrow="Terms" title="Terms and conditions" description="These terms describe responsible use of appointment booking, telemedicine, payment, report sharing, prescriptions, support, reviews, and AI-assisted workflows." />
      <section className="mx-auto max-w-4xl space-y-6 px-4 pb-20 text-muted-foreground sm:px-6 lg:px-8">
        <p>Patients are responsible for providing accurate symptoms, history, documents, and contact information before consultations.</p>
        <p>Online consultation access may depend on appointment status, successful payment, video session availability, and network connectivity.</p>
        <p>AI-assisted triage, suggestions, and explanations are informational tools and must not be used as emergency medical care or a replacement for licensed clinicians.</p>
      </section>
    </div>
  );
}
