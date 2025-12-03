import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { FeedbackService, SendReminderResponse } from "@/services/feedback.service";

export const useSendReminderBySubject = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<SendReminderResponse, Error, string>({
    mutationFn: (subjectId: string) => FeedbackService.sendReminderBySubject(subjectId),
    onSuccess: (_, subjectId) => {
      queryClient.invalidateQueries({ queryKey: ["feedback"] });
      queryClient.invalidateQueries({ queryKey: ["feedbackSubject", subjectId] });
      queryClient.invalidateQueries({ queryKey: ["feedbackSubjects"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error sending reminder by subject:", error);
      return handleApiError(error, t);
    },
  });
};
