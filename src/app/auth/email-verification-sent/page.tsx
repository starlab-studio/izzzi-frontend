"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import toast from "react-hot-toast";
import images from "@/constants/images";
import { useAuthStore } from "@/store/auth.store";
import { useResendEmailVerification } from "@/hooks/auth/useResendEmailVerification";

function VerifyEmail() {
  const router = useRouter();

  const {
    fromSuccessRegister,
    setFromSuccessRegister,
    signUpEmail,
    setSignUpEmail,
  } = useAuthStore();

  const resendVerificationMutation = useResendEmailVerification({
    onSuccess: () => {
      setSignUpEmail(null);
      toast("Un nouveau lien de confirmation vous a été envoyé par mail");
    },
  });

  const handleResendEmail = () => {
    signUpEmail && resendVerificationMutation.mutate(signUpEmail);
  };

  useEffect(() => {
    if (!fromSuccessRegister) router.replace("/auth/authenticate");
  }, [fromSuccessRegister, router, setFromSuccessRegister]);

  if (!fromSuccessRegister) return null;

  return (
    <div className="min-h-screen max-w-custom-xl bg-background">
      <div className="container mx-auto flex justify-center items-center py-10 px-4 xl:px-0">
        <div className="w-full flex flex-col justify-center items-center gap-10">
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

          <Card className="w-full max-w-auth-form">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <CardTitle className="text-2xl font-bold">
                Confirmez votre inscription
              </CardTitle>
              <CardDescription className="text-base">
                Nous avons envoyé un lien de vérification à votre adresse email
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">
                  Consultez votre boîte de réception et cliquez sur le lien de
                  vérification pour activer votre compte.
                </p>

                <div className="bg-white border border-primary-light rounded-lg p-4">
                  <p className="text-sm text-content">
                    <strong>Astuce :</strong> Vérifiez également votre dossier
                    spam ou courrier indésirable si vous ne trouvez pas l'email.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <Button
                  onClick={handleResendEmail}
                  variant="outline"
                  className="w-full"
                >
                  Renvoyer l'email de vérification
                </Button>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Vous n'avez pas reçu l'email ?{" "}
                    <button
                      onClick={handleResendEmail}
                      className="text-primary hover:underline font-medium"
                    >
                      Cliquez ici pour le renvoyer
                    </button>
                  </p>
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Vous avez déjà vérifié votre compte ?
                  </p>
                  <Link href={`/auth/authenticate`}>
                    <Button variant="link" className="text-primary">
                      Se connecter
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmail;
