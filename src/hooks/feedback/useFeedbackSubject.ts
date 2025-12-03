import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { FeedbackService } from "@/services/feedback.service";
import { FeedbackSubject } from "@/types/feedback";

export const useFeedbackSubject = (subjectId: string, enabled = true) => {
  const t = useTranslations();

  const query = useQuery<FeedbackSubject>({
    queryKey: ["feedbackSubject", subjectId],
    queryFn: () => FeedbackService.getFeedbackSubjectById(subjectId),
    enabled: enabled && !!subjectId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching feedback subject ${subjectId}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, subjectId, t]);

  return query;
};
