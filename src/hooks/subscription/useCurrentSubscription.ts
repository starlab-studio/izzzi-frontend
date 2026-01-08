import { useQuery } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";
import { UserSubscription } from "@/types/subscription";

export function useCurrentSubscription() {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery<UserSubscription | null>({
    queryKey: ["current-subscription", currentOrganizationId],
    queryFn: () =>
      SubscriptionService.getCurrentSubscription(currentOrganizationId!),
    enabled: !!currentOrganizationId,
    staleTime: 2 * 60 * 1000,
  });
}
