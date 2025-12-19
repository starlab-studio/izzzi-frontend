import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService } from "@/services/subject.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useDeleteSubject = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<{ success: boolean; message?: string }, Error, string>({
    mutationFn: (id: string) => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return SubjectService.deleteSubject(id, currentOrganizationId);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["subjects"] });
      await queryClient.invalidateQueries({ queryKey: ["classes"] });
      await queryClient.refetchQueries({ queryKey: ["subjects"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error deleting subject:", error);
      return handleApiError(error, t);
    },
  });
};
