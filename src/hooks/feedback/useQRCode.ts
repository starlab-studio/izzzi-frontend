import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { FeedbackService } from "@/services/feedback.service";

export const useQRCode = (subjectId: string, momentId: string, enabled = true) => {
  const t = useTranslations();

  const query = useQuery<{ qrCodeUrl: string }>({
    queryKey: ["qrCode", subjectId, momentId],
    queryFn: () => FeedbackService.getQRCode(subjectId, momentId),
    enabled: enabled && !!subjectId && !!momentId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching QR code for subject ${subjectId}, moment ${momentId}:`, query.error);
      handleApiError(query.error, t);
    }
  }, [query.error, subjectId, momentId, t]);

  return query;
};
