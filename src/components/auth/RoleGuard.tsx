"use client";

import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useOrganization } from '@/contexts/OrganizationContext';
import { UserRole } from '@/types/organization';
import { Spinner } from '@/components/ui';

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
  redirectTo = '/unauthorized'
}: RoleGuardProps) {
  const { currentOrganization, isLoading } = useOrganization();
  const router = useRouter();
  
  useEffect(() => {
    if (isLoading) return;
    
    if (!currentOrganization || !allowedRoles.includes(currentOrganization.role)) {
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
  
  if (!currentOrganization || !allowedRoles.includes(currentOrganization.role)) {
    return fallback || null;
  }
  
  return <>{children}</>;
}

