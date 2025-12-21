export interface AdminStats {
  totalUsers: number;
  totalOrganizations: number;
  totalClasses: number;
  totalQuizzes: number;
}

export const mockAdminStats: AdminStats = {
  totalUsers: 8,
  totalOrganizations: 12,
  totalClasses: 45,
  totalQuizzes: 128,
};
