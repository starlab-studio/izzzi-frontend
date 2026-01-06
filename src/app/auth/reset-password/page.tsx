"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";

import images from "@/constants/images";
import { getErrorMessage, getDetailedErrors } from "@/lib/helpers/errorHandler";
import ErrorAlert from "@/components/ErrorAlert";
import { ResetPasswordForm } from "@/components/forms/resetPasswordForm";
import { useResetPassword } from "@/hooks/auth/useResetPassword";
import { ResetPasswordFormDataType } from "@/components/forms/schemas/resetPasswordSchema";
import { Spinner } from "@/components/ui";

const ResetPasswordContent = () => {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token") as string;

  const resetPasswordMutation = useResetPassword({
    onSuccess: () => {
      toast.success("Mot de passe réinitialisé avec succès");
      router.replace("/auth/authenticate");
    },
  });

  useEffect(() => {
    if (!token) {
      router.replace("/auth/forgot-password");
    }
  }, [token, router]);

  if (!token) {
    return (
      <main>
        <div className="container mx-auto px-4 xl:px-0 min-h-screen flex justify-center items-center py-12">
          <div className="w-full max-w-auth-form">
            <div className="p-6 lg:p-10 border border-destructive bg-destructive/10">
              <p className="text-center text-destructive">
                Lien invalide ou expiré. Vous allez être redirigé...
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const handleSubmit = (data: ResetPasswordFormDataType) => {
    resetPasswordMutation.mutate({ newPassword: data.password, token });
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
          <div className="w-full max-w-auth-form bg-white border border-input flex flex-col justify-center p-4 lg:p-[48px] rounded-8px">
            <h1 className="text-xl font-medium font-title mb-4">
              Définir un nouveau mot de passe
            </h1>

            <ErrorAlert
              title="Erreur lors de la réinitialisation du mot de passe"
              message={
                resetPasswordMutation.error
                  ? getErrorMessage(resetPasswordMutation.error, () => "")
                  : null
              }
              errors={
                resetPasswordMutation.error
                  ? getDetailedErrors(resetPasswordMutation.error, () => "")
                  : null
              }
            />

            <ResetPasswordForm
              onSubmit={handleSubmit}
              isLoading={resetPasswordMutation.isPending}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const ResetPassword = () => {
  return (
    <Suspense
      fallback={
        <main>
          <div className="container mx-auto px-4 xl:px-0 min-h-screen flex justify-center items-center py-12">
            <div className="w-full max-w-auth-form">
              <Spinner message="Chargement de la réinitialisation du mot de passe..." />
            </div>
          </div>
        </main>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
};

export default ResetPassword;
