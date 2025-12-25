import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ClassService } from "@/services/class.service";
import { ClassListResponse } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useClasses = (archived?: boolean) => {
  const { currentOrganizationId } = useCurrentOrganization();

  const query = useQuery<ClassListResponse>({
    queryKey: ["classes", currentOrganizationId, archived],
    queryFn: () => ClassService.getClasses(currentOrganizationId!, archived),
    enabled: !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error:", query.error);
    }
  }, [query.error]);

  return query;
};
