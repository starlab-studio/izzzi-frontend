import { useQuery } from "@tanstack/react-query";
import { SuperAdminService } from "@/services/super-admin.service";

export const useSuperAdminDashboard = () => {
  return useQuery({
    queryKey: ["super-admin", "dashboard"],
    queryFn: () => SuperAdminService.getDashboardStats(),
  });
};

