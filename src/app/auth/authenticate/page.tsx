"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import * as z from "zod";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { AuthLink } from "@/components/switchPage";
import SwitchPage from "@/components/switchPage";
import SignUpForm from "@/components/forms/signUpForm";
import { SignUpFormDataType } from "@/components/forms/signUpForm";

import { useSignUp } from "@/hooks/auth/useSignUp";
import { IAdminSignUpData } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

function SignUp() {
  const router = useRouter();

  const authSwitchLinks: AuthLink[] = [
    {
      label: "Se connecter",
      href: "/signin",
      value: "signin",
    },
    {
      label: "S'inscrire",
      href: "/signup",
      value: "signup",
    },
  ];

  const { setFromSuccessRegister } = useAuthStore();

  const { mutate: signup, isPending } = useSignUp({
    setFromSuccessRegister,
    onSuccess: () => router.replace("/auth/email-verification-sent"),
  });

  function onSubmit(data: z.infer<SignUpFormDataType>) {
    signup(data as IAdminSignUpData);
  }

  return (
    <div className="min-h-screen max-w-custom-xl bg-background">
      <div className="container mx-auto flex justify-center items-center py-10">
        <div className="w-full flex flex-col justify-center items-center gap-10">
          <Image
            src={images.LogoHeader}
            alt="Logo de IZZZI"
            className="text-content"
            width={112}
            height={53}
            priority
          />
          <div className="w-full max-w-auth-form bg-white border border-input flex flex-col justify-center items-center p-4 lg:p-[48px] rounded-8px">
            <SwitchPage links={authSwitchLinks} />
            <SignUpForm
              role="ADMIN"
              onSubmit={onSubmit}
              isLoading={isPending}
            />
            <div className="flex flex-col gap-4 justify-center items-center mt-4">
              <span className="font-title text-lg font-bold">Ou</span>
              <div className="flex items-center gap-3 px-3 py-2.5 border border-black rounded-full text-sm font-roboto">
                <Image src={icons.Google} alt="Google icon" />
                <p>Se connecter avec Google</p>
              </div>
            </div>
            <div className="mt-10">
              <p>
                Vous avez déjà un compte?{" "}
                <Link href="/signin" className="underline">
                  Se connecter
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
