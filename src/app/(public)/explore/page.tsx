import { Suspense } from "react";
import { PageHero } from "@/components/shared/page-hero";
import { DoctorCardSkeleton } from "@/features/doctors/components/doctor-card-skeleton";
import { ExploreDoctors } from "@/features/doctors/components/explore-doctors";

export default function ExplorePage() {
  return (
    <div>
      <PageHero eyebrow="Explore Doctors" title="Find the right doctor for your care needs" description="Search verified doctors by department, specialization, consultation type, fee preference, rating, and availability." />
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, index) => <DoctorCardSkeleton key={index} />)}</div>}>
          <ExploreDoctors />
        </Suspense>
      </section>
    </div>
  );
}
