"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getDepartments, getSpecializations } from "../admin-api";
import type { Department, Specialization } from "../types";

const consultationTypes = [
  { value: "ONLINE", label: "Online" },
  { value: "IN_PERSON", label: "In-person" }
];
const sortOptions = [
  { value: "rating-desc", label: "Top rated", sortBy: "rating", sortOrder: "desc" },
  { value: "fee-asc", label: "Fee low to high", sortBy: "fee", sortOrder: "asc" },
  { value: "fee-desc", label: "Fee high to low", sortBy: "fee", sortOrder: "desc" },
  { value: "experience-desc", label: "Most experienced", sortBy: "experience", sortOrder: "desc" }
];

export function DoctorFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("searchTerm") ?? "");

  // Fetch departments and specializations from backend
  const { data: departments = [], isLoading: isLoadingDepts } = useQuery<Department[]>({
    queryKey: ["departments"],
    queryFn: getDepartments
  });

  const { data: specializations = [], isLoading: isLoadingSpecs } = useQuery<Specialization[]>({
    queryKey: ["specializations"],
    queryFn: getSpecializations
  });

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (searchTerm) params.set("searchTerm", searchTerm);
      else params.delete("searchTerm");
      params.set("page", "1");
      router.push(`/explore?${params.toString()}`);
    }, 450);

    return () => window.clearTimeout(timeout);
  }, [router, searchTerm, searchParams]);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.set("page", "1");
    router.push(`/explore?${params.toString()}`);
  };

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const option = sortOptions.find(o => o.value === value);
    if (option) {
      params.set("sortBy", option.sortBy);
      params.set("sortOrder", option.sortOrder);
    } else {
      params.delete("sortBy");
      params.delete("sortOrder");
    }
    params.set("page", "1");
    router.push(`/explore?${params.toString()}`);
  };

  const clearFilters = () => router.push("/explore");

  const currentSortValue = sortOptions.find(
    o => o.sortBy === searchParams.get("sortBy") && o.sortOrder === searchParams.get("sortOrder")
  )?.value ?? "";

  return (
    <Card>
      <CardContent className="grid gap-4 p-4 lg:grid-cols-[1.5fr_repeat(5,1fr)_auto]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search by doctor, department, specialization" className="pl-10" />
        </div>
        <select aria-label="Department" className="h-11 rounded-xl border bg-background px-3 text-sm" value={searchParams.get("departmentId") ?? ""} onChange={(event) => updateParam("departmentId", event.target.value)} disabled={isLoadingDepts}>
          <option value="">Department</option>
          {departments.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <select aria-label="Specialization" className="h-11 rounded-xl border bg-background px-3 text-sm" value={searchParams.get("specializationId") ?? ""} onChange={(event) => updateParam("specializationId", event.target.value)} disabled={isLoadingSpecs}>
          <option value="">Specialization</option>
          {specializations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <select aria-label="Consultation type" className="h-11 rounded-xl border bg-background px-3 text-sm" value={searchParams.get("consultationType") ?? ""} onChange={(event) => updateParam("consultationType", event.target.value)}>
          <option value="">Consultation</option>
          {consultationTypes.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
        <select aria-label="Verified only" className="h-11 rounded-xl border bg-background px-3 text-sm" value={searchParams.get("verifiedOnly") ?? ""} onChange={(event) => updateParam("verifiedOnly", event.target.value)}>
          <option value="">All doctors</option>
          <option value="true">Verified only</option>
        </select>
        <select aria-label="Sort doctors" className="h-11 rounded-xl border bg-background px-3 text-sm" value={currentSortValue} onChange={(event) => handleSortChange(event.target.value)}>
          <option value="">Sort</option>
          {sortOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
        <Button variant="outline" type="button" onClick={clearFilters}><SlidersHorizontal className="h-4 w-4" /> Clear</Button>
      </CardContent>
    </Card>
  );
}
