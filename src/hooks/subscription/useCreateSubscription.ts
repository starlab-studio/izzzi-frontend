import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { BillingPeriod } from "@/types/subscription";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

interface CreateSubscriptionParams {
  planId: string;
  quantity: number;
  billingPeriod: BillingPeriod;
}

interface CreateSubscriptionResponse {
  subscription: {
    id: string;
    planId: string;
    planName: string;
    status: string;
    quantity: number;
    totalPriceCents: number;
    currentPeriodStart: string;
    currentPeriodEnd: string;
    trialEnd: string | null;
  };
  requiresPayment: boolean;
  stripeClientSecret?: string;
  stripeCheckoutUrl?: string;
}

export function useCreateSubscription() {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<
    CreateSubscriptionResponse,
    Error,
    CreateSubscriptionParams
  >({
    mutationFn: (data) =>
      SubscriptionService.createSubscription(currentOrganizationId!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["current-subscription", currentOrganizationId],
      });
      queryClient.invalidateQueries({
        queryKey: ["active-subscription", currentOrganizationId],
      });
      queryClient.invalidateQueries({
        queryKey: ["billing-portal-link", currentOrganizationId],
      });
    },
  });
}
