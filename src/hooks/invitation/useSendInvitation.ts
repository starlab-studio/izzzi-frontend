import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export type SendInvitationRequest = {
  email: string;
  role: string;
};

export const useSendInvitation = (options?: { onSuccess?: () => void }) => {
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation({
    mutationFn: (data: SendInvitationRequest) => {
      if (!currentOrganizationId) {
        throw new Error("Organization ID is required");
      }
      return AuthService.sendInvitation({
        ...data,
        organizationId: currentOrganizationId,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["memberships"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error sending invitation:", error);
    },
  });
};
