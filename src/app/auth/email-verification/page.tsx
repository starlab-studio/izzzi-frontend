"use client";

import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useEmailVerification } from "@/hooks/auth/useEmailVerification";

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
    onSuccess: () => router.replace("/auth/authenticate"),
  });

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token, verifyEmail]);

  if (!token) {
    return (
      <div className="min-h-screen max-w-custom-xl bg-background">
        <div className="container mx-auto flex justify-center items-center py-10">
          <p className="text-red-500">Token de vérification manquant</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-custom-xl bg-background">
      <div className="container mx-auto flex justify-center items-center py-10">
        {isPending && <p>Vérification de votre email en cours...</p>}
        {isError && (
          <p className="text-red-500">
            Erreur lors de la vérification : {error?.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default EmailVerification;
