"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { DoctorCard } from "./doctor-card";
import { DoctorCardSkeleton } from "./doctor-card-skeleton";
import { DoctorFilters } from "./doctor-filters";
import { useDoctors } from "../hooks";
import type { DoctorFilters as DoctorFiltersType } from "../types";

function getFilters(searchParams: URLSearchParams): DoctorFiltersType {
  return {
    searchTerm: searchParams.get("searchTerm") ?? undefined,
    departmentId: searchParams.get("departmentId") ?? undefined,
    specializationId: searchParams.get("specializationId") ?? undefined,
    consultationType: searchParams.get("consultationType") as any ?? undefined,
    minFee: searchParams.get("minFee") ?? undefined,
    maxFee: searchParams.get("maxFee") ?? undefined,
    verifiedOnly: searchParams.get("verifiedOnly") ?? undefined,
    sortBy: searchParams.get("sortBy") as any ?? undefined,
    sortOrder: searchParams.get("sortOrder") as any ?? undefined,
    page: searchParams.get("page") ?? "1",
    limit: searchParams.get("limit") ?? "10"
  };
}

export function ExploreDoctors() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = getFilters(searchParams);
  const { data, isLoading, isError, refetch } = useDoctors(filters);

  const setPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.push(`/explore?${params.toString()}`);
  };

  const doctors = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-8">
      <DoctorFilters />

      {isLoading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => <DoctorCardSkeleton key={index} />)}
        </div>
      ) : null}

      {isError ? <ErrorState title="Unable to load doctors" description="Doctor listing could not be loaded right now. Check that the backend is running and try again." onRetry={() => void refetch()} /> : null}

      {!isLoading && !isError && doctors.length === 0 ? (
        <EmptyState title="No doctors found" description="Try changing the department, specialization, consultation type, verified filter, or search text." action={<Button onClick={() => router.push("/explore")}>Reset Filters</Button>} />
      ) : null}

      {!isLoading && !isError && doctors.length > 0 ? (
        <>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">Showing {doctors.length} of {meta?.total ?? doctors.length} doctors</p>
            <p className="text-sm text-muted-foreground">Page {meta?.page ?? 1} of {meta?.totalPages ?? 1}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {doctors.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}
          </div>
          <div className="flex items-center justify-center gap-3 pt-4">
            <Button variant="outline" disabled={(meta?.page ?? 1) <= 1} onClick={() => setPage((meta?.page ?? 1) - 1)}>Previous</Button>
            <Button variant="outline" disabled={(meta?.page ?? 1) >= (meta?.totalPages ?? 1)} onClick={() => setPage((meta?.page ?? 1) + 1)}>Next</Button>
          </div>
        </>
      ) : null}
    </div>
  );
}
