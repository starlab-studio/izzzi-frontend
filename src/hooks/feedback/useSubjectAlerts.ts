import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useSubjectAlerts = (subjectId: string, enabled = true) => {
  const { currentOrganizationId } = useCurrentOrganization();

  const query = useQuery<{ alerts: any[] }>({
    queryKey: ["subjectAlerts", subjectId, currentOrganizationId],
    queryFn: () =>
      FeedbackService.getSubjectAlerts(
        subjectId,
        currentOrganizationId || undefined
      ),
    enabled: enabled && !!subjectId && !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(
        `Error fetching alerts for subject ${subjectId}:`,
        query.error
      );
    }
  }, [query.error, subjectId]);

  return query;
};
