import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";

import { handleApiError } from "@/utils/handleApiError.utils";
import { AuthService, ISignInCreadentials } from "@/services/auth.service";

export const useSignIn = (options?: { onSuccess?: () => void }) => {
  const t = useTranslations();

  return useMutation({
    mutationFn: (credentials: ISignInCreadentials) =>
      AuthService.signin(credentials),
    onSuccess: (data) => {
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.log("Error :", error);
      return handleApiError(error, t);
    },
  });
};
