"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";

import { useEmailVerification } from "@/hooks/auth/useEmailVerification";
import images from "@/constants/images";
import ErrorAlert from "@/components/ErrorAlert";
import { getErrorMessage, getDetailedErrors } from "@/lib/helpers/errorHandler";
import { Spinner } from "@/components/ui";

const EmailVerification = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const {
    mutate: verifyEmail,
    isPending,
    isError,
    error,
  } = useEmailVerification({
    onSuccess: () => {
      toast.success("Email vérifié avec succès");
      router.replace("/auth/authenticate");
    },
  });

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token, verifyEmail]);

  if (!token) {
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
              <ErrorAlert
                title="Token manquant"
                message="Le lien de vérification est invalide ou incomplet."
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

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
            {isPending && (
              <div className="text-center py-8">
                <p className="text-base">
                  Vérification de votre email en cours...
                </p>
              </div>
            )}
            {isError && (
              <ErrorAlert
                title="Erreur lors de la vérification"
                message={getErrorMessage(error, () => "")}
                errors={getDetailedErrors(error, () => "")}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

function EmailVerificationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen max-w-custom-xl bg-background flex items-center justify-center">
          <Spinner message="Chargement de la vérification de l'email..." />
        </div>
      }
    >
      <EmailVerification />
    </Suspense>
  );
}

export default EmailVerificationPage;
