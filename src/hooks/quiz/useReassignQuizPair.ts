import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService, AssignQuizPairRequest, AssignQuizPairResponse } from "@/services/quiz.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useReassignQuizPair = (options?: {
  onSuccess?: () => void;
}) => {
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
      queryClient.invalidateQueries({ queryKey: ["quizzes", "subject", variables.subjectId] });
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error reassigning quiz pair:", error);
      console.error("Error:", error);
    },
  });
};

