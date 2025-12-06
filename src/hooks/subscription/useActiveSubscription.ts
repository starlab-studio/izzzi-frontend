import { useQuery } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

export function useActiveSubscription() {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery({
    queryKey: ["active-subscription", currentOrganizationId],
    queryFn: () =>
      SubscriptionService.getActiveSubscription(currentOrganizationId!),
    enabled: !!currentOrganizationId,
    staleTime: 2 * 60 * 1000,
  });
}
