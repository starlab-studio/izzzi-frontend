"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { mockClassDetails } from "@/data/classData";
import { ClassDetails } from "@/types/class";
import { AlertBanner } from "@/components/ui/alert-banner";
import {
  ClassesPageTabs,
  ClassesPageHeader,
  ClassCard,
  ClassesEmptyState,
  ClassesViewSwitch,
} from "@/components/classes";
import {
  AddClassModal,
  EditClassModal,
  ArchiveClassModal,
} from "@/components/modals";
import { useModal } from "@/hooks/useModal";
import { ClassModalFormData } from "@/components/forms/schemas/classModalSchema";

export default function ClassesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") === "archived" ? "archived" : "active";

  const [classes, setClasses] = useState<ClassDetails[]>([]);
  const [archivedClasses, setArchivedClasses] = useState<ClassDetails[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState<ClassDetails | null>(null);

  const addClassModal = useModal();
  const editClassModal = useModal();
  const archiveClassModal = useModal();

  useEffect(() => {
    const loadClasses = async () => {
      try {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 300));
        const classList = Object.values(mockClassDetails);
        
        const active = classList.filter((c) => !c.id.startsWith("archived-"));
        const archived = classList.filter((c) => c.id.startsWith("archived-"));
        
        setClasses(active);
        setArchivedClasses(archived);
      } catch (error) {
        console.error("Error loading classes:", error);
      } finally {
        setLoading(false);
      }
    };

    loadClasses();
  }, []);

  const handleCreateClass = () => {
    addClassModal.onOpen();
  };

  const handleClassClick = (classId: string) => {
    if (activeTab === "archived") {
      router.push(`/dashboard/classes/archived/${classId}`);
    } else {
      router.push(`/dashboard/classes/${classId}`);
    }
  };

  const handleEditClass = (e: React.MouseEvent, classId: string) => {
    e.stopPropagation();
    const classToEdit = classes.find((c) => c.id === classId);
    if (classToEdit) {
      setSelectedClass(classToEdit);
      editClassModal.onOpen();
    }
  };

  const handleArchiveClass = (e: React.MouseEvent, classId: string) => {
    e.stopPropagation();
    const classToArchive = classes.find((c) => c.id === classId);
    if (classToArchive) {
      setSelectedClass(classToArchive);
      archiveClassModal.onOpen();
    }
  };

  const handleAddClass = (data: ClassModalFormData) => {
    console.log("Add class:", data);
    // TODO: Implement API call to add class
    // After success, refresh classes list
  };

  const handleEditClassSubmit = (data: ClassModalFormData) => {
    console.log("Edit class:", selectedClass?.id, data);
    // TODO: Implement API call to update class
    // After success, refresh classes list
  };

  const handleArchiveClassConfirm = () => {
    if (selectedClass) {
      console.log("Archive class:", selectedClass.id);
      // TODO: Implement API call to archive class
      // After success, refresh classes list and close modal
      archiveClassModal.onClose();
      setSelectedClass(null);
    }
  };

  const handleViewArchived = () => {
    router.push("/dashboard/classes?tab=archived");
  };

  const handleViewActive = () => {
    router.push("/dashboard/classes");
  };

  const filteredClasses = activeTab === "archived" 
    ? archivedClasses.filter((c) => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : classes.filter((c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const trialInfo = classes.length > 0 && classes[0].trialEndsAt
    ? {
        isActive: new Date(classes[0].trialEndsAt).getTime() > new Date().getTime(),
        endDate: new Date(classes[0].trialEndsAt).toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      }
    : null;

  if (loading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <p className="text-sm text-muted-foreground font-content">
              Chargement des classes...
            </p>
          </div>
        </div>
      </div>
    );
  }

  const displayClasses = activeTab === "archived" ? archivedClasses : classes;
  const displayCount = displayClasses.length;
  const maxClasses = 5; // Based on plan

  return (
    <div className="bg-background min-h-screen pb-12">
      <div className="px-4 sm:px-[50px]">
        {activeTab === "active" && trialInfo && (
          <div className="pt-0 pb-6">
            <AlertBanner
              variant={trialInfo.isActive ? "trial-active" : "trial-ended"}
              message={
                trialInfo.isActive
                  ? `Période d'essai en cours :<br />tout est illimité jusqu'au ${trialInfo.endDate}.`
                  : "Période d'essai terminée :<br />changez de plan pour débloquer les retours illimités"
              }
            />
          </div>
        )}

        <ClassesPageTabs
          activeTab={activeTab}
          onViewActive={handleViewActive}
          onViewArchived={handleViewArchived}
        />

        <ClassesPageHeader
          activeTab={activeTab}
          displayCount={displayCount}
          maxClasses={maxClasses}
          onSearchChange={setSearchQuery}
          onCreateClass={activeTab === "active" ? handleCreateClass : undefined}
        />

        {/* Classes Grid */}
        {filteredClasses.length === 0 ? (
          <ClassesEmptyState
            activeTab={activeTab}
            onCreateClass={activeTab === "active" ? handleCreateClass : undefined}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[17px] mb-8">
              {filteredClasses.map((classItem) => (
                <ClassCard
                  key={classItem.id}
                  classItem={classItem}
                  activeTab={activeTab}
                  onClassClick={handleClassClick}
                  onEditClass={activeTab === "active" ? handleEditClass : undefined}
                  onArchiveClass={activeTab === "active" ? handleArchiveClass : undefined}
                />
              ))}
            </div>

            {/* Link to other view */}
            <ClassesViewSwitch
              activeTab={activeTab}
              onViewActive={handleViewActive}
              onViewArchived={handleViewArchived}
            />
          </>
        )}

        {/* Modals */}
        <AddClassModal
          open={addClassModal.open}
          onOpenChange={addClassModal.onOpenChange}
          onSubmit={handleAddClass}
          onCancel={addClassModal.onClose}
        />

        <EditClassModal
          open={editClassModal.open}
          onOpenChange={editClassModal.onOpenChange}
          classData={selectedClass}
          onSubmit={handleEditClassSubmit}
          onCancel={() => {
            editClassModal.onClose();
            setSelectedClass(null);
          }}
        />

        <ArchiveClassModal
          open={archiveClassModal.open}
          onOpenChange={archiveClassModal.onOpenChange}
          onArchive={handleArchiveClassConfirm}
          onCancel={() => {
            archiveClassModal.onClose();
            setSelectedClass(null);
          }}
        />
      </div>
    </div>
  );
}
