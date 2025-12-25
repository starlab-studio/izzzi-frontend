import { useMutation } from "@tanstack/react-query";

import { ClassService, ExportClassResponse } from "@/services/class.service";

export const useExportClass = (options?: {
  onSuccess?: (data: ExportClassResponse) => void;
}) => {
  return useMutation<ExportClassResponse, Error, string>({
    mutationFn: (id: string) => ClassService.exportClass(id),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      console.error("Error exporting class:", error);
      console.error("Error:", error);
    },
  });
};
