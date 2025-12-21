import { useQuery } from "@tanstack/react-query";
import { QuizService } from "@/services/quiz.service";
import { Quiz } from "@/types/quiz";

export const useQuizByAccessToken = (accessToken: string | null) => {
  return useQuery<Quiz>({
    queryKey: ["quiz", "accessToken", accessToken],
    queryFn: () => QuizService.getQuizByAccessToken(accessToken!),
    enabled: !!accessToken,
  });
};

