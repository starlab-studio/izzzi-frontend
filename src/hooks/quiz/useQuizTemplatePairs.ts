import { useQuery } from "@tanstack/react-query";
import { QuizTemplateService, QuizTemplatePair } from "@/services/quiz-template.service";
import { useOrganizationStore } from "@/store/organization.store";

export const useQuizTemplatePairs = () => {
  const { currentOrganizationId } = useOrganizationStore();
  
  return useQuery<QuizTemplatePair[]>({
    queryKey: ["quiz-template-pairs", currentOrganizationId],
    queryFn: () => QuizTemplateService.getTemplatePairs(currentOrganizationId!),
    enabled: !!currentOrganizationId,
  });
};

