import { useQuery } from "@tanstack/react-query";
import { QuizService } from "@/services/quiz.service";

export const useQuizResponseStatus = (quizId: string | null) => {
  return useQuery({
    queryKey: ["quiz", "response-status", quizId],
    queryFn: () => QuizService.checkQuizResponseStatus(quizId!),
    enabled: !!quizId,
    retry: false,
  });
};

