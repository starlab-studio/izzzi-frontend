import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService, ExportClassResponse } from "@/services/class.service";

export const useExportClass = (options?: {
  onSuccess?: (data: ExportClassResponse) => void;
}) => {
  const t = useTranslations();

  return useMutation<ExportClassResponse, Error, string>({
    mutationFn: (id: string) => ClassService.exportClass(id),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      console.error("Error exporting class:", error);
      return handleApiError(error, t);
    },
  });
};
