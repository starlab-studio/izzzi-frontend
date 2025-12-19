import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService } from "@/services/quiz.service";
import { useTranslations } from "next-intl";
import { handleApiError } from "@/utils/handleApiError.utils";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useSendQuiz = (options?: {
  onSuccess?: (data: { sentCount: number; alreadySentCount: number }) => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<{ sentCount: number; alreadySentCount: number }, Error, string>({
    mutationFn: (quizId: string) => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return QuizService.sendQuizToStudents(quizId, currentOrganizationId);
    },
    onSuccess: (data, quizId) => {
      // Invalidate quizzes queries
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
      queryClient.invalidateQueries({ queryKey: ["quiz", quizId] });
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      console.error("Error sending quiz to students:", error);
      return handleApiError(error, t);
    },
  });
};

