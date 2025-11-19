import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { FeedbackService, SendReminderRequest, SendReminderResponse } from "@/services/feedback.service";

export const useSendReminder = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<SendReminderResponse, Error, SendReminderRequest>({
    mutationFn: (data: SendReminderRequest) => FeedbackService.sendReminder(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["feedback"] });
      queryClient.invalidateQueries({ queryKey: ["classes", variables.subjectId] });
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error sending reminder:", error);
      return handleApiError(error, t);
    },
  });
};
