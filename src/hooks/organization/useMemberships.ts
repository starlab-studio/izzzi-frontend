import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import { OrganizationService } from "@/services/organization.service";
import { useOrganizationStore } from "@/store/organization.store";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";

export function useMemberships() {
  const { currentOrganizationId, setCurrentOrganization } =
    useOrganizationStore();
  const { data: user } = useCurrentUser();

  const query = useQuery({
    queryKey: ["user-memberships"],
    queryFn: () => OrganizationService.getUserMemberships(),
    enabled: !!user,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes (formerly cacheTime)
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  useEffect(() => {
    if (query.data && query.data.length > 0) {
      const isValidOrganization = currentOrganizationId 
        ? query.data.some((m) => m.organizationId === currentOrganizationId)
        : false;
      
      if (!currentOrganizationId || !isValidOrganization) {
        setCurrentOrganization(query.data[0].organizationId);
      }
    }
  }, [query.data, currentOrganizationId, setCurrentOrganization]);

  return query;
}
