import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";
import { FeedbackSubject } from "@/types/feedback";

export const useFeedbackSubject = (subjectId: string, enabled = true) => {
  const query = useQuery<FeedbackSubject>({
    queryKey: ["feedbackSubject", subjectId],
    queryFn: () => FeedbackService.getFeedbackSubjectById(subjectId),
    enabled: enabled && !!subjectId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching feedback subject ${subjectId}:`, query.error);
    }
  }, [query.error, subjectId]);

  return query;
};
