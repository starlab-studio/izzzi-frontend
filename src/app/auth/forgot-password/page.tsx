"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import images from "@/constants/images";
import { getErrorMessage, getDetailedErrors } from "@/lib/helpers/errorHandler";
import ErrorAlert from "@/components/ErrorAlert";
import { ForgotPasswordFormDataType } from "@/components/forms/schemas/forgotPasswordSchema";
import { ForgotPasswordForm } from "@/components/forms/forgotPasswordForm";
import { useForgotPassword } from "@/hooks/auth/useForgotPassword";
import { useAuthStore } from "@/store/auth.store";
import Link from "next/link";

const ForgotPassword = () => {
  const router = useRouter();

  const { setFromForgotPassword } = useAuthStore();

  const forgotPasswordMutation = useForgotPassword({
    onSuccess: () => {
      toast.success("Email de réinitialisation envoyé avec succès");
      setFromForgotPassword(true);
      router.push("/auth/reset-password-sent");
    },
  });

  const handleSubmit = (data: ForgotPasswordFormDataType) => {
    forgotPasswordMutation.mutate(data.email);
  };

  return (
    <div className="min-h-screen max-w-custom-xl bg-background">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="w-full min-h-screen flex flex-col justify-center items-center gap-10">
          <Link href={`/`}>
            <Image
              src={images.LogoHeader}
              alt="Logo de IZZZI"
              className="text-content"
              width={112}
              height={53}
              priority
            />
          </Link>
          <div className="w-full max-w-auth-form bg-white border border-input flex flex-col justify-center p-2 lg:p-[48px] rounded-8px">
            <h1 className="text-xl font-medium font-title mb-4">
              Mot de passe oublié
            </h1>

            <p className="text-base mb-3">Saisissez votre adresse email</p>

            <ErrorAlert
              title="Erreur"
              message={
                forgotPasswordMutation.error
                  ? getErrorMessage(forgotPasswordMutation.error, () => "")
                  : null
              }
              errors={
                forgotPasswordMutation.error
                  ? getDetailedErrors(forgotPasswordMutation.error, () => "")
                  : null
              }
            />
            <ForgotPasswordForm
              onSubmit={handleSubmit}
              isLoading={forgotPasswordMutation.isPending}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default ForgotPassword;
