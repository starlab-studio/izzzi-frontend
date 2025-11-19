import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService, ChooseFormRequest, ChooseFormResponse } from "@/services/subject.service";

export const useChooseForm = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<ChooseFormResponse, Error, { subjectId: string; data: ChooseFormRequest }>({
    mutationFn: ({ subjectId, data }) => SubjectService.chooseForm(subjectId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error choosing form:", error);
      return handleApiError(error, t);
    },
  });
};
