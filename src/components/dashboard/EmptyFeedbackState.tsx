"use client";

import * as React from "react";
import { MoveUpRight } from "lucide-react";
import CustomButton from "@/components/CustomButton";
import { useRouter } from "next/navigation";

interface EmptyFeedbackStateProps {
  onCreateSubject: () => void;
  onCreateClass: () => void;
  isSearchResult?: boolean;
}

export function EmptyFeedbackState({
  onCreateSubject,
  onCreateClass,
  isSearchResult = false,
}: EmptyFeedbackStateProps) {
  const router = useRouter();
  if (isSearchResult) {
    return (
      <div className="bg-white rounded-lg border border-input-normal p-12 text-center">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-title text-content mb-2">
            Aucune matière trouvée pour cette recherche
          </h2>
          <p className="text-sm text-muted-foreground font-content">
            Essayez avec d'autres mots-clés ou vérifiez l'orthographe.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-8">
      <div className="flex flex-col items-center gap-6 max-w-[452px] text-center">
        <h2 className="font-title text-[32px] text-content leading-tight">
          Vous n'avez pas encore de retours
        </h2>
        <p className="text-base font-content text-content leading-normal">
          Pour obtenir des retours, commencez par créer une classe, puis ajoutez des matières
          afin de générer un formulaire.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <CustomButton
          onClick={() => router.push("/classes")}
          className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-5 h-auto flex items-center gap-[29px]"
        >
          Je retourne sur mes classes
          <MoveUpRight className="w-4 h-4" />
        </CustomButton>
        <CustomButton
          onClick={onCreateClass}
          variant="outline"
          className="bg-white border-input-default hover:bg-background text-content font-content text-base px-[26px] py-5 h-auto flex items-center gap-[29px]"
        >
          Je crée une classe
          <MoveUpRight className="w-4 h-4" />
        </CustomButton>
      </div>
    </div>
  );
}

