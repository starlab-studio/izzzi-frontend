import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { ClassListResponse } from "@/types/class";

export const useArchivedClasses = () => {
  const t = useTranslations();

  const query = useQuery<ClassListResponse>({
    queryKey: ["classes", "archived"],
    queryFn: () => ClassService.getArchivedClasses(),
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error fetching archived classes:", query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, t]);

  return query;
};
