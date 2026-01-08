import { useMutation, useQueryClient } from "@tanstack/react-query";

import { FeedbackService, SendReminderRequest, SendReminderResponse } from "@/services/feedback.service";

export const useSendReminder = (options?: {
  onSuccess?: () => void;
}) => {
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
      console.error("Error:", error);
    },
  });
};
