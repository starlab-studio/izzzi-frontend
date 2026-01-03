import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";

// Note: useSubjectAlerts already exists in useSubjectAlerts.ts, so we only export mutations here

export const useCommentOnAlert = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      organizationId,
      subjectId,
      alertId,
      comment,
    }: {
      organizationId: string;
      subjectId: string;
      alertId: string;
      comment: string;
    }) =>
      FeedbackService.commentOnAlert(
        organizationId,
        subjectId,
        alertId,
        comment
      ),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["subjectAlerts", variables.subjectId],
      });
    },
  });
};

export const useSendMessageForAlert = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      organizationId,
      subjectId,
      alertId,
    }: {
      organizationId: string;
      subjectId: string;
      alertId: string;
    }) =>
      FeedbackService.sendMessageForAlert(organizationId, subjectId, alertId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["subjectAlerts", variables.subjectId],
      });
    },
  });
};

export const useMarkAlertAsProcessed = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      organizationId,
      subjectId,
      alertId,
      processed,
    }: {
      organizationId: string;
      subjectId: string;
      alertId: string;
      processed: boolean;
    }) =>
      FeedbackService.markAlertAsProcessed(
        organizationId,
        subjectId,
        alertId,
        processed
      ),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["subjectAlerts", variables.subjectId],
      });
    },
  });
};
