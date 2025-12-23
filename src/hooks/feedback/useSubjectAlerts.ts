import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";

export const useSubjectAlerts = (subjectId: string, enabled = true) => {
  const query = useQuery<{ alerts: any[] }>({
    queryKey: ["subjectAlerts", subjectId],
    queryFn: () => FeedbackService.getSubjectAlerts(subjectId),
    enabled: enabled && !!subjectId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching alerts for subject ${subjectId}:`, query.error);
    }
  }, [query.error, subjectId]);

  return query;
};
