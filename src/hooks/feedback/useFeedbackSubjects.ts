import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { FeedbackService } from "@/services/feedback.service";
import { FeedbackSubject } from "@/types/feedback";

export type UseFeedbackSubjectsParams = {
  tab?: "ongoing" | "finished";
  search?: string;
  sort?: "plus_recent" | "plus_anciens";
  filter?: "tous" | "pendant_cours" | "fin_cours";
  alertsOnly?: boolean;
};

export const useFeedbackSubjects = (params?: UseFeedbackSubjectsParams) => {
  const t = useTranslations();

  const query = useQuery<FeedbackSubject[]>({
    queryKey: ["feedbackSubjects", params],
    queryFn: () => FeedbackService.getFeedbackSubjects(params),
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error fetching feedback subjects:", query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, t]);

  return query;
};
