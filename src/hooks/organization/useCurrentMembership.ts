import { useOrganizationStore } from "@/store/organization.store";
import { useMemo } from "react";
import { useMemberships } from "./useMemberships";

export function useCurrentMembership() {
  const { currentOrganizationId } = useOrganizationStore();
  const { data: memberships, isLoading } = useMemberships();

  const currentMembership = useMemo(() => {
    if (!memberships || !currentOrganizationId) return undefined;
    return memberships.find(
      (membership) => membership.organizationId === currentOrganizationId
    );
  }, [memberships, currentOrganizationId]);

  return {
    currentMembership,
    currentOrganizationId,
    isLoading,
  };
}
