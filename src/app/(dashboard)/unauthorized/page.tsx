"use client";

import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import CustomButton from "@/components/CustomButton";

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-143px)]">
      <div className="text-center max-w-md px-4">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-primary-dark/10 p-4">
            <AlertTriangle className="w-12 h-12 text-primary-dark" />
          </div>
        </div>
        
        <h1 className="text-2xl font-title text-content mb-4">
          Accès non autorisé
        </h1>
        
        <p className="text-base font-content text-content/80 mb-8">
          Vous n&apos;avez pas les permissions nécessaires pour accéder à cette page.
          Veuillez contacter votre administrateur si vous pensez qu&apos;il s&apos;agit d&apos;une erreur.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <CustomButton
            onClick={() => router.push("/dashboard")}
            className="h-14 py-5 px-[26px] rounded-lg text-base bg-secondary-dark text-black hover:brightness-90"
          >
            Retour au dashboard
            <ArrowUpRight
              direction="right"
              className="w-4 h-4"
            />
          </CustomButton>
          <CustomButton
            onClick={() => router.push("/dashboard/profile")}
            variant="outline"
            className="h-14 py-5 px-[26px] rounded-lg text-base bg-white border-input-default hover:bg-background text-content hover:text-black"
          >
            Mon profil
            <ArrowUpRight
              direction="right"
              className="w-4 h-4"
            />
          </CustomButton>
        </div>
      </div>
    </div>
  );
}

