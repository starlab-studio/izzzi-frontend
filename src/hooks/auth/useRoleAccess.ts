import { useOrganization } from '@/contexts/OrganizationContext';
import { UserRole } from '@/types/organization';

export function useRoleAccess() {
  const { currentOrganization } = useOrganization();
  const role = currentOrganization?.role || null;

  return {
    role,
    isAdmin: role === 'admin',
    isLearningManager: role === 'learning_manager',
    
    // Accès aux pages pédagogiques (admin et learning manager)
    canAccessDashboard: role === 'admin' || role === 'learning_manager',
    canAccessClasses: role === 'admin' || role === 'learning_manager',
    canAccessSubjects: role === 'admin' || role === 'learning_manager',
    canAccessProfile: role === 'admin' || role === 'learning_manager',
    
    // Fonctionnalités spécifiques à l'admin
    canManageOrganization: role === 'admin',
    canInviteMembers: role === 'admin',
    canViewBilling: role === 'admin',
    canManageSubscription: role === 'admin',
    
    // Fonctionnalités pédagogiques (admin et learning manager)
    canCreateClass: role === 'admin' || role === 'learning_manager',
    canCreateSubject: role === 'admin' || role === 'learning_manager',
    canViewFeedback: role === 'admin' || role === 'learning_manager',
    canManageQuizzes: role === 'admin' || role === 'learning_manager',
  };
}

