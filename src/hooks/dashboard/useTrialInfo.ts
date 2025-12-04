import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { DashboardService, TrialInfo } from "@/services/dashboard.service";

export const useTrialInfo = () => {
  const t = useTranslations();

  const query = useQuery<TrialInfo>({
    queryKey: ["trialInfo"],
    queryFn: () => DashboardService.getTrialInfo(),
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error fetching trial info:", query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, t]);

  return query;
};
