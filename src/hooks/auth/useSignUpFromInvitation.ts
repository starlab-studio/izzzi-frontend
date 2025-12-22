import { useMutation } from "@tanstack/react-query";

import {
  ILearningManagerSignUpData,
  AuthService,
} from "@/services/auth.service";

export const useSignUpFromInvitation = (options?: {
  onSuccess?: () => void;
}) => {
  return useMutation({
    mutationFn: (data: ILearningManagerSignUpData) =>
      AuthService.signupFromInvitation(data),
    onSuccess: (data) => {
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error signing up from invitation:", error);
    },
  });
};
