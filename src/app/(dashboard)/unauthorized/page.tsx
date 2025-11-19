"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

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
          <Button
            onClick={() => router.push("/dashboard")}
            className="bg-secondary-dark hover:bg-secondary-dark/90"
          >
            Retour au dashboard
          </Button>
          <Button
            onClick={() => router.push("/dashboard/profile")}
            variant="outline"
          >
            Mon profil
          </Button>
        </div>
      </div>
    </div>
  );
}

