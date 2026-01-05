import { useQuery } from "@tanstack/react-query";
import { SuperAdminService } from "@/services/super-admin.service";

export const useSuperAdminPlans = () => {
  return useQuery({
    queryKey: ["super-admin", "plans"],
    queryFn: () => SuperAdminService.getPlans(),
  });
};

