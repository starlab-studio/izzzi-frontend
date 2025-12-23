import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FeedbackService, FeedbackResponse } from "@/services/feedback.service";

export const useFeedback = (subjectId: string, momentId: string, enabled = true) => {
  const query = useQuery<FeedbackResponse>({
    queryKey: ["feedback", subjectId, momentId],
    queryFn: () => FeedbackService.getFeedbackBySubject(subjectId, momentId),
    enabled: enabled && !!subjectId && !!momentId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching feedback for subject ${subjectId}, moment ${momentId}:`, query.error);
    }
  }, [query.error, subjectId, momentId]);

  return query;
};
