import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";

import { handleApiError } from "@/utils/handleApiError.utils";
import {
  ILearningManagerSignUpData,
  AuthService,
} from "@/services/auth.service";

export const useSignUpFromInvitation = (options?: {
  onSuccess?: () => void;
}) => {
  const t = useTranslations();

  return useMutation({
    mutationFn: (data: ILearningManagerSignUpData) =>
      AuthService.signupFromInvitation(data),
    onSuccess: (data) => {
      options?.onSuccess?.();
    },
    onError: (error) => {
      return handleApiError(error, t);
    },
  });
};
