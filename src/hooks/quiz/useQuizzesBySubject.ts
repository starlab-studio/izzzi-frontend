import { useQuery } from "@tanstack/react-query";
import { QuizService, QuizResponse } from "@/services/quiz.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useQuizzesBySubject = (subjectId: string | null) => {
  const { currentOrganizationId } = useCurrentOrganization();
  
  return useQuery<QuizResponse[]>({
    queryKey: ["quizzes", "subject", subjectId, currentOrganizationId],
    queryFn: () => QuizService.getQuizzesBySubject(subjectId!, currentOrganizationId!),
    enabled: !!subjectId && !!currentOrganizationId,
  });
};

