import { useQuery } from "@tanstack/react-query";
import { QuizTemplateService, QuizTemplate } from "@/services/quiz-template.service";
import { useOrganizationStore } from "@/store/organization.store";

export const useQuizTemplate = (templateId: string | null) => {
  const { currentOrganizationId } = useOrganizationStore();
  
  return useQuery<QuizTemplate>({
    queryKey: ["quiz-template", currentOrganizationId, templateId],
    queryFn: () => QuizTemplateService.getTemplateById(currentOrganizationId!, templateId!),
    enabled: !!templateId && !!currentOrganizationId,
  });
};

