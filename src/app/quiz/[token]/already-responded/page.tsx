"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import images from "@/constants/images";

export default function QuizAlreadyRespondedPage() {
  const params = useParams();
  const accessToken = params?.token as string;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-[100px] px-4">
      <div className="max-w-[600px] mx-auto w-full">
        <div className="flex flex-col items-center gap-8 text-center">
          {/* Logo */}
          <div className="h-[62px] w-[130px] relative mb-4">
            <Image
              src={images.LogoHeader}
              alt="Logo IZZZI"
              fill
              className="object-contain"
              priority
            />
          </div>

          <div className="w-20 h-20 bg-primary-dark/10 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-primary-dark" />
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="font-title text-[32px] text-content leading-tight">
              Merci pour votre participation !
            </h1>
            <p className="text-base font-content text-content/80 max-w-md mx-auto">
              Vous avez déjà répondu à ce formulaire. Nous avons bien reçu votre retour et nous vous en remercions.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-input-normal w-full">
            <p className="text-xs font-content text-content/60">
              Ce formulaire est diffusé par <span className="font-bold">Izzzi</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

