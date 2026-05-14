import { useQuery } from "@tanstack/react-query";
import { getDoctor, getDoctors } from "./api";
import type { DoctorFilters } from "./types";

export function useDoctors(filters: DoctorFilters) {
  return useQuery({
    queryKey: ["doctors", filters],
    queryFn: () => getDoctors(filters)
  });
}

export function useDoctor(id: string) {
  return useQuery({
    queryKey: ["doctor", id],
    queryFn: () => getDoctor(id),
    enabled: Boolean(id)
  });
}
