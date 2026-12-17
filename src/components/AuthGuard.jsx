"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import LoadingState from "@/components/LoadingState";
import { getRoleDashboard } from "@/constants/roleRoutes";
import { useHydrated } from "@/utils/useHydrated";

export default function AuthGuard({ allowedRole, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, initialized } = useSelector((state) => state.auth);
  const hasHydrated = useHydrated();
  const sessionReady = initialized && hasHydrated;

  useEffect(() => {
    if (!sessionReady) return;

    if (!user) {
      const returnTo = encodeURIComponent(`${pathname}`);
      window.sessionStorage.setItem("virtual-bank:returnTo", pathname);
      router.replace(`/auth/signin?returnTo=${returnTo}`);
      return;
    }

    if (allowedRole && user.role !== allowedRole) {
      router.replace(getRoleDashboard(user.role) || "/unauthorized");
    }
  }, [allowedRole, pathname, router, sessionReady, user]);

  if (!sessionReady) {
    return (
      <>
        <div hidden aria-hidden="true">{children}</div>
        <div className="mx-auto max-w-7xl px-6 py-10">
          <LoadingState label="Restoring your secure session..." />
        </div>
      </>
    );
  }

  if (!user) return null;
  if (allowedRole && user.role !== allowedRole) return null;

  return children;
}
