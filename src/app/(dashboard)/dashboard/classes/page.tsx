"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { mockClassDetails } from "@/data/classData";
import { ClassDetails } from "@/types/class";
import { Spinner } from "@/components/ui";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { useSubscriptionFeatures } from "@/hooks/subscription/useSubscriptionFeatures";
import { RoleGuard } from "@/components/auth/RoleGuard";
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
import { useCreateClass } from "@/hooks/classes/useCreateClass";
import { CreateClassRequest } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export default function ClassesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab =
    searchParams.get("tab") === "archived" ? "archived" : "active";
  const subscriptionFeatures = useSubscriptionFeatures();
  const { currentOrganizationId } = useCurrentOrganization();

  const { mutate: createClass, isPending: isCreatingClass } = useCreateClass({
    onSuccess: () => {
      addClassModal.onClose();
    },
  });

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
    if (!currentOrganizationId) {
      console.error("Aucune organisation sélectionnée");
      return;
    }

    const requestData: CreateClassRequest = {
      className: data.name,
      studentCount: parseInt(data.studentsCount, 10),
      studentEmails: data.studentEmails,
      description: data.description || undefined,
    };
    createClass({ data: requestData, organizationId: currentOrganizationId });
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

  const filteredClasses =
    activeTab === "archived"
      ? archivedClasses.filter(
          (c) =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.code.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : classes.filter(
          (c) =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.code.toLowerCase().includes(searchQuery.toLowerCase())
        );

  if (loading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <Spinner message="Chargement des classes..." />
          </div>
        </div>
      </div>
    );
  }

  const displayClasses = activeTab === "archived" ? archivedClasses : classes;
  const displayCount = displayClasses.length;
  const maxClasses: number | null = subscriptionFeatures.maxClasses; // null = illimité

  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <div>
        <div>
          <div className="pt-0 pb-6">
            <div className="h-full">
              {activeTab === "active" && <SubscriptionAlertBanner />}
            </div>
          </div>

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
            onCreateClass={
              activeTab === "active" ? handleCreateClass : undefined
            }
          />

          {filteredClasses.length === 0 ? (
            <ClassesEmptyState
              activeTab={activeTab}
              onCreateClass={
                activeTab === "active" ? handleCreateClass : undefined
              }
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
                    onEditClass={
                      activeTab === "active" ? handleEditClass : undefined
                    }
                    onArchiveClass={
                      activeTab === "active" ? handleArchiveClass : undefined
                    }
                  />
                ))}
              </div>

              <ClassesViewSwitch
                activeTab={activeTab}
                onViewActive={handleViewActive}
                onViewArchived={handleViewArchived}
              />
            </>
          )}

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
    </RoleGuard>
  );
}
