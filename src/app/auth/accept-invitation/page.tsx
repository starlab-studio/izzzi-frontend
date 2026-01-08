"use client";

import { Suspense, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";

import images from "@/constants/images";
import { useAuthStore } from "@/store/auth.store";
import { useUserStore } from "@/store/user.store";
import { useValidateInvitation } from "@/hooks/invitation/useValidateInvitation";
import { useAcceptInvitation } from "@/hooks/invitation/useAcceptInvitation";
import { Spinner } from "@/components/ui";

const AcceptInvitationContent = () => {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");
  const hasProcessed = useRef(false);

  const { user } = useUserStore();
  const { setInvitationToken, setInvitationEmail } = useAuthStore();

  const {
    data: validationData,
    isLoading: isValidating,
    error: validationError,
  } = useValidateInvitation(token);

  const acceptInvitationMutation = useAcceptInvitation({
    onSuccess: () => {
      toast.success("Invitation acceptée avec succès");
      window.location.href = "/classes";
    },
  });

  useEffect(() => {
    if (hasProcessed.current) return;

    if (!token) {
      router.replace("/auth/authenticate");
      return;
    }

    setInvitationToken(token);

    if (validationData) {
      hasProcessed.current = true;

      const { userExists, invitationEmail } = validationData;

      if (userExists) {
        if (user && user.email === invitationEmail) {
          acceptInvitationMutation.mutate(token);
        } else {
          setInvitationEmail(invitationEmail || null);
          router.replace(
            `/auth/authenticate?tab=signin&invitation=true&token=${token}`
          );
        }
      } else {
        setInvitationEmail(invitationEmail || null);
        router.replace(
          `/auth/authenticate?tab=signup&invitation=true&token=${token}`
        );
      }
    }
  }, [token, validationData, user]);

  if (!token) {
    return null;
  }

  if (isValidating) {
    return (
      <div className="min-h-screen max-w-custom-xl bg-background">
        <div className="container mx-auto">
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
              <p className="text-center">Validation de l'invitation...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (validationError) {
    return (
      <div className="min-h-screen max-w-custom-xl bg-background">
        <div className="container mx-auto">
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
            <div className="w-full max-w-auth-form bg-white border border-input flex flex-col justify-center items-center p-2 lg:p-[48px] rounded-8px">
              <div className="w-full flex flex-col items-center gap-6 text-center">
                <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-destructive"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h1 className="text-xl font-medium font-title">
                    Lien d'invitation expiré
                  </h1>
                  <p className="text-base text-content/70">
                    Ce lien d'invitation n'est plus valide. Il a peut-être
                    expiré ou a déjà été utilisé.
                  </p>
                </div>
                <Link
                  href="/auth/authenticate"
                  className="mt-4 px-6 py-3 bg-secondary-dark text-black rounded-8px font-medium hover:opacity-90 transition-opacity"
                >
                  Aller à la page de connexion
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

const AcceptInvitation = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen max-w-custom-xl bg-background">
          <div className="container mx-auto">
            <div className="w-full min-h-screen flex flex-col justify-center items-center gap-10">
              <Spinner message="Chargement de l'invitation..." />
            </div>
          </div>
        </div>
      }
    >
      <AcceptInvitationContent />
    </Suspense>
  );
};

export default AcceptInvitation;
