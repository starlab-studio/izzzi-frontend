import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { ClassListResponse } from "@/types/class";

export const useClasses = () => {
  const t = useTranslations();

  const query = useQuery<ClassListResponse>({
    queryKey: ["classes"],
    queryFn: () => ClassService.getClasses(),
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error fetching classes:", query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, t]);

  return query;
};
