import { useQuery } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

export interface AlertComment {
  id: string;
  alertId: string;
  subjectId: string;
  organizationId: string;
  userId: string;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export function useAlertComments(
  alertId: string | null,
  subjectId: string | null
) {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery<{ comments: AlertComment[] }>({
    queryKey: ["alert-comments", currentOrganizationId, subjectId, alertId],
    queryFn: () =>
      FeedbackService.getAlertComments(
        currentOrganizationId!,
        subjectId!,
        alertId!
      ),
    enabled: !!currentOrganizationId && !!subjectId && !!alertId,
    staleTime: 30 * 1000,
  });
}
