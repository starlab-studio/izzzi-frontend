import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService, UpdateSubjectRequest, CreateSubjectResponse } from "@/services/subject.service";

export const useUpdateSubject = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<CreateSubjectResponse, Error, { id: string; data: UpdateSubjectRequest }>({
    mutationFn: ({ id, data }) => SubjectService.updateSubject(id, data),
    onSuccess: (_, variables) => {
      // Invalidate subjects queries - we'll need to get classId from the data
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error updating subject:", error);
      return handleApiError(error, t);
    },
  });
};
