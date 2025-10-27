import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { handleApiError } from "@/utils/handleApiError.utils";
import { IAdminSignUpData, AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export const useSignUp = () => {
  const router = useRouter();
  const t = useTranslations();

  return useMutation({
    mutationFn: (data: IAdminSignUpData) => AuthService.signup(data),
    onSuccess: (data) => {
      const { setFromSuccessRegister } = useAuthStore();
      setFromSuccessRegister(true);
      router.push("/verify-email");
    },
    onError: (error) => handleApiError(error, t),
  });
};
