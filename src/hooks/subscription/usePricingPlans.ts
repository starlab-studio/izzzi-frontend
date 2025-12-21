import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubscriptionService } from "@/services/subscription.service";
import { PricingPlan } from "@/types/subscription";

export const usePricingPlans = () => {
  const t = useTranslations();

  const query = useQuery<PricingPlan[]>({
    queryKey: ["pricing-plans"],
    queryFn: () => SubscriptionService.getPricingPlans(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error fetching pricing plans:", query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, t]);

  return query;
};
