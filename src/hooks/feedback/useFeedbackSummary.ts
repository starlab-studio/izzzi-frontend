import { useQuery } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useFeedbackSummary = (
  subjectId: string,
  formType?: "during" | "end",
  periodDays?: number
) => {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery({
    queryKey: [
      "feedback-summary",
      subjectId,
      currentOrganizationId,
      formType,
      periodDays,
    ],
    queryFn: () =>
      FeedbackService.getFeedbackSummary(
        subjectId,
        currentOrganizationId || undefined,
        formType,
        periodDays
      ),
    enabled: !!subjectId && !!currentOrganizationId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
