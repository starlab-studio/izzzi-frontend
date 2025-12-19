import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QuizService } from '@/services/quiz.service';
import { Quiz, QuizFormData, QuizResponse } from '@/types/quiz';
import { useOrganizationStore } from '@/store/organization.store';

export const useCreateQuiz = () => {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useOrganizationStore();

  return useMutation({
    mutationFn: (data: QuizFormData) => {
      if (!currentOrganizationId) {
        throw new Error("Organization context required");
      }
      return QuizService.createQuiz(data, currentOrganizationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
    },
  });
};

export const useUpdateQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ quizId, data }: { quizId: number; data: Partial<QuizFormData> }) =>
      QuizService.updateQuiz(quizId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['quiz', variables.quizId] });
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
    },
  });
};

export const useDeleteQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (quizId: number) => QuizService.deleteQuiz(quizId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
    },
  });
};

export const useSubmitQuiz = (options?: { onSuccess?: () => void; onError?: (error: any) => void }) => {
  return useMutation({
    mutationFn: ({ quizId, responses }: { quizId: string | number; responses: QuizResponse[] }) =>
      QuizService.submitQuiz(quizId, responses),
    onSuccess: options?.onSuccess,
    onError: options?.onError,
  });
};

