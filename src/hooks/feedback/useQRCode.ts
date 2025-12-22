import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FeedbackService } from "@/services/feedback.service";

export const useQRCode = (subjectId: string, momentId: string, enabled = true) => {
  const query = useQuery<{ qrCodeUrl: string }>({
    queryKey: ["qrCode", subjectId, momentId],
    queryFn: () => FeedbackService.getQRCode(subjectId, momentId),
    enabled: enabled && !!subjectId && !!momentId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching QR code for subject ${subjectId}, moment ${momentId}:`, query.error);
    }
  }, [query.error, subjectId, momentId]);

  return query;
};
