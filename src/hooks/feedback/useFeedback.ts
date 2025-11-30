import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { FeedbackService, FeedbackResponse } from "@/services/feedback.service";

export const useFeedback = (subjectId: string, momentId: string, enabled = true) => {
  const t = useTranslations();

  const query = useQuery<FeedbackResponse>({
    queryKey: ["feedback", subjectId, momentId],
    queryFn: () => FeedbackService.getFeedbackBySubject(subjectId, momentId),
    enabled: enabled && !!subjectId && !!momentId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching feedback for subject ${subjectId}, moment ${momentId}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, subjectId, momentId, t]);

  return query;
};
