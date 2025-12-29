"use client";

import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/ui/searchbar";
import { Tooltip } from "@/components/ui/tooltip";
import { Plus } from "lucide-react";

interface ClassesPageHeaderProps {
  activeTab: "active" | "archived";
  displayCount: number;
  maxClasses: number | null; // null = illimité
  onSearchChange: (query: string) => void;
  onCreateClass?: () => void;
  isLimitReached?: boolean;
  hasActiveSubscription?: boolean;
  userRole?: "admin" | "learning_manager" | null;
}

export function ClassesPageHeader({
  activeTab,
  displayCount,
  maxClasses,
  onSearchChange,
  onCreateClass,
  isLimitReached = false,
  hasActiveSubscription = true,
  userRole = null,
}: ClassesPageHeaderProps) {
  const isButtonDisabled = isLimitReached || !hasActiveSubscription;

  const getTooltipMessage = (): string => {
    if (!hasActiveSubscription) {
      return "Vous devez souscrire à un abonnement pour créer des classes.";
    }
    if (isLimitReached && userRole === "admin") {
      return "Vous avez atteint la limite de classes. Mettez à jour votre abonnement pour ajouter plus de classes.";
    }
    if (isLimitReached && userRole === "learning_manager") {
      return "Vous avez atteint la limite de classes. Contactez votre administrateur pour mettre à jour l'abonnement.";
    }
    return "";
  };

  const tooltipMessage = getTooltipMessage();
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-14 mb-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-14">
        <div className="flex flex-col gap-4">
          <h1 className="font-title text-[18px] text-content leading-normal">
            {activeTab === "archived"
              ? `${displayCount} classe${displayCount > 1 ? "s" : ""} archivée${
                  displayCount > 1 ? "s" : ""
                }`
              : `${displayCount} classe${
                  displayCount > 1 ? "s" : ""
                } disponible${displayCount > 1 ? "s" : ""}`}
          </h1>
          <p className="font-content text-[14px] text-content text-right lg:text-left max-w-[412px]">
            {activeTab === "archived"
              ? "Les classes archivées ne sont plus modifiables mais restent consultables."
              : maxClasses === null
              ? "Vous pouvez ajouter un nombre illimité de classes."
              : `Vous pouvez ajouter jusqu'à ${maxClasses} classe${
                  maxClasses > 1 ? "s" : ""
                }.`}
          </p>
        </div>

        <div className="w-full lg:w-auto">
          <SearchBar
            placeholder="Rechercher une classe"
            onChange={onSearchChange}
            containerClassName="w-full lg:w-[362px]"
            height={45}
          />
        </div>
      </div>

      {activeTab === "active" && onCreateClass && (
        <Tooltip
          content={tooltipMessage}
          disabled={!isButtonDisabled || !tooltipMessage}
        >
          <Button
            onClick={onCreateClass}
            disabled={isButtonDisabled}
            className="flex items-center gap-[29px] px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 disabled:opacity-50 disabled:cursor-not-allowed h-auto font-content text-base text-content w-full lg:w-auto"
          >
            Ajouter une classe
            <Plus className="w-4 h-4" />
          </Button>
        </Tooltip>
      )}
    </div>
  );
}
