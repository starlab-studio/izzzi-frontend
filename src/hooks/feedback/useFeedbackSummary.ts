import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { FeedbackService } from "@/services/feedback.service";

export const useFeedbackSummary = (subjectId: string, enabled = true) => {
  const t = useTranslations();

  const query = useQuery<{ summary: string; fullSummary?: string }>({
    queryKey: ["feedbackSummary", subjectId],
    queryFn: () => FeedbackService.getFeedbackSummary(subjectId),
    enabled: enabled && !!subjectId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching feedback summary for subject ${subjectId}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, subjectId, t]);

  return query;
};
