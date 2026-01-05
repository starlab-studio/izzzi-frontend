import { useQuery } from "@tanstack/react-query";
import { SuperAdminService } from "@/services/super-admin.service";

export const useOrganizations = (params?: {
  limit?: number;
  offset?: number;
  search?: string;
}) => {
  return useQuery({
    queryKey: ["super-admin", "organizations", params],
    queryFn: () => SuperAdminService.getOrganizations(params),
  });
};

export const useOrganizationDetails = (id: string | null) => {
  return useQuery({
    queryKey: ["super-admin", "organization", id],
    queryFn: () => SuperAdminService.getOrganizationDetails(id!),
    enabled: !!id,
  });
};

