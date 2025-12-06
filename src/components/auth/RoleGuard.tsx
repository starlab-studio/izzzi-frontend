"use client";

import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

import { Spinner } from "@/components/ui";
import { UserRole } from "@/types/organization";
import { useOrganizations } from "@/hooks/organization/useOrganizations";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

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

  const { currentOrganization } = useCurrentOrganization();
  const { isLoading } = useOrganizations();

  useEffect(() => {
    if (isLoading) return;

    if (
      !currentOrganization ||
      !allowedRoles.includes(currentOrganization.role)
    ) {
      router.replace(redirectTo);
    }
  }, [currentOrganization, allowedRoles, redirectTo, router, isLoading]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner message="Vérification des permissions..." />
      </div>
    );
  }

  if (
    !currentOrganization ||
    !allowedRoles.includes(currentOrganization.role)
  ) {
    return fallback || null;
  }

  return <>{children}</>;
}
