import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <section className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="hidden bg-primary/10 p-10 lg:flex lg:flex-col lg:justify-center">
        <div className="mx-auto max-w-lg space-y-6">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="text-4xl font-black tracking-tight">Secure access for patients, doctors, admins, and care managers.</h1>
          <p className="text-lg leading-8 text-muted-foreground">Sign in to manage appointments, video sessions, reports, prescriptions, payments, notifications, reviews, support tickets, and AI workflows.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <LoginForm />
      </div>
    </section>
  );
}
