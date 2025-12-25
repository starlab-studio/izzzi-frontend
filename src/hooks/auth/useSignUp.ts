import { useMutation } from "@tanstack/react-query";

import { IAdminSignUpData, AuthService } from "@/services/auth.service";

export const useSignUp = (options?: {
  setFromSuccessRegister?: (isFromSuccess: boolean) => void;
  onSuccess?: () => void;
}) => {
  return useMutation({
    mutationFn: (data: IAdminSignUpData) => AuthService.signup(data),
    onSuccess: (data) => {
      options?.setFromSuccessRegister?.(true);
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error signing up:", error);
    },
  });
};
