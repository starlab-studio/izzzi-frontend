import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { UserSubscription } from "@/types/subscription";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

interface CancelSubscriptionParams {
  subscriptionId: string;
  immediate?: boolean;
  reason?: string;
}

export function useCancelSubscription() {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<UserSubscription, Error, CancelSubscriptionParams>({
    mutationFn: ({ subscriptionId, ...data }) =>
      SubscriptionService.cancelSubscription(
        currentOrganizationId!,
        subscriptionId,
        data
      ),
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
