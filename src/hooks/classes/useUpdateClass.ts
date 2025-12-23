import { useMutation, useQueryClient } from "@tanstack/react-query";

import { ClassService } from "@/services/class.service";
import { UpdateClassRequest } from "@/types/class";
import { CreateClassResponse } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useUpdateClass = (options?: {
  onSuccess?: () => void;
}) => {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<CreateClassResponse, Error, { id: string; data: UpdateClassRequest }>({
    mutationFn: ({ id, data }) => {
      if (!currentOrganizationId) {
        throw new Error("No organization selected");
      }
      return ClassService.updateClass(id, currentOrganizationId, data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      queryClient.invalidateQueries({ queryKey: ["class", variables.id] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error updating class:", error);
      console.error("Error:", error);
    },
  });
};
