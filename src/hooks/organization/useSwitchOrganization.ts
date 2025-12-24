import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useOrganizationStore } from "@/store/organization.store";
import { useMemberships } from "./useMemberships";
import { Membership } from "@/types";

export function useSwitchOrganization() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { setCurrentOrganization } = useOrganizationStore();
  const { data: memberships } = useMemberships();

  const switchOrganization = async (organizationId: string) => {
    const hasAccess = memberships?.some(
      (org: Membership) => org.organizationId === organizationId
    );

    if (!hasAccess) {
      throw new Error("Accès non autorisé à cette organisation");
    }

    const newMembership = memberships?.find(
      (org: Membership) => org.organizationId === organizationId
    );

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

    if (newMembership) {
      const role = newMembership.role;

      let targetRoute = "/dashboard";

      if (role === "super_admin") {
        targetRoute = "/dashboard/admin";
      } else if (role === "admin" || role === "learning_manager") {
        targetRoute = "/dashboard";
      } else {
        targetRoute = "/dashboard";
      }

      router.push(targetRoute);
    }
  };

  return { switchOrganization };
}
