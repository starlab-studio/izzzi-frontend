import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService } from "@/services/subject.service";
import { ClassSubjectDetails } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useSubjects = (classId: string, enabled = true) => {
  const t = useTranslations();
  const { currentOrganizationId } = useCurrentOrganization();

  const query = useQuery<ClassSubjectDetails[]>({
    queryKey: ["subjects", classId, currentOrganizationId],
    queryFn: () => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return SubjectService.getSubjectsByClass(classId, currentOrganizationId);
    },
    enabled: enabled && !!classId && !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching subjects for class ${classId}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, classId, t]);

  return query;
};
