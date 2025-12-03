"use client";

import * as React from "react";
import { MoveUpRight } from "lucide-react";
import CustomButton from "@/components/CustomButton";

interface EmptyFeedbackStateProps {
  onCreateSubject: () => void;
  onCreateClass: () => void;
}

export function EmptyFeedbackState({
  onCreateSubject,
  onCreateClass,
}: EmptyFeedbackStateProps) {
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
          onClick={onCreateSubject}
          className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-5 h-auto flex items-center gap-[29px]"
        >
          Je crée une matière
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

