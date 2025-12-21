import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { ClassDetails } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useClassById = (classId: string | null) => {
  const t = useTranslations();
  const { currentOrganizationId } = useCurrentOrganization();

  const query = useQuery<{ success: boolean; data: ClassDetails }>({
    queryKey: ["class", classId, currentOrganizationId],
    queryFn: () => ClassService.getClassById(classId!, currentOrganizationId!),
    enabled: !!classId && !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching class ${classId}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, t, classId]);

  return query;
};

