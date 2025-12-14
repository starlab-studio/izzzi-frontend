import { useOrganizationStore } from "@/store/organization.store";
import { useMemberships } from "./useMemberships";

export function useCurrentMembership() {
  const { currentOrganizationId } = useOrganizationStore();
  const { data: memberships, isLoading } = useMemberships();

  const currentMembership = memberships?.find(
    (membership) => membership.organizationId === currentOrganizationId
  );

  return {
    currentMembership,
    currentOrganizationId,
    isLoading,
  };
}
