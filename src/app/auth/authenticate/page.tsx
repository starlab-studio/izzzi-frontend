"use client";

import { Suspense, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";

import * as z from "zod";
import icons from "@/constants/icons";
import images from "@/constants/images";
import SignUpForm from "@/components/forms/signUpForm";
import { SignUpFormDataType } from "@/components/forms/signUpForm";
import { SignInForm } from "@/components/forms/signInForm";
import { SignInFormDataType } from "@/components/forms/signInForm";
import ErrorAlert from "@/components/ErrorAlert";
import { getErrorMessage, getDetailedErrors } from "@/lib/helpers/errorHandler";

import { useSignUp } from "@/hooks/auth/useSignUp";
import { useSignUpFromInvitation } from "@/hooks/auth/useSignUpFromInvitation";
import { useAcceptInvitation } from "@/hooks/invitation/useAcceptInvitation";
import { IAdminSignUpData, ISignInCreadentials } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import { useState } from "react";
import { useSignIn } from "@/hooks/auth/useSignIn";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { useGoogleAuth } from "@/hooks/auth/useGoogleAuth";
import { useAnalytics } from "@/hooks/useAnalytics";
import { Spinner } from "@/components/ui";
import { UserService } from "@/services/user.service";

enum AuthTabValue {
  SIGNUP = "signup",
  SIGNIN = "signin",
}

type AuthTab = {
  label: string;
  value: string;
};

function SignUp() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations();
  const queryClient = useQueryClient();
  const isInvitationFlow = searchParams.get("invitation") === "true";

  // Vérifier si l'utilisateur est déjà connecté et rediriger si c'est le cas
  const { data: currentUser, isLoading: isCheckingAuth } = useQuery({
    queryKey: ["current-user-auth-check"],
    queryFn: () => UserService.getCurrentUser(),
    retry: false,
    staleTime: 0,
  });

  useEffect(() => {
    if (!isCheckingAuth && currentUser) {
      if (currentUser.role === "SUPER_ADMIN") {
        router.replace("/super-admin");
      } else {
        router.replace("/classes");
      }
    }
  }, [currentUser, isCheckingAuth, router]);

  const [currentTab, setCurrentTab] = useState<AuthTabValue>(() => {
    try {
      const tab = searchParams?.get("tab");
      if (tab === "signup") return AuthTabValue.SIGNUP;
      if (tab === "signin") return AuthTabValue.SIGNIN;
      return AuthTabValue.SIGNIN;
    } catch {
      return AuthTabValue.SIGNIN;
    }
  });

  const {
    invitationToken,
    invitationEmail,
    setInvitationToken,
    setInvitationEmail,
  } = useAuthStore();
  const acceptInvitationMutation = useAcceptInvitation({
    onSuccess: () => {
      toast.success("Bienvenue ! Invitation acceptée avec succès");
      setInvitationToken(null);
      setInvitationEmail(null);
      window.location.href = "/classes";
    },
  });

  const authSwitchTabs: AuthTab[] = [
    {
      label: "Se connecter",
      value: "signin",
    },
    {
      label: "S'inscrire",
      value: "signup",
    },
  ];

  useEffect(() => {
    const tokenFromUrl = searchParams?.get("token");
    if (tokenFromUrl && !invitationToken) {
      setInvitationToken(tokenFromUrl);
    }
  }, [searchParams, invitationToken, setInvitationToken]);

  useEffect(() => {
    const tab = searchParams?.get("tab");
    if (tab === "signup") {
      setCurrentTab(AuthTabValue.SIGNUP);
    } else if (tab === "signin") {
      setCurrentTab(AuthTabValue.SIGNIN);
    }
  }, [searchParams]);

  const { setFromSuccessRegister } = useAuthStore();

  const {
    mutate: signup,
    isPending: isSignUpPending,
    error: signUpError,
  } = useSignUp({
    setFromSuccessRegister,
    onSuccess: () => {
      toast.success("Compte créé avec succès");
      router.replace("/auth/email-verification-sent");
    },
  });

  const {
    mutate: signUpFromInvitation,
    isPending: isSignUpFromInvitationPending,
    error: signUpFromInvitationError,
  } = useSignUpFromInvitation({
    onSuccess: () => {
      toast.success(
        "Compte créé avec succès. Vous pouvez maintenant vous connecter."
      );
      setInvitationToken(null);
      setInvitationEmail(null);
      window.location.href = "/auth/authenticate?tab=signin";
    },
  });

  const {
    mutate: signin,
    isPending: isSignInPending,
    error: signInError,
  } = useSignIn({
    onSuccess: async () => {
      toast.success("Connexion réussie");
      if (invitationToken) {
        acceptInvitationMutation.mutate(invitationToken);
      } else {
        try {
          const { UserService } = await import("@/services/user.service");
          const user = await queryClient.fetchQuery({
            queryKey: ["current-user"],
            queryFn: () => UserService.getCurrentUser(),
            staleTime: 0,
          });

          if (user.role === "SUPER_ADMIN") {
            router.replace("/super-admin");
          } else {
            router.replace("/classes");
          }
        } catch (error) {
          router.replace("/classes");
        }
      }
    },
  });

  const { initiateGoogleAuth } = useGoogleAuth();
  const analytics = useAnalytics();

  function signUpHandler(data: z.infer<SignUpFormDataType>) {
    signup(data as IAdminSignUpData);
  }

  function signInHandler(data: z.infer<SignInFormDataType>) {
    signin(data as ISignInCreadentials);
  }

  function signUpFromInvitationHandler(data: z.infer<SignUpFormDataType>) {
    if (!invitationToken) {
      console.error("Invitation token is missing");
      return;
    }
    signUpFromInvitation({
      ...(data as IAdminSignUpData),
      token: invitationToken,
    });
  }

  const handleTabChange = (newTab: AuthTabValue) => {
    setCurrentTab(newTab);
    const params = new URLSearchParams(searchParams?.toString());
    params.set("tab", newTab);
    router.replace(`/auth/authenticate?${params.toString()}`);
  };

  const AuthTabNav = () => {
    return (
      <div className="w-full grid grid-cols-2 rounded-8px bg-card p-1.5 border border-input-default mb-8">
        {authSwitchTabs.map((tab) => {
          const isActive = currentTab === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => handleTabChange(tab.value as AuthTabValue)}
              aria-current={isActive ? "page" : undefined}
              className={`flex justify-center items-center py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-8px
                ${
                  isActive
                    ? "bg-content text-background"
                    : "bg-card text-content hover:bg-accent"
                }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    );
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner message="Vérification de l'authentification..." />
      </div>
    );
  }

  if (currentUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner message="Redirection..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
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
          <div className="w-full max-w-auth-form bg-white border border-input flex flex-col justify-center items-center p-4 lg:p-[48px] rounded-8px">
            <AuthTabNav />

            {currentTab === AuthTabValue.SIGNUP &&
              (signUpError || signUpFromInvitationError) && (
                <ErrorAlert
                  title="Erreur lors de l'inscription"
                  message={getErrorMessage(
                    signUpError || signUpFromInvitationError,
                    t
                  )}
                  errors={getDetailedErrors(
                    signUpError || signUpFromInvitationError,
                    t
                  )}
                  className="w-full mb-4"
                />
              )}

            {currentTab === AuthTabValue.SIGNIN && signInError && (
              <ErrorAlert
                title="Erreur lors de la connexion"
                message={getErrorMessage(signInError, t)}
                errors={getDetailedErrors(signInError, t)}
                className="w-full mb-4"
              />
            )}

            {currentTab === AuthTabValue.SIGNUP && isInvitationFlow ? (
              <SignUpForm
                role="MEMBER"
                onSubmit={signUpFromInvitationHandler}
                isLoading={isSignUpFromInvitationPending}
                defaultEmail={invitationEmail || undefined}
              />
            ) : currentTab === AuthTabValue.SIGNUP ? (
              <SignUpForm
                role="ADMIN"
                onSubmit={signUpHandler}
                isLoading={isSignUpPending}
              />
            ) : (
              <SignInForm
                onSubmit={signInHandler}
                isLoading={isSignInPending}
              />
            )}

            {!isInvitationFlow && (
              <div className="flex flex-col gap-4 justify-center items-center mt-4">
                <span className="font-title text-lg font-bold">Ou</span>
                <button
                  type="button"
                  onClick={() => {
                    analytics.auth.signUpStarted("google");
                    initiateGoogleAuth();
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 border border-black rounded-full text-sm font-roboto cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <Image src={icons.Google} alt="Google icon" />
                  <p>Se connecter avec Google</p>
                </button>
              </div>
            )}
            <div className="mt-10">
              <p>
                {currentTab === AuthTabValue.SIGNUP ? (
                  <>
                    Vous avez déjà un compte?{" "}
                    <button
                      onClick={() => handleTabChange(AuthTabValue.SIGNIN)}
                      className="underline"
                    >
                      Se connecter
                    </button>
                  </>
                ) : (
                  <>
                    Vous n'avez pas de compte?{" "}
                    <button
                      onClick={() => handleTabChange(AuthTabValue.SIGNUP)}
                      className="underline"
                    >
                      S'inscrire
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthenticatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen max-w-custom-xl bg-background flex items-center justify-center">
          <Spinner message="Chargement de la page d'authentification..." />
        </div>
      }
    >
      <SignUp />
    </Suspense>
  );
}

export default AuthenticatePage;
