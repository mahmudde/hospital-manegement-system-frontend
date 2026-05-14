import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <section className="grid min-h-[calc(100vh-4rem)] place-items-center px-4 py-12 sm:px-6 lg:px-8">
      <RegisterForm />
    </section>
  );
}
