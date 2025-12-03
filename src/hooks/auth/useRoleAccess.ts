import { useOrganization } from '@/contexts/OrganizationContext';
import { UserRole } from '@/types/organization';

export function useRoleAccess() {
  const { currentOrganization } = useOrganization();
  const role = currentOrganization?.role || null;

  return {
    role,
    isAdmin: role === 'admin',
    isPedagogicalResponsible: role === 'pedagogical_responsible',
    
    // Accès aux pages pédagogiques (admin et responsable pédagogique)
    canAccessDashboard: role === 'admin' || role === 'pedagogical_responsible',
    canAccessClasses: role === 'admin' || role === 'pedagogical_responsible',
    canAccessSubjects: role === 'admin' || role === 'pedagogical_responsible',
    canAccessProfile: role === 'admin' || role === 'pedagogical_responsible',
    
    // Fonctionnalités spécifiques à l'admin
    canManageOrganization: role === 'admin',
    canInviteMembers: role === 'admin',
    canViewBilling: role === 'admin',
    canManageSubscription: role === 'admin',
    
    // Fonctionnalités pédagogiques (admin et responsable pédagogique)
    canCreateClass: role === 'admin' || role === 'pedagogical_responsible',
    canCreateSubject: role === 'admin' || role === 'pedagogical_responsible',
    canViewFeedback: role === 'admin' || role === 'pedagogical_responsible',
    canManageQuizzes: role === 'admin' || role === 'pedagogical_responsible',
  };
}

