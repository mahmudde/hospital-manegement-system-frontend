import { Suspense } from "react";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export default function ResetPasswordPage() {
  return (
    <section className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-16">
      <Suspense fallback={<div className="h-64 w-full animate-pulse rounded-2xl bg-muted" />}>
        <ResetPasswordForm />
      </Suspense>
    </section>
  );
}
