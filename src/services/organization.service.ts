import { httpClientPrivate } from "@/lib/axios/clients";
import { Organization, Membership } from "@/types";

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
};
