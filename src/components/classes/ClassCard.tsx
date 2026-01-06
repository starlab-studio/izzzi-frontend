"use client";

import { ClassDetails } from "@/types/class";
import { Pen, Eye, ArrowRight, MoveUpRight } from "lucide-react";

interface ClassCardProps {
  classItem: ClassDetails;
  activeTab: "active" | "archived";
  onClassClick: (classId: string) => void;
  onEditClass?: (e: React.MouseEvent, classId: string) => void;
  onArchiveClass?: (e: React.MouseEvent, classId: string) => void;
}

export function ClassCard({
  classItem,
  activeTab,
  onClassClick,
  onEditClass,
  onArchiveClass,
}: ClassCardProps) {
  const isArchived = classItem.status === "archived" || classItem.id.startsWith("archived-");
  const archivedDate = isArchived && classItem.archived_at
    ? new Date(classItem.archived_at).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : isArchived && classItem.updated_at
    ? new Date(classItem.updated_at).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div
      className="bg-white rounded-[10px] h-[161px] relative p-5 cursor-pointer group"
      onClick={() => onClassClick(classItem.id)}
    >
      <div className="flex flex-col gap-1 absolute left-5 top-[20px]">
        <h3 className="font-title text-[18px] text-content leading-normal">
          {classItem.name}
        </h3>
        <p className="font-content text-[12px] text-content leading-normal">
          {classItem.description || classItem.code || "Description de la classe"}
        </p>
        <p className="font-content font-semibold text-[10px] text-content leading-normal">
          {classItem.student_count} étudiants
        </p>
        {isArchived && archivedDate && (
          <p className="font-content italic text-[10px] text-content leading-normal">
            Archivée le {archivedDate}
          </p>
        )}
      </div>

      {activeTab === "active" && (
        <div className="mt-2">
          <div className="absolute bottom-[10px] left-5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
            {onEditClass && (
              <button
                onClick={(e) => onEditClass(e, classItem.id)}
                className="flex items-center gap-2 group/btn"
              >
                <Pen className="w-4 h-4 text-content" />
                <span className="font-content text-[14px] text-content underline decoration-solid">
                  Modifier la classe
                </span>
              </button>
            )}

            {onArchiveClass && (
              <button
                onClick={(e) => onArchiveClass(e, classItem.id)}
                className="font-content text-[14px] text-content underline decoration-solid text-left sm:text-center"
              >
                Archiver
              </button>
            )}
          </div>

          <div className="absolute top-5 right-5 flex items-center gap-2 cursor-pointer group-hover:opacity-80 transition-opacity">
            <span className="font-content text-[12px] text-content hidden sm:block">
              Voir la classe
            </span>
            <div className="relative w-[43px] h-[43px]">
              <div className="absolute inset-0 bg-secondary-dark rounded-full" />
              <MoveUpRight className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-content" />
            </div>
          </div>
        </div>
      )}

      {activeTab === "archived" && (
        <div className="mt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClassClick(classItem.id);
            }}
            className="absolute bottom-[10px] left-5 flex items-center gap-2"
          >
            <Eye className="w-4 h-4 text-content" />
            <span className="font-content text-[14px] text-content underline decoration-solid">
              Voir la classe
            </span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onClassClick(classItem.id);
            }}
            className="absolute top-5 right-5"
          >
            <div className="relative w-[43px] h-[43px]">
              <div className="absolute inset-0 bg-secondary-dark rounded-full" />
              <MoveUpRight className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-content" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
}

