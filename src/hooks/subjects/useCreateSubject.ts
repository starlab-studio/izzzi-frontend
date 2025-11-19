import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService, CreateSubjectRequest, CreateSubjectResponse } from "@/services/subject.service";

export const useCreateSubject = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<CreateSubjectResponse, Error, CreateSubjectRequest>({
    mutationFn: (data: CreateSubjectRequest) => SubjectService.createSubject(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["subjects", variables.classId] });
      queryClient.invalidateQueries({ queryKey: ["classes", variables.classId] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error creating subject:", error);
      return handleApiError(error, t);
    },
  });
};
