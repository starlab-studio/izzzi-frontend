"use client";

import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

import { Spinner } from "@/components/ui";
import { UserRole } from "@/types/user";
import { useCurrentMembership } from "@/hooks/organization/useCurrentMembership";
import { useMemberships } from "@/hooks/organization/useMemberships";

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: ReactNode;
  fallback?: ReactNode;
  redirectTo?: string;
}

export function RoleGuard({
  allowedRoles,
  children,
  fallback,
  redirectTo = "/unauthorized",
}: RoleGuardProps) {
  const router = useRouter();

  const { isLoading, data: memberships } = useMemberships();
  const { currentMembership, currentOrganizationId } = useCurrentMembership();

  const isInitializing =
    isLoading ||
    (memberships && memberships.length > 0 && !currentOrganizationId);

  useEffect(() => {
    if (isInitializing) return;

    if (!currentMembership || !allowedRoles.includes(currentMembership.role)) {
      router.replace(redirectTo);
    }
  }, [currentMembership, allowedRoles, redirectTo, router, isInitializing]);

  if (isInitializing) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner message="Vérification des permissions..." />
      </div>
    );
  }
  console.log("currentMembership ", currentMembership);
  console.log("currentMembership.role", "currentMembership.role");
  console.log(allowedRoles);

  if (!currentMembership || !allowedRoles.includes(currentMembership.role)) {
    return fallback || null;
  }

  return <>{children}</>;
}
