"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/features/auth/store";

export function AuthHydrator() {
  const hydrate = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    console.log("AuthHydrator: Hydrating auth store...");
    hydrate();
  }, [hydrate]);

  return null;
}
