import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService, CreateQuizTemplatePairRequest, CreateQuizTemplatePairResponse } from "@/services/quiz.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import toast from "react-hot-toast";

export const useCreateQuizTemplatePair = (options?: {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}) => {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<CreateQuizTemplatePairResponse, Error, CreateQuizTemplatePairRequest>({
    mutationFn: (data: CreateQuizTemplatePairRequest) => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return QuizService.createQuizTemplatePair(currentOrganizationId, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizTemplatePairs"] });
      toast.success("La paire de formulaires a été créée avec succès");
      options?.onSuccess?.();
    },
    onError: (error: any) => {
      console.error("Error creating quiz template pair:", error);
      const errorMessage = error?.response?.data?.message || error?.message || "Une erreur est survenue lors de la création de la paire";
      toast.error(errorMessage);
      options?.onError?.(error);
    },
  });
};

