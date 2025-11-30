import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FeedbackService } from '@/services/feedback.service';

// Note: useSubjectAlerts already exists in useSubjectAlerts.ts, so we only export mutations here

export const useCommentOnAlert = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ subjectId, alertId, comment }: { subjectId: string; alertId: string; comment: string }) =>
      FeedbackService.commentOnAlert(subjectId, alertId, comment),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subjectAlerts', variables.subjectId] });
    },
  });
};

export const useSendMessageForAlert = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ subjectId, alertId }: { subjectId: string; alertId: string }) =>
      FeedbackService.sendMessageForAlert(subjectId, alertId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subjectAlerts', variables.subjectId] });
    },
  });
};

export const useMarkAlertAsProcessed = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ subjectId, alertId, processed }: { subjectId: string; alertId: string; processed: boolean }) =>
      FeedbackService.markAlertAsProcessed(subjectId, alertId, processed),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subjectAlerts', variables.subjectId] });
    },
  });
};

