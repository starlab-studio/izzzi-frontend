import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { CreateClassRequest, CreateClassResponse } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useCreateClass = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { currentOrganization, currentOrganizationId } = useCurrentOrganization();

  return useMutation<CreateClassResponse, Error, CreateClassRequest>({
    mutationFn: (data: CreateClassRequest) => {
      if (!currentOrganizationId) {
        throw new Error("Aucune organisation sélectionnée");
      }
      return ClassService.createClass(data, currentOrganizationId.toString());
    },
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
