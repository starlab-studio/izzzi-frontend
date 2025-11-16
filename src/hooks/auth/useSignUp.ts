import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";

import { handleApiError } from "@/utils/handleApiError.utils";
import { IAdminSignUpData, AuthService } from "@/services/auth.service";

export const useSignUp = (options?: {
  setFromSuccessRegister?: (isFromSuccess: boolean) => void;
  onSuccess?: () => void;
}) => {
  const t = useTranslations();

  return useMutation({
    mutationFn: (data: IAdminSignUpData) => AuthService.signup(data),
    onSuccess: (data) => {
      options?.setFromSuccessRegister?.(true);
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.log("ERRRORR ", error);
      return handleApiError(error, t);
    },
  });
};
