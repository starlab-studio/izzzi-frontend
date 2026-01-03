import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";
import toast from "react-hot-toast";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useGenerateSummary = () => {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation({
    mutationFn: async ({
      subjectId,
      formType,
      periodDays = 30,
    }: {
      subjectId: string;
      formType?: "during" | "end";
      periodDays?: number;
    }) => {
      return FeedbackService.generateSubjectSummary(subjectId, {
        organizationId: currentOrganizationId || undefined,
        formType,
        periodDays,
      });
    },
    onSuccess: () => {
      toast.success("Résumé généré avec succès");
      // Invalidate avec le bon queryKey (même que useFeedbackSubjects)
      queryClient.invalidateQueries({ queryKey: ["feedbackSubjects"] });
      // Forcer le refetch immédiat
      queryClient.refetchQueries({ queryKey: ["feedbackSubjects"] });
    },
    onError: (error: any) => {
      console.error("Error generating summary:", error);
      toast.error(
        error?.response?.data?.message ||
          "Erreur lors de la génération du résumé"
      );
    },
  });
};
