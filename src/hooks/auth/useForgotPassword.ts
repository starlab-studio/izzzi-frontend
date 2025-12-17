import { useMutation } from "@tanstack/react-query";

import { AuthService } from "@/services/auth.service";

export const useForgotPassword = (options?: { onSuccess: () => void }) => {
  return useMutation<boolean, Error, string>({
    mutationFn: (email) => AuthService.forgotPassword(email),
    onSuccess: (data) => {
      options?.onSuccess?.();
    },
  });
};
