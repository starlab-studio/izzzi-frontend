import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { CreateClassRequest, CreateClassResponse } from "@/types/class";

export const useCreateClass = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<CreateClassResponse, Error, CreateClassRequest>({
    mutationFn: (data: CreateClassRequest) => ClassService.createClass(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error creating class:", error);
      return handleApiError(error, t);
    },
  });
};
