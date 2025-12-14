import { useCurrentMembership } from "../organization/useCurrentMembership";

export function useRoleAccess() {
  const { currentMembership } = useCurrentMembership();
  const role = currentMembership?.role || null;

  return {
    role,
    isAdmin: role === "admin",
    isLearningManager: role === "learning_manager",

    canAccessDashboard: role === "admin" || role === "learning_manager",
    canAccessClasses: role === "admin" || role === "learning_manager",
    canAccessSubjects: role === "admin" || role === "learning_manager",
    canAccessProfile: role === "admin" || role === "learning_manager",

    canManageOrganization: role === "admin",
    canInviteMembers: role === "admin",
    canViewBilling: role === "admin",
    canManageSubscription: role === "admin",

    canCreateClass: role === "admin" || role === "learning_manager",
    canCreateSubject: role === "admin" || role === "learning_manager",
    canViewFeedback: role === "admin" || role === "learning_manager",
    canManageQuizzes: role === "admin" || role === "learning_manager",
  };
}
