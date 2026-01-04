import { useMutation } from "@tanstack/react-query";

import { IAdminSignUpData, AuthService } from "@/services/auth.service";
import { useAnalytics } from "@/hooks/useAnalytics";

export const useSignUp = (options?: {
  setFromSuccessRegister?: (isFromSuccess: boolean) => void;
  onSuccess?: () => void;
}) => {
  const analytics = useAnalytics();
  return useMutation({
    mutationFn: (data: IAdminSignUpData) => {
      // Track signup started
      analytics.auth.signUpStarted("email");
      return AuthService.signup(data);
    },
    onSuccess: (data) => {
      // Track signup completed
      analytics.auth.signUpCompleted("email", "admin");
      options?.setFromSuccessRegister?.(true);
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error signing up:", error);
    },
  });
};
