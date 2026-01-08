import { useQuery } from "@tanstack/react-query";
import { SuperAdminService } from "@/services/super-admin.service";

export const useSuperAdminSubscriptions = (params?: {
  limit?: number;
  offset?: number;
  status?: string;
}) => {
  return useQuery({
    queryKey: ["super-admin", "subscriptions", params],
    queryFn: () => SuperAdminService.getSubscriptions(params),
  });
};

