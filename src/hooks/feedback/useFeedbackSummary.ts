import { useQuery } from '@tanstack/react-query';
import { FeedbackService } from '@/services/feedback.service';

export const useFeedbackSummary = (subjectId: string) => {
  return useQuery({
    queryKey: ['feedback-summary', subjectId],
    queryFn: () => FeedbackService.getFeedbackSummary(subjectId),
    enabled: !!subjectId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
