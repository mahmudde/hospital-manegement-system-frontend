import Link from "next/link";
import { BadgeCheck, MapPin, Star, Stethoscope, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Doctor } from "../types";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const consultationTypes = [
    doctor.isAvailableForOnline ? "Online" : null,
    doctor.isAvailableForInPerson ? "In-person" : null
  ].filter(Boolean).join(" / ") || "Not specified";

  const department = doctor.doctorDepartments?.[0]?.department?.name ?? "General Medicine";
  const specialization = doctor.doctorSpecializations?.[0]?.specialization?.name ?? "Primary Care";
  const fee = doctor.consultationFeeInPerson || doctor.consultationFeeOnline || "0.00";
  const rating = typeof doctor.averageRating === "string" ? parseFloat(doctor.averageRating) : doctor.averageRating;

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1">
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary overflow-hidden">
            {doctor.user.image ? (
              <img src={doctor.user.image} alt={doctor.user.name} className="h-full w-full object-cover" />
            ) : (
              <Stethoscope className="h-7 w-7" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="truncate text-lg">{doctor.user.name}</CardTitle>
              {doctor.isVerified ? <BadgeCheck className="h-4 w-4 shrink-0 text-primary" /> : null}
            </div>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-1">{doctor.title ?? "Consultant Physician"}</p>
            <p className="mt-1 text-sm font-medium text-primary line-clamp-1">{department}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{specialization}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary/10 px-3 py-1 text-secondary"><Video className="h-3 w-3" /> {consultationTypes}</span>
        </div>
        <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
          {doctor.bio ?? "Provides patient-centered consultation with careful review of symptoms, medical history, reports, and follow-up needs."}
        </p>
        <div className="mt-auto grid gap-2 text-sm text-muted-foreground">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {rating ? rating.toFixed(1) : "New"} ({doctor.totalReviews ?? 0})</span>
            <span className="font-semibold text-foreground">৳{fee}</span>
          </div>
          <div className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {doctor.chambers?.[0]?.address ?? "Hospital outpatient department"}</div>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2">
          <Button variant="outline" asChild><Link href={`/doctors/${doctor.id}`}>View Details</Link></Button>
          <Button asChild><Link href={`/doctors/${doctor.id}#book`}>Book Now</Link></Button>
        </div>
      </CardContent>
    </Card>
  );
}
