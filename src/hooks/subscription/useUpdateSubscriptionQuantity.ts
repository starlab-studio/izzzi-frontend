import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { UserSubscription } from "@/types/subscription";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

interface UpdateQuantityParams {
  subscriptionId: string;
  quantity: number;
}

export function useUpdateSubscriptionQuantity() {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<UserSubscription, Error, UpdateQuantityParams>({
    mutationFn: ({ subscriptionId, quantity }) =>
      SubscriptionService.updateQuantity(
        currentOrganizationId!,
        subscriptionId,
        quantity
      ),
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
