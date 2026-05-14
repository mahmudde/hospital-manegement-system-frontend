import { PageHero } from "@/components/shared/page-hero";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <PageHero eyebrow="Account Recovery" title="Reset your password" description="Enter your account email and follow the secure recovery instructions from the authentication service." />
      <ForgotPasswordForm />
    </section>
  );
}
