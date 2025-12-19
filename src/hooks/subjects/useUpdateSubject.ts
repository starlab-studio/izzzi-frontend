import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService, UpdateSubjectRequest, CreateSubjectResponse } from "@/services/subject.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useUpdateSubject = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<CreateSubjectResponse, Error, { id: string; data: UpdateSubjectRequest }>({
    mutationFn: ({ id, data }) => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return SubjectService.updateSubject(id, currentOrganizationId, data);
    },
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({ queryKey: ["subjects"] });
      await queryClient.invalidateQueries({ queryKey: ["classes"] });
      await queryClient.refetchQueries({ queryKey: ["subjects"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error updating subject:", error);
      return handleApiError(error, t);
    },
  });
};
