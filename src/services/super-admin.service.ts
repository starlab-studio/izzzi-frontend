import { httpClientPrivate } from "@/lib/axios/clients";
import type {
  DashboardStats,
  OrganizationListItem,
  OrganizationDetails,
  PlanListItem,
  SubscriptionListItem,
  PaginatedResponse,
} from "@/types/super-admin";

export const SuperAdminService = {
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await httpClientPrivate.get("/super-admin/dashboard");
    return response.data.data;
  },

  async getOrganizations(params?: {
    limit?: number;
    offset?: number;
    search?: string;
  }): Promise<PaginatedResponse<OrganizationListItem>> {
    const response = await httpClientPrivate.get("/super-admin/organizations", { params });
    return response.data.data;
  },

  async getOrganizationDetails(id: string): Promise<OrganizationDetails> {
    const response = await httpClientPrivate.get(`/super-admin/organizations/${id}`);
    return response.data.data;
  },

  async getPlans(): Promise<PlanListItem[]> {
    const response = await httpClientPrivate.get("/super-admin/plans");
    return response.data.data;
  },

  async getSubscriptions(params?: {
    limit?: number;
    offset?: number;
    status?: string;
  }): Promise<PaginatedResponse<SubscriptionListItem>> {
    const response = await httpClientPrivate.get("/super-admin/subscriptions", { params });
    return response.data.data;
  },

  async updatePlan(planId: string, data: {
    displayPrice?: string;
    priceSubtext?: string | null;
    basePriceCents?: number;
    trialPeriodDays?: number;
    isActive?: boolean;
    displayOrder?: number;
  }): Promise<PlanListItem> {
    const response = await httpClientPrivate.patch(`/api/super-admin/plans/${planId}`, data);
    return response.data.data.plan;
  },
};

