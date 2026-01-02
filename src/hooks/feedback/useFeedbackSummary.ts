import { useQuery } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useFeedbackSummary = (subjectId: string) => {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery({
    queryKey: ["feedback-summary", subjectId, currentOrganizationId],
    queryFn: () =>
      FeedbackService.getFeedbackSummary(
        subjectId,
        currentOrganizationId || undefined
      ),
    enabled: !!subjectId && !!currentOrganizationId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
