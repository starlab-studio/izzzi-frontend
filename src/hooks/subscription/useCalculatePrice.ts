import { useQuery } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { BillingPeriod } from "@/types/subscription";

interface CalculatePriceParams {
  planId: string;
  classCount: number;
  billingPeriod: BillingPeriod;
}

export function useCalculatePrice(params: CalculatePriceParams | null) {
  return useQuery({
    queryKey: ["calculate-price", params],
    queryFn: () => SubscriptionService.calculatePrice(params!),
    enabled: !!params && params.classCount > 0,
    staleTime: 1 * 60 * 1000,
  });
}
