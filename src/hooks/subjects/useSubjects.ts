import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService } from "@/services/subject.service";
import { ClassSubjectDetails } from "@/types/class";

export const useSubjects = (classId: string, enabled = true) => {
  const t = useTranslations();

  const query = useQuery<ClassSubjectDetails[]>({
    queryKey: ["subjects", classId],
    queryFn: () => SubjectService.getSubjectsByClass(classId),
    enabled: enabled && !!classId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching subjects for class ${classId}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, classId, t]);

  return query;
};
