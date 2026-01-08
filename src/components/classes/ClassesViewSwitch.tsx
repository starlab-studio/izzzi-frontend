"use client";

import { MoveUpRight } from "lucide-react";

interface ClassesViewSwitchProps {
  activeTab: "active" | "archived";
  onViewActive: () => void;
  onViewArchived: () => void;
}

export function ClassesViewSwitch({
  activeTab,
  onViewActive,
  onViewArchived,
}: ClassesViewSwitchProps) {
  return (
    <div className="flex items-center gap-2.5">
      <button
        onClick={activeTab === "archived" ? onViewActive : onViewArchived}
        className="flex items-center gap-2.5 font-content text-base text-content hover:opacity-80 transition-opacity"
      >
        {activeTab === "archived"
          ? "Voir les classes actives"
          : "Voir les classes archivées"}
        <MoveUpRight className="w-4 h-4" />
      </button>
    </div>
  );
}

