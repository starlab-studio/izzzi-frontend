import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { PricingPlan } from "@/types/subscription";

export const usePricingPlans = () => {
  const query = useQuery<PricingPlan[]>({
    queryKey: ["pricing-plans"],
    queryFn: () => SubscriptionService.getPricingPlans(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error:", query.error);
    }
  }, [query.error]);

  return query;
};
