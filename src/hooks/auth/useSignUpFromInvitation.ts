import { useMutation } from "@tanstack/react-query";

import {
  ILearningManagerSignUpData,
  AuthService,
} from "@/services/auth.service";
import { useAnalytics } from "@/hooks/useAnalytics";

export const useSignUpFromInvitation = (options?: {
  onSuccess?: () => void;
}) => {
  const analytics = useAnalytics();
  return useMutation({
    mutationFn: (data: ILearningManagerSignUpData) => {
      // Track signup started from invitation
      analytics.auth.signUpStarted("email");
      return AuthService.signupFromInvitation(data);
    },
    onSuccess: (data) => {
      // Track signup completed from invitation
      analytics.auth.signUpCompleted("email", "learning_manager");
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error signing up from invitation:", error);
    },
  });
};
