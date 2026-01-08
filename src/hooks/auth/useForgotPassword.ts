import { useMutation } from "@tanstack/react-query";

import { AuthService } from "@/services/auth.service";
import { useAnalytics } from "@/hooks/useAnalytics";

export const useForgotPassword = (options?: { onSuccess: () => void }) => {
  const analytics = useAnalytics();
  return useMutation<boolean, Error, string>({
    mutationFn: (email) => AuthService.forgotPassword(email),
    onSuccess: (data) => {
      // Track password reset requested
      analytics.auth.passwordResetRequested();
      options?.onSuccess?.();
    },
  });
};
