import { useQuery } from "@tanstack/react-query";

import { useOrganizationStore } from "@/store/organization.store";
import { OrganizationService } from "@/services/organization.service";

export function useCurrentOrganization() {
  const { currentOrganizationId } = useOrganizationStore();

  const query = useQuery({
    queryKey: ["organization", currentOrganizationId],
    queryFn: () =>
      OrganizationService.getCurrentOrganization(
        currentOrganizationId as string
      ),
    enabled: !!currentOrganizationId,
    staleTime: 5 * 60 * 1000,
  });

  return {
    currentOrganization: query.data,
    currentOrganizationId,
    isLoading: query.isLoading,
  };
}
