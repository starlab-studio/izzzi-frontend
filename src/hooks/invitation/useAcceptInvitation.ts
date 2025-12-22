import { useMutation } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.service";

export const useAcceptInvitation = (options?: { onSuccess?: () => void }) => {
  return useMutation({
    mutationFn: (token: string) => AuthService.acceptInvitation(token),
    onSuccess: () => {
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error accepting invitation:", error);
    },
  });
};
