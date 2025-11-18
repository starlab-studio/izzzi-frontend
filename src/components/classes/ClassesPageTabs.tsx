"use client";

import { cn } from "@/lib/utils";

interface ClassesPageTabsProps {
  activeTab: "active" | "archived";
  onViewActive: () => void;
  onViewArchived: () => void;
}

export function ClassesPageTabs({
  activeTab,
  onViewActive,
  onViewArchived,
}: ClassesPageTabsProps) {
  return (
    <div className="flex items-end gap-5 mb-10">
      <button
        onClick={onViewActive}
        className={cn(
          "text-base font-content text-content",
          activeTab === "active" && "font-bold underline"
        )}
      >
        Mes classes
      </button>
      <button
        onClick={onViewArchived}
        className={cn(
          "text-base font-content text-content",
          activeTab === "archived" && "font-bold underline"
        )}
      >
        Classes archivées
      </button>
    </div>
  );
}

