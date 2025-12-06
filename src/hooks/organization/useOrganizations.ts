import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import { OrganizationService } from "@/services/organization.service";
import { useOrganizationStore } from "@/store/organization.store";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";

export function useOrganizations() {
  const { currentOrganizationId, setCurrentOrganization } =
    useOrganizationStore();
  const { data: user } = useCurrentUser();

  const query = useQuery({
    queryKey: ["user-organizations"],
    queryFn: () => OrganizationService.getUserOrganizations(),
    enabled: !!user, // Fetch uniquement si user est authentifié
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    // Si pas d'organisation sélectionnée et qu'on a des données, prendre la première
    // Note: Zustand avec persist restaure automatiquement currentOrganizationId depuis localStorage
    if (query.data && !currentOrganizationId && query.data.length > 0) {
      setCurrentOrganization(query.data[0].organizationId);
    }
  }, [query.data, currentOrganizationId, setCurrentOrganization]);

  return query;
}
