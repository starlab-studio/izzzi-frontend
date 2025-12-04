import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { UpdateClassRequest } from "@/types/class";
import { CreateClassResponse } from "@/types/class";

export const useUpdateClass = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<CreateClassResponse, Error, { id: string; data: UpdateClassRequest }>({
    mutationFn: ({ id, data }) => ClassService.updateClass(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      queryClient.invalidateQueries({ queryKey: ["classes", variables.id] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error updating class:", error);
      return handleApiError(error, t);
    },
  });
};
