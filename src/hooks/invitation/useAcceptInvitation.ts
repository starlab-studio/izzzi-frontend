import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";
import { handleApiError } from "@/utils/handleApiError.utils";
import { AuthService } from "@/services/auth.service";

export const useAcceptInvitation = (options?: { onSuccess?: () => void }) => {
  const t = useTranslations();

  return useMutation({
    mutationFn: (token: string) => AuthService.acceptInvitation(token),
    onSuccess: () => {
      options?.onSuccess?.();
    },
    onError: (error) => {
      return handleApiError(error, t);
    },
  });
};
