"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { BadgeCheck, Clock, MapPin, Star, Stethoscope, Video } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorState } from "@/components/shared/error-state";
import { BookingPanel } from "@/features/appointments/components/booking-panel";
import { DoctorReviewsSection } from "@/features/reviews/components/doctor-reviews-section";
import { useDoctor } from "../hooks";

export function DoctorDetail() {
  const params = useParams<{ id: string }>();
  const { data: doctor, isLoading, isError, refetch } = useDoctor(params.id);

  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="h-96 animate-pulse rounded-3xl bg-muted" />
          <div className="h-96 animate-pulse rounded-3xl bg-muted" />
        </div>
      </section>
    );
  }

  if (isError || !doctor) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <ErrorState title="Unable to load doctor profile" description="This doctor profile could not be loaded. Please try again or return to doctor search." onRetry={() => void refetch()} />
      </section>
    );
  }

  const rating = typeof doctor.averageRating === "string" ? parseFloat(doctor.averageRating) : doctor.averageRating;
  const department = doctor.doctorDepartments?.[0]?.department?.name ?? "General Medicine";
  const specialization = doctor.doctorSpecializations?.[0]?.specialization?.name ?? "Primary Care";
  const consultationTypes = [
    doctor.isAvailableForOnline ? "Online" : null,
    doctor.isAvailableForInPerson ? "In-person" : null
  ].filter(Boolean).join(" / ") || "Not specified";

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/explore" className="text-sm font-medium text-primary hover:underline">← Back to doctors</Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-start">
                <div className="grid h-28 w-28 shrink-0 place-items-center rounded-3xl bg-primary/10 text-primary overflow-hidden">
                  {doctor.user.image ? (
                    <img src={doctor.user.image} alt={doctor.user.name} className="h-full w-full object-cover" />
                  ) : (
                    <Stethoscope className="h-12 w-12" />
                  )}
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-3xl font-black tracking-tight">{doctor.user.name}</h1>
                      {doctor.isVerified ? <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"><BadgeCheck className="h-4 w-4" /> Verified</span> : null}
                    </div>
                    <p className="mt-2 text-muted-foreground">{doctor.title ?? "Consultant Physician"}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{department}</span>
                    <span className="rounded-full bg-secondary/10 px-3 py-1 text-secondary">{specialization}</span>
                    <span className="rounded-full bg-accent/15 px-3 py-1 text-accent-foreground">{doctor.yearsOfExperience ?? 5}+ years experience</span>
                  </div>
                  <p className="leading-7 text-muted-foreground">{doctor.bio ?? "Provides patient-centered medical consultation with careful review of symptoms, medical history, investigation reports, treatment options, and follow-up plans."}</p>
                  <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
                    <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {rating ? rating.toFixed(1) : "New"} rating</span>
                    <span className="flex items-center gap-2"><Video className="h-4 w-4" /> {consultationTypes}</span>
                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {doctor.chambers?.[0]?.address ?? "Hospital outpatient department"}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Available schedules</CardTitle>
              <CardDescription>Choose a slot during booking. Live slot lookup will connect to the backend availability endpoints.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              {(doctor.chambers?.[0]?.schedules?.length ? doctor.chambers[0].schedules : ["Today 7:00 PM", "Tomorrow 11:30 AM", "Friday 5:00 PM"]).map((slot: any) => (
                <div key={typeof slot === 'string' ? slot : slot.id} className="flex items-center gap-2 rounded-xl border p-3 text-sm"><Clock className="h-4 w-4 text-primary" /> {typeof slot === 'string' ? slot : `${slot.dayOfWeek} ${slot.startTime}`}</div>
              ))}
            </CardContent>
          </Card>

          <DoctorReviewsSection doctorId={doctor.userId} />
        </div>

        <aside id="book" className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <BookingPanel doctor={doctor} />
        </aside>
      </div>
    </section>
  );
}
