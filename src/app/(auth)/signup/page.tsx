"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as z from "zod";

import icons from "@/constants/icons";
import images from "@/constants/images";
import SignUpForm from "@/components/forms/signUpForm";
import { SignUpFormDataType } from "@/components/forms/signUpForm";

export type AuthLink = {
  label: string;
  href: string;
  value: string;
};

function SignUp() {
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

  const SwitchPage = ({ links }: { links: AuthLink[] }) => {
    const pathname = usePathname();
    const active =
      links.find((l: AuthLink) => pathname?.startsWith(l.href))?.value ??
      links[0].value;

    return (
      <div className="w-full grid grid-cols-2 rounded-8px bg-card p-1.5 border border-form-border mb-8">
        {links.map((link: AuthLink) => {
          const isActive = active === link.value;
          return (
            <Link
              key={link.value}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex justify-center items-center py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-8px
                ${
                  isActive
                    ? "bg-content text-background"
                    : "bg-card text-content hover:bg-accent"
                }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    );
  };

  function onSubmit(data: z.infer<SignUpFormDataType>) {
    console.log(data);
  }

  return (
    <div className="min-h-screen max-w-custom-xl bg-background">
      <div className="container flex justify-center items-center py-10">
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
            <SignUpForm role="ADMIN" onSubmit={onSubmit} />
            <div className="flex flex-col gap-4 justify-center items-center mt-4">
              <span className="font-title text-lg font-bold">Ou</span>
              <div className="flex items-center gap-3 px-3 py-2.5 border border-black rounded-full text-sm font-roboto">
                <Image src={icons.Google} alt="Google icon" />
                <p>Se conncter avec Google</p>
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
