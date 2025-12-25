import { useQuery } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

export function useBillingPortalLink() {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery<{ url: string }>({
    queryKey: ["billing-portal-link", currentOrganizationId],
    queryFn: () =>
      SubscriptionService.getBillingPortalLink(currentOrganizationId!),
    enabled: !!currentOrganizationId,
    staleTime: 0,
  });
}
