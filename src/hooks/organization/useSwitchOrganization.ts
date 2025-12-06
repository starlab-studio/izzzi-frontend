import { useQueryClient } from "@tanstack/react-query";
import { useOrganizationStore } from "@/store/organization.store";
import { useOrganizations } from "./useOrganizations";

export function useSwitchOrganization() {
  const queryClient = useQueryClient();
  const { setCurrentOrganization } = useOrganizationStore();
  const { data: organizations } = useOrganizations();

  const switchOrganization = async (organizationId: number) => {
    const hasAccess = organizations?.some(
      (org) => org.organizationId === organizationId
    );

    if (!hasAccess) {
      throw new Error("Accès non autorisé à cette organisation");
    }

    // Zustand avec persist sauvegarde automatiquement dans localStorage
    setCurrentOrganization(organizationId);

    await queryClient.invalidateQueries({
      queryKey: ["active-subscription", organizationId],
    });
    await queryClient.invalidateQueries({
      predicate: (query) => {
        const key = query.queryKey[0];
        return ["classes", "subjects", "dashboard", "feedback"].includes(
          key as string
        );
      },
    });
  };

  return { switchOrganization };
}
