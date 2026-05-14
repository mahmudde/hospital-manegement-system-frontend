"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { useAuthStore } from "../store";

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const session = useAuthStore((state) => state.session);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const hydrate = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate({ force: true });
  }, [hydrate]);

  useEffect(() => {
    if (hasHydrated && !session) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [hasHydrated, pathname, router, session]);

  if (!hasHydrated || !session) {
    return (
      <div className="grid min-h-screen place-items-center bg-muted/35">
        <div className="flex items-center gap-3 rounded-2xl border bg-card px-5 py-4 text-sm text-muted-foreground shadow-clinical">
          <Loader2 className="h-4 w-4 animate-spin text-primary" /> Checking secure dashboard access...
        </div>
      </div>
    );
  }

  return children;
}
