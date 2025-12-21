"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import * as z from "zod";
import icons from "@/constants/icons";
import images from "@/constants/images";
import SignUpForm from "@/components/forms/signUpForm";
import { SignUpFormDataType } from "@/components/forms/signUpForm";
import { SignInForm } from "@/components/forms/signInForm";
import { SignInFormDataType } from "@/components/forms/signInForm";

import { useSignUp } from "@/hooks/auth/useSignUp";
import { IAdminSignUpData, ISignInCreadentials } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import { useState } from "react";
import { useSignIn } from "@/hooks/auth/useSignIn";

export enum AuthTabValue {
  SIGNUP = "signup",
  SIGNIN = "signin",
}

export type AuthTab = {
  label: string;
  value: string;
};

function SignUp() {
  const router = useRouter();
  const [currentTab, setCurrentTab] = useState(AuthTabValue.SIGNIN);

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

  const { setFromSuccessRegister } = useAuthStore();

  const { mutate: signup, isPending: isSignUpPending } = useSignUp({
    setFromSuccessRegister,
    onSuccess: () => router.replace("/auth/email-verification-sent"),
  });

  const { mutate: signin, isPending: isSignInPending } = useSignIn({
    onSuccess: () => router.replace("/dashboard/classes"),
  });

  function signUpHandler(data: z.infer<SignUpFormDataType>) {
    signup(data as IAdminSignUpData);
  }

  function signInHandler(data: z.infer<SignInFormDataType>) {
    signin(data as ISignInCreadentials);
  }

  const AuthTabNav = () => {
    return (
      <div className="w-full grid grid-cols-2 rounded-8px bg-card p-1.5 border border-input-default mb-8">
        {authSwitchTabs.map((tab) => {
          const isActive = currentTab === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => setCurrentTab(tab.value as AuthTabValue)}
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
          <div className="w-full max-w-auth-form bg-white border border-input flex flex-col justify-center items-center p-4 lg:p-[48px] rounded-8px">
            <AuthTabNav />
            {currentTab === AuthTabValue.SIGNUP ? (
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

            <div className="flex flex-col gap-4 justify-center items-center mt-4">
              <span className="font-title text-lg font-bold">Ou</span>
              <div className="flex items-center gap-3 px-3 py-2.5 border border-black rounded-full text-sm font-roboto">
                <Image src={icons.Google} alt="Google icon" />
                <p>Se connecter avec Google</p>
              </div>
            </div>
            <div className="mt-10">
              <p>
                {currentTab === AuthTabValue.SIGNUP ? (
                  <>
                    Vous avez déjà un compte?{" "}
                    <button
                      onClick={() => setCurrentTab(AuthTabValue.SIGNIN)}
                      className="underline"
                    >
                      Se connecter
                    </button>
                  </>
                ) : (
                  <>
                    Vous n'avez pas de compte?{" "}
                    <button
                      onClick={() => setCurrentTab(AuthTabValue.SIGNUP)}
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

export default SignUp;
