import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { ClassDetails } from "@/types/class";

export const useClass = (id: string, enabled = true) => {
  const t = useTranslations();

  const query = useQuery<ClassDetails>({
    queryKey: ["classes", id],
    queryFn: () => ClassService.getClassById(id),
    enabled: enabled && !!id,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching class ${id}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, id, t]);

  return query;
};
