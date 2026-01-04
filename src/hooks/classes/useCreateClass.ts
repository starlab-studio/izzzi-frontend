import { useMutation, useQueryClient } from "@tanstack/react-query";

import { ClassService } from "@/services/class.service";
import { CreateClassRequest, CreateClassResponse } from "@/types/class";
import { useAnalytics } from "@/hooks/useAnalytics";

export const useCreateClass = (options?: {
  onSuccess?: (response: CreateClassResponse) => void;
}) => {
  const queryClient = useQueryClient();
  const analytics = useAnalytics();

  return useMutation<
    CreateClassResponse,
    Error,
    { data: CreateClassRequest; organizationId: string }
  >({
    mutationFn: ({
      data,
      organizationId,
    }: {
      data: CreateClassRequest;
      organizationId: string;
    }) => {
      if (!organizationId) {
        throw new Error("Aucune organisation sélectionnée");
      }
      return ClassService.createClass(data, organizationId.toString());
    },
    onSuccess: (response, variables) => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      // Track class created
      if (response.success && response.data) {
        analytics.organization.classCreated(
          String(response.data.id),
          variables.data.studentCount || 0
        );
      }
      options?.onSuccess?.(response);
    },
    onError: (error) => {
      console.error("Error creating class:", error);
    },
  });
};
