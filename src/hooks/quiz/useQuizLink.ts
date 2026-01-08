import { useQuery } from "@tanstack/react-query";
import { QuizService } from "@/services/quiz.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useQuizLink = (quizId: string | null) => {
  const { currentOrganizationId } = useCurrentOrganization();
  
  return useQuery<{ publicUrl: string; qrCodeUrl: string | null }>({
    queryKey: ["quiz-link", quizId, currentOrganizationId],
    queryFn: () => QuizService.getQuizLink(quizId!, currentOrganizationId!),
    enabled: !!quizId && !!currentOrganizationId,
  });
};

