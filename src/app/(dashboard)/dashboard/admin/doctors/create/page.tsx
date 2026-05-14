"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Stethoscope } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/features/auth/store";
import { CreateDoctorForm } from "@/features/doctors/components/admin/create-doctor-form";

export default function CreateDoctorPage() {
  const router = useRouter();
  const session = useAuthStore((state) => state.session);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  useEffect(() => {
    if (hasHydrated && session && session.user.role !== "ADMIN") {
      router.replace("/dashboard");
    }
  }, [hasHydrated, session, router]);

  if (!hasHydrated || !session || session.user.role !== "ADMIN") {
    return null; // Layout handles auth loading
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/dashboard/admin/doctors" className="hover:text-primary transition-colors">Doctors</Link>
            <ChevronLeft className="h-4 w-4 rotate-180" />
            <span className="text-foreground">Create Doctor</span>
          </div>
          <h2 className="mt-3 text-3xl font-black tracking-tight flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Stethoscope className="h-6 w-6" />
            </div>
            Create New Doctor
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Register a new doctor profile. An automated email with temporary login credentials 
            will be sent to the doctor immediately after creation.
          </p>
        </div>
        <Button variant="outline" asChild className="rounded-xl">
          <Link href="/dashboard/admin/doctors">Back to List</Link>
        </Button>
      </div>

      <div className="mx-auto max-w-5xl">
        <CreateDoctorForm />
      </div>
    </div>
  );
}
