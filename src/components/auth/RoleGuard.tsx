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
    // Attendre que le chargement soit terminé
    if (isLoading) return;
    
    // Si pas d'organisation ou rôle non autorisé, rediriger
    if (!currentOrganization || !allowedRoles.includes(currentOrganization.role)) {
      router.push(redirectTo);
    }
  }, [currentOrganization, allowedRoles, redirectTo, router, isLoading]);
  
  // Afficher un loader pendant le chargement
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner message="Vérification des permissions..." />
      </div>
    );
  }
  
  // Si pas d'organisation ou rôle non autorisé, afficher le fallback ou rien
  if (!currentOrganization || !allowedRoles.includes(currentOrganization.role)) {
    return fallback || null;
  }
  
  return <>{children}</>;
}

