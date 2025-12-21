import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService } from "@/services/quiz.service";
import { useTranslations } from "next-intl";
import { handleApiError } from "@/utils/handleApiError.utils";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useRemindQuiz = (options?: {
  onSuccess?: (data: { remindedCount: number; newStudentsSentCount: number; alreadyRespondedCount: number; message?: string }) => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<{ remindedCount: number; newStudentsSentCount: number; alreadyRespondedCount: number; message?: string }, Error, string>({
    mutationFn: (quizId: string) => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return QuizService.remindQuizToStudents(quizId, currentOrganizationId);
    },
    onSuccess: (data, quizId) => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
      queryClient.invalidateQueries({ queryKey: ["quiz", quizId] });
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      console.error("Error reminding students:", error);
      return handleApiError(error, t);
    },
  });
};

