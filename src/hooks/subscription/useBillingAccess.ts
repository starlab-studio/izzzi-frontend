import { useQuery } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

export function useBillingAccess() {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery<{ hasAccess: boolean }>({
    queryKey: ["billing-access", currentOrganizationId],
    queryFn: () =>
      SubscriptionService.checkBillingAccess(currentOrganizationId!),
    enabled: !!currentOrganizationId,
    staleTime: 2 * 60 * 1000,
  });
}
