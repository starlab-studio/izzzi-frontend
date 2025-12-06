import { useOrganizationStore } from "@/store/organization.store";
import { useOrganizations } from "./useOrganizations";

export function useCurrentOrganization() {
  const { currentOrganizationId } = useOrganizationStore();
  const { data: organizations } = useOrganizations();

  const currentOrganization = organizations?.find(
    (org) => org.organizationId === currentOrganizationId
  );

  return {
    currentOrganization,
    currentOrganizationId,
  };
}
