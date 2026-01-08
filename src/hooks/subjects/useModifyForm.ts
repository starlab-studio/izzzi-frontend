import { useMutation, useQueryClient } from "@tanstack/react-query";

import { SubjectService, ChooseFormRequest, ChooseFormResponse } from "@/services/subject.service";

export const useModifyForm = (options?: {
  onSuccess?: () => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation<ChooseFormResponse, Error, { subjectId: string; data: ChooseFormRequest }>({
    mutationFn: ({ subjectId, data }) => SubjectService.modifyForm(subjectId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error modifying form:", error);
      console.error("Error:", error);
    },
  });
};
