import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService, ArchiveClassResponse } from "@/services/class.service";

export const useArchiveClass = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<ArchiveClassResponse, Error, string>({
    mutationFn: (id: string) => ClassService.archiveClass(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      queryClient.invalidateQueries({ queryKey: ["classes", "archived"] });
      queryClient.invalidateQueries({ queryKey: ["classes", id] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error archiving class:", error);
      return handleApiError(error, t);
    },
  });
};
