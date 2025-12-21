import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { CreateClassRequest, CreateClassResponse } from "@/types/class";

export const useCreateClass = (options?: {
  onSuccess?: (response: CreateClassResponse) => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();

  return useMutation<CreateClassResponse, Error, { data: CreateClassRequest; organizationId: string }>({
    mutationFn: ({ data, organizationId }: { data: CreateClassRequest; organizationId: string }) => {
      if (!organizationId) {
        throw new Error("Aucune organisation sélectionnée");
      }
      return ClassService.createClass(data, organizationId.toString());
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      options?.onSuccess?.(response);
    },
    onError: (error) => {
      console.error("Error creating class:", error);
      return handleApiError(error, t);
    },
  });
};
