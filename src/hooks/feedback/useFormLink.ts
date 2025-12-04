import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { FeedbackService } from "@/services/feedback.service";

export const useFormLink = (subjectId: string, momentId: string, enabled = true) => {
  const t = useTranslations();

  const query = useQuery<{ link: string }>({
    queryKey: ["formLink", subjectId, momentId],
    queryFn: () => FeedbackService.getFormLink(subjectId, momentId),
    enabled: enabled && !!subjectId && !!momentId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching form link for subject ${subjectId}, moment ${momentId}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, subjectId, momentId, t]);

  return query;
};
