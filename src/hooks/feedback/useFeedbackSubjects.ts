import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";
import { FeedbackSubject } from "@/types/feedback";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export type UseFeedbackSubjectsParams = {
  tab?: "ongoing" | "finished";
  search?: string;
  sort?: "plus_recent" | "plus_anciens";
  filter?: "tous" | "pendant_cours" | "fin_cours";
  alertsOnly?: boolean;
};

export const useFeedbackSubjects = (params?: UseFeedbackSubjectsParams) => {
  const { currentOrganizationId } = useCurrentOrganization();

  const query = useQuery<FeedbackSubject[]>({
    queryKey: ["feedbackSubjects", params, currentOrganizationId],
    queryFn: () => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return FeedbackService.getFeedbackSubjects(params, currentOrganizationId);
    },
    enabled: !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error:", query.error);
    }
  }, [query.error]);

  return query;
};
