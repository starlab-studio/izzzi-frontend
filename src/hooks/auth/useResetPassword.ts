import { useMutation } from "@tanstack/react-query";

import { AuthService, IResetPasswordPayload } from "@/services/auth.service";

export const useResetPassword = (options?: { onSuccess: () => void }) => {
  return useMutation<boolean, Error, IResetPasswordPayload>({
    mutationFn: (data) => AuthService.resetPassword(data),
    onSuccess: (data) => {
      options?.onSuccess?.();
    },
  });
};
