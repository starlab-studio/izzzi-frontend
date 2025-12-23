import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.service";

export const useAcceptInvitation = (options?: { onSuccess?: () => void }) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (token: string) => AuthService.acceptInvitation(token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-memberships"] });
      queryClient.invalidateQueries({ queryKey: ["current-user"] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error accepting invitation:", error);
    },
  });
};
