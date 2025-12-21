import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ClassService } from "@/services/class.service";
import { CreateClassResponse } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useArchiveClass = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<CreateClassResponse, Error, string>({
    mutationFn: (classId: string) => {
      if (!currentOrganizationId) {
        throw new Error("No organization selected");
      }
      return ClassService.archiveClass(classId, currentOrganizationId);
    },
    onSuccess: (_, classId) => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error archiving class:", error);
      return handleApiError(error, t);
    },
  });
};
