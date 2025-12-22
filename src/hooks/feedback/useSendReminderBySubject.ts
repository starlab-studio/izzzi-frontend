import { useMutation, useQueryClient } from "@tanstack/react-query";

import { FeedbackService, SendReminderResponse } from "@/services/feedback.service";

export const useSendReminderBySubject = (options?: {
  onSuccess?: () => void;
}) => {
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
      console.error("Error:", error);
    },
  });
};
