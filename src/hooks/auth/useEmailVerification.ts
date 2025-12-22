import { useMutation } from "@tanstack/react-query";

import { AuthService } from "@/services/auth.service";

export const useEmailVerification = (options?: { onSuccess?: () => void }) => {
  return useMutation({
    mutationFn: (token: string) => AuthService.verifyEmail(token),
    onSuccess: (data) => {
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error verifying email:", error);
    },
  });
};
