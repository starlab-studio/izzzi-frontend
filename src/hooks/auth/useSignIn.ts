import { useMutation } from "@tanstack/react-query";

import { AuthService, ISignInCreadentials } from "@/services/auth.service";

export const useSignIn = (options?: { onSuccess?: () => void }) => {
  return useMutation({
    mutationFn: (credentials: ISignInCreadentials) =>
      AuthService.signin(credentials),
    onSuccess: (data) => {
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error signing in:", error);
    },
  });
};
