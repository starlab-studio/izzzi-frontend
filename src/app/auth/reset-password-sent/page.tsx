"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import images from "@/constants/images";
import { useAuthStore } from "@/store/auth.store";

const ResetPasswordSent = () => {
  const router = useRouter();

  const { fromForgotPassword, setFromForgotPassword } = useAuthStore();

  useEffect(() => {
    if (!fromForgotPassword) router.replace("/auth/authenticate");
  }, [fromForgotPassword, router, setFromForgotPassword]);

  if (!fromForgotPassword) return null;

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
          <div className="w-full max-w-auth-form bg-white border border-input flex flex-col justify-center p-2 lg:p-[48px] rounded-8px font-content">
            <h1 className="text-[18px] font-medium font-title mb-4">
              📩 Email de réinitialisation envoyé !
            </h1>

            <div className="space-y-6">
              <p className="text-quaternary-dark">
                Vérifiez votre boîte de réception (et votre dossier spam au cas
                où) ! Nous vous avons envoyé un email avec un lien pour
                réinitialiser votre mot de passe.
              </p>

              <p className="text-quaternary-dark">
                Si vous ne recevez rien, essayez à nouveau ou contactez notre
                support. 😊
              </p>

              <Link
                href={`/auth/authenticate`}
                className="w-fit flex justify-center items-center gap-6 bg-secondary-dark py-3 px-8 rounded-8px"
              >
                <span>Retour à la connexion</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ResetPasswordSent;
