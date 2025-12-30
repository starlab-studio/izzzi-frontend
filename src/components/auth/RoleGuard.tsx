"use client";

import { useMemo, useEffect, ReactNode } from "react";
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

  const hasAccess = useMemo(() => {
    if (!currentMembership) return false;
    return allowedRoles.includes(currentMembership.role);
  }, [currentMembership, allowedRoles]);

  const isInitializing = useMemo(() => {
    if (isLoading) return true;
    if (!currentOrganizationId) return true;
    if (currentOrganizationId && !currentMembership) return true;
    return false;
  }, [isLoading, currentOrganizationId, currentMembership]);

  const targetRedirect = useMemo(() => {
    if (redirectTo) return redirectTo;

    return getDefaultRouteForRole(currentMembership?.role || null);
  }, [redirectTo, currentMembership?.role]);

  useEffect(() => {
    if (isInitializing) return;

    if (!hasAccess) {
      router.replace(targetRedirect);
    }
  }, [hasAccess, targetRedirect, router, isInitializing]);

  if (isInitializing) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <Spinner message="Vérification des permissions..." />
        </div>
      )
    );
  }

  if (!hasAccess) {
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
