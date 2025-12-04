import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService } from "@/services/subject.service";
import { FormType } from "@/types/class";

export const useFormTypes = () => {
  const t = useTranslations();

  const query = useQuery<FormType[]>({
    queryKey: ["formTypes"],
    queryFn: () => SubjectService.getFormTypes(),
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error fetching form types:", query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, t]);

  return query;
};
