import { PageHero } from "@/components/shared/page-hero";

export default function PrivacyPage() {
  return (
    <div>
      <PageHero eyebrow="Privacy" title="Patient data privacy commitment" description="MediConnect Care is designed around secure authentication, role-based access, controlled report sharing, and careful handling of healthcare records." />
      <section className="mx-auto max-w-4xl space-y-6 px-4 pb-20 text-muted-foreground sm:px-6 lg:px-8">
        <p>We collect account, appointment, payment, report, prescription, review, support, notification, and AI usage information only to operate healthcare workflows and improve care coordination.</p>
        <p>Medical reports and prescriptions should only be visible to authorized users based on patient sharing decisions, consultation context, and role-based permissions.</p>
        <p>AI features may store request history for patient review and administrative audit, but AI output should support clinical decisions rather than replace professional medical judgment.</p>
      </section>
    </div>
  );
}
