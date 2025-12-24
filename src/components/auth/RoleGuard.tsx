"use client";

import { useEffect, ReactNode, useMemo } from "react";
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

function getDefaultRouteForRole(role: UserRole | null): string {
  if (!role) return "/dashboard";

  switch (role) {
    case "super_admin":
      return "/dashboard/admin";
    case "admin":
    case "learning_manager":
      return "/dashboard";
    default:
      return "/dashboard";
  }
}

export function RoleGuard({
  allowedRoles,
  children,
  fallback,
  redirectTo,
}: RoleGuardProps) {
  const router = useRouter();

  const { currentMembership, currentOrganizationId, isLoading } =
    useCurrentMembership();

  const isInitializing =
    isLoading ||
    (!currentOrganizationId && !isLoading) ||
    (currentOrganizationId && !currentMembership && !isLoading);

  const targetRedirect = useMemo(() => {
    if (redirectTo) return redirectTo;

    return getDefaultRouteForRole(currentMembership?.role || null);
  }, [redirectTo, currentMembership?.role]);

  useEffect(() => {
    if (isInitializing) return;

    if (currentMembership && !allowedRoles.includes(currentMembership.role)) {
      router.replace(targetRedirect);
    }
  }, [currentMembership, allowedRoles, targetRedirect, router, isInitializing]);

  if (
    isInitializing ||
    !currentMembership ||
    !allowedRoles.includes(currentMembership.role)
  ) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <Spinner message="Vérification des permissions..." />
        </div>
      )
    );
  }

  return <>{children}</>;
}
