import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { IAdminSignUpData, AuthService } from "@/services/auth.service";

export const useSignUp = () => {
  const router = useRouter();
  const t = useTranslations();

  return useMutation({
    mutationFn: (data: IAdminSignUpData) => AuthService.signup(data),
    onSuccess: (data) => {
      router.push("/verify-email");
    },
    onError: (error: AxiosError) => {
      let errorMessage = "Une erreur est survenue lors de l'inscription";
      if (error && typeof error === "object") {
        const axiosError = error as any;

        if (axiosError?.response?.data?.errors) {
          if (axiosError.response.data.errors[0].code) {
            errorMessage = t(axiosError.response.data.errors[0].code);
          } else {
            errorMessage = axiosError.response.data.errors[0].message;
          }
        }
      }

      toast.error(errorMessage);
    },
  });
};
