"use client";

import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

import { Spinner } from "@/components/ui";
import { UserRole } from "@/types/user";
import { useCurrentMembership } from "@/hooks/organization/useCurrentMembership";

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

  const { currentMembership, currentOrganizationId, isLoading } =
    useCurrentMembership();

  const isInitializing =
    isLoading ||
    (!currentOrganizationId && !isLoading) ||
    (currentOrganizationId && !currentMembership && !isLoading);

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

  if (!currentMembership || !allowedRoles.includes(currentMembership.role)) {
    return fallback || null;
  }

  return <>{children}</>;
}
