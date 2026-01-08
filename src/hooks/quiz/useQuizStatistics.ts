import { useQuery } from "@tanstack/react-query";
import { QuizService } from "@/services/quiz.service";

export function useQuizStatistics(quizId: string | null, organizationId: string | null) {
  return useQuery({
    queryKey: ["quiz-statistics", quizId, organizationId],
    queryFn: () => {
      if (!quizId || !organizationId) {
        throw new Error("Quiz ID and Organization ID are required");
      }
      return QuizService.getQuizStatistics(quizId, organizationId);
    },
    enabled: !!quizId && !!organizationId,
  });
}

