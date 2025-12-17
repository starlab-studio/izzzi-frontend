import { useMutation } from "@tanstack/react-query";

import { AuthService } from "@/services/auth.service";

export const useResendEmailVerification = (options?: {
  onSuccess: () => void;
}) => {
  return useMutation<boolean, Error, string>({
    mutationFn: (email) => AuthService.resendEmailVerificationLink(email),
    onSuccess: (data) => {
      options?.onSuccess?.();
    },
  });
};
