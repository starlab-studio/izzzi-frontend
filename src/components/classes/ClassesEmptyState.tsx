"use client";

import { Button } from "@/components/ui/button";
import { MoveUpRight } from "lucide-react";

interface ClassesEmptyStateProps {
  activeTab: "active" | "archived";
  isSearchResult?: boolean;
  onCreateClass?: () => void;
}

export function ClassesEmptyState({
  activeTab,
  isSearchResult = false,
  onCreateClass,
}: ClassesEmptyStateProps) {
  if (isSearchResult) {
    return (
      <div className="bg-white rounded-lg border border-input-normal p-12 text-center">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-title text-content mb-2">
            Aucune classe trouvée pour cette recherche
          </h2>
          <p className="text-sm text-muted-foreground font-content">
            Essayez avec d'autres mots-clés ou vérifiez l'orthographe.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-input-normal p-12 text-center">
      <div className="max-w-md mx-auto">
        <h2 className="text-xl font-title text-content mb-2">
          {activeTab === "archived"
            ? "Aucune classe archivée"
            : "Aucune classe pour le moment"}
        </h2>
        <p className="text-sm text-muted-foreground font-content mb-6">
          {activeTab === "archived"
            ? "Vous n'avez pas encore de classes archivées."
            : "Créez votre première classe pour commencer à recevoir des retours de vos étudiants."}
        </p>
        {activeTab === "active" && onCreateClass && (
          <Button
            onClick={onCreateClass}
            className="flex items-center text-content py-4 px-10 gap-2 bg-secondary-dark hover:bg-secondary-dark/90"
          >
            <MoveUpRight className="w-4 h-4" />
            Créer ma première classe
          </Button>
        )}
      </div>
    </div>
  );
}

