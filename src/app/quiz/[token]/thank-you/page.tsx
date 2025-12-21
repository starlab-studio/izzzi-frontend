"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import images from "@/constants/images";

export default function QuizThankYouPage() {
  const params = useParams();
  const accessToken = params?.token as string;

  return (
    <div className="min-h-screen bg-background py-[100px] px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-[80px] items-start">
          <div className="w-full lg:w-auto flex-shrink-0">
            <div className="flex flex-col gap-[40px] items-start">
              <div className="h-[62px] w-[130px] relative">
                <Image
                  src={images.LogoHeader}
                  alt="Logo IZZZI"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <p className="text-base font-content text-content w-full lg:w-[415px] whitespace-pre-wrap">
                Soit sincère, sinon ça ne sert à rien.
                {"\n\n"}
                C'est grâce à vos retours que nous pouvons améliorer les interventions et coller
                le plus possible à vos attentes.
              </p>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="bg-white border border-input-normal rounded-[8px] p-10 md:p-20 flex flex-col gap-[60px] items-center text-center">
              <div className="w-20 h-20 bg-primary-dark/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-primary-dark" />
              </div>

              <div className="flex flex-col gap-4">
                <h1 className="font-title text-[32px] text-content leading-tight">
                  Merci pour votre retour !
                </h1>
                <p className="text-base font-content text-content/80 max-w-md mx-auto">
                  Votre réponse a été enregistrée avec succès. C'est grâce à vos retours que nous pouvons améliorer les interventions et coller le plus possible à vos attentes.
                </p>
              </div>

              <div className="pt-8 border-t border-input-normal w-full">
                <p className="text-xs font-content text-content/60">
                  Ce formulaire est diffusé par <span className="font-bold">Izzzi</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

