import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { ClassListResponse } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useClasses = (archived?: boolean) => {
  const t = useTranslations();
  const { currentOrganizationId } = useCurrentOrganization();

  const query = useQuery<ClassListResponse>({
    queryKey: ["classes", currentOrganizationId, archived],
    queryFn: () => ClassService.getClasses(currentOrganizationId!, archived),
    enabled: !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error fetching classes:", query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, t]);

  return query;
};
