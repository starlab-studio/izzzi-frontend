"use client";

import Link from "next/link";
import Image from "next/image";
import * as z from "zod";

import icons from "@/constants/icons";
import images from "@/constants/images";
import { AuthLink } from "@/components/switchPage";
import SwitchPage from "@/components/switchPage";

import { SignInFormDataType } from "@/components/forms/signInForm";
import { SignInForm } from "@/components/forms/signInForm";

function SignIn() {
  const isPending = false;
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

  function onSubmit(data: z.infer<SignInFormDataType>) {
    // signup(data as IAdminSignUpData);
    console.log("Sign In Successfully");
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
            <SignInForm onSubmit={onSubmit} isLoading={isPending} />
            <div className="flex flex-col gap-4 justify-center items-center mt-4">
              <span className="font-title text-lg font-bold">Ou</span>
              <div className="flex items-center gap-3 px-3 py-2.5 border border-black rounded-full text-sm font-roboto">
                <Image src={icons.Google} alt="Google icon" />
                <p>Se connecter avec Google</p>
              </div>
            </div>
            <div className="mt-10">
              <p>
                Pas encore de compte?{" "}
                <Link href="/signup" className="underline">
                  Inscription
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
