import { httpClientPrivate } from "@/lib/axios/clients";
import { Organization, Membership } from "@/types";
import { UserRole } from "@/types/user";

export interface OrganizationMember {
  id: string;
  userId: string;
  role: UserRole;
  createdAt: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl: string | null;
  };
}

export interface OrganizationStats {
  totalUsers: number;
  totalClasses: number;
  totalQuizzes: number;
  avgQuizzesPerClass: number;
  totalFeedbacks: number;
  avgFeedbacksPerClass: number;
}

export const OrganizationService = {
  async getUserMemberships(): Promise<Membership[]> {
    const response = await httpClientPrivate.get("/users/memberships");
    return response.data.data;
  },

  async getCurrentOrganization(organizationId: string): Promise<Organization> {
    const response = await httpClientPrivate.get(
      `/organizations/${organizationId}`
    );
    return response.data.data;
  },

  async getOrganizationMembers(organizationId: string): Promise<OrganizationMember[]> {
    const response = await httpClientPrivate.get(
      `/organizations/${organizationId}/members`
    );
    return response.data.data;
  },

  async getOrganizationStats(organizationId: string): Promise<OrganizationStats> {
    const response = await httpClientPrivate.get(
      `/organizations/${organizationId}/stats`
    );
    return response.data.data;
  },

  async updateMemberRole(
    organizationId: string,
    membershipId: string,
    role: UserRole
  ): Promise<void> {
    await httpClientPrivate.patch(
      `/organizations/${organizationId}/members/${membershipId}/role`,
      { role }
    );
  },

  async removeMember(
    organizationId: string,
    membershipId: string
  ): Promise<void> {
    await httpClientPrivate.delete(
      `/organizations/${organizationId}/members/${membershipId}`
    );
  },
};
