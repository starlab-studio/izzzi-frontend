import { useQuery } from '@tanstack/react-query';
import { QuizService } from '@/services/quiz.service';
import { Quiz } from '@/types/quiz';

export const useQuizBySlug = (slug: string | null) => {
  return useQuery<Quiz>({
    queryKey: ['quiz', 'slug', slug],
    queryFn: () => QuizService.getQuizBySlug(slug!),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useQuizzesBySubject = (subjectId: number | null, classId: number | null) => {
  return useQuery<Quiz[]>({
    queryKey: ['quizzes', 'subject', subjectId, 'class', classId],
    queryFn: () => QuizService.getQuizzesBySubject(subjectId!, classId!),
    enabled: !!subjectId && !!classId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

