import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  FeedbackService,
  SendReminderResponse,
} from "@/services/feedback.service";

export const useSendReminderBySubject = (options?: {
  onSuccess?: (data: SendReminderResponse) => void;
  onError?: (error: Error) => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation<SendReminderResponse, Error, string>({
    mutationFn: (subjectId: string) =>
      FeedbackService.sendReminderBySubject(subjectId),
    onSuccess: (data, subjectId) => {
      queryClient.invalidateQueries({ queryKey: ["feedback"] });
      queryClient.invalidateQueries({
        queryKey: ["feedbackSubject", subjectId],
      });
      queryClient.invalidateQueries({ queryKey: ["feedbackSubjects"] });
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      console.error("Error sending reminder by subject:", error);
      options?.onError?.(error);
    },
  });
};
