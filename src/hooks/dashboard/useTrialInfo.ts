import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardService, TrialInfo } from "@/services/dashboard.service";

export const useTrialInfo = () => {
  const query = useQuery<TrialInfo>({
    queryKey: ["trialInfo"],
    queryFn: () => DashboardService.getTrialInfo(),
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error:", query.error);
    }
  }, [query.error]);

  return query;
};
