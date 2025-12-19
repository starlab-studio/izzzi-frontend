import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService, AssignQuizPairRequest, AssignQuizPairResponse } from "@/services/quiz.service";
import { useTranslations } from "next-intl";
import { handleApiError } from "@/utils/handleApiError.utils";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useReassignQuizPair = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<AssignQuizPairResponse, Error, { subjectId: string; data: AssignQuizPairRequest }>({
    mutationFn: ({ subjectId, data }) => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return QuizService.reassignQuizPairToSubject(subjectId, data, currentOrganizationId);
    },
    onSuccess: (_, variables) => {
      // Invalidate quizzes queries
      queryClient.invalidateQueries({ queryKey: ["quizzes", "subject", variables.subjectId] });
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error reassigning quiz pair:", error);
      return handleApiError(error, t);
    },
  });
};

