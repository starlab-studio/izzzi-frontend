"use client";

import { ChevronLeft, MoveUpLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/ui/searchbar";

interface ClassPageHeaderProps {
  className: string;
  studentsCount: number;
  onBack: () => void;
  onAddSubject: () => void;
  onSearch?: (query: string) => void;
}

export function ClassPageHeader({
  className,
  studentsCount,
  onBack,
  onAddSubject,
  onSearch,
}: ClassPageHeaderProps) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-3 group mb-10 sm:mb-14"
      >
        <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
          <MoveUpLeft className="w-4 h-4 text-content" />
        </div>
        <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
          Retour à mes classes
        </span>
      </button>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-14">
          <div className="flex flex-col gap-4">
            <h1 className="font-title text-[28px] sm:text-[32px] text-content leading-none">
              {className}
            </h1>
            <p className="font-content text-sm sm:text-base text-content">
              {studentsCount} étudiants
            </p>
          </div>

          <div className="w-full lg:w-auto">
            <SearchBar
              placeholder="Rechercher par intervenant, cours..."
              onChange={onSearch}
              containerClassName="w-full lg:w-[362px]"
              height={45}
            />
          </div>
        </div>

        <Button
          onClick={onAddSubject}
          variant="outline"
          className="bg-white border-input-default hover:bg-background text-content font-content text-base px-6 py-4 h-auto rounded-lg whitespace-nowrap flex items-center justify-center gap-7 w-full sm:w-auto"
        >
          Ajouter une matière
          <Plus className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
