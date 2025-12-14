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
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (query.data && !currentOrganizationId && query.data.length > 0) {
      setCurrentOrganization(query.data[0].organizationId);
    }
  }, [query.data, currentOrganizationId, setCurrentOrganization]);

  return query;
}
