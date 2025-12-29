import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { BillingPeriod, UserSubscription } from "@/types/subscription";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

interface CreateSubscriptionParams {
  planId: string;
  quantity: number;
  billingPeriod: BillingPeriod;
}

export function useCreateSubscription() {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<UserSubscription, Error, CreateSubscriptionParams>({
    mutationFn: (data) =>
      SubscriptionService.createSubscription(currentOrganizationId!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["current-subscription", currentOrganizationId],
      });
      queryClient.invalidateQueries({
        queryKey: ["active-subscription", currentOrganizationId],
      });
    },
  });
}
