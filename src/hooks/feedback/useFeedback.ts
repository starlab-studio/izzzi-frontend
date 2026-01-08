import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FeedbackService, FeedbackResponse } from "@/services/feedback.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useFeedback = (
  subjectId: string,
  momentId: string,
  enabled = true
) => {
  const { currentOrganizationId } = useCurrentOrganization();

  const query = useQuery<FeedbackResponse>({
    queryKey: ["feedback", subjectId, momentId, currentOrganizationId],
    queryFn: () => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return FeedbackService.getFeedbackBySubject(
        subjectId,
        momentId,
        currentOrganizationId
      );
    },
    enabled: enabled && !!subjectId && !!momentId && !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(
        `Error fetching feedback for subject ${subjectId}, moment ${momentId}:`,
        query.error
      );
    }
  }, [query.error, subjectId, momentId]);

  return query;
};
