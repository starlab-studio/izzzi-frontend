import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { ClassDetails } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useClass = (id: string, enabled = true) => {
  const t = useTranslations();
  const { currentOrganizationId } = useCurrentOrganization();

  const query = useQuery<{ success: boolean; data: ClassDetails }, Error, ClassDetails>({
    queryKey: ["classes", id, currentOrganizationId],
    queryFn: () => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return ClassService.getClassById(id, currentOrganizationId);
    },
    select: (response) => response.data,
    enabled: enabled && !!id && !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching class ${id}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, id, t]);

  return query;
};
