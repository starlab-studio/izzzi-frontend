"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import {
  ClassDetails,
  CreateClassRequest,
  UpdateClassRequest,
} from "@/types/class";
import { Spinner } from "@/components/ui";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { useSubscriptionFeatures } from "@/hooks/subscription/useSubscriptionFeatures";
import { useActiveSubscription } from "@/hooks/subscription/useActiveSubscription";
import { useRoleAccess } from "@/hooks/auth/useRoleAccess";
import { RoleGuard } from "@/components/auth/RoleGuard";
import {
  ClassesPageTabs,
  ClassesPageHeader,
  ClassCard,
  ClassesEmptyState,
  ClassesViewSwitch,
  ClassesEmptyPage,
} from "@/components/classes";
import {
  AddClassModal,
  EditClassModal,
  ArchiveClassModal,
} from "@/components/modals";
import { useModal } from "@/hooks/useModal";
import { ClassModalFormData } from "@/components/forms/schemas/classModalSchema";
import { useCreateClass } from "@/hooks/classes/useCreateClass";
import { useClasses } from "@/hooks/classes/useClasses";
import { useUpdateClass } from "@/hooks/classes/useUpdateClass";
import { useArchiveClass } from "@/hooks/classes/useArchiveClass";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export default function ClassesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab =
    searchParams.get("tab") === "archived" ? "archived" : "active";
  const subscriptionFeatures = useSubscriptionFeatures();
  const { currentOrganizationId } = useCurrentOrganization();
  const { data: activeSubscription } = useActiveSubscription();
  const { role } = useRoleAccess();

  const { data: classesData, isLoading: loading } = useClasses(false);
  const { data: archivedClassesData, isLoading: loadingArchived } =
    useClasses(true);

  const { mutate: createClass } = useCreateClass({
    onSuccess: (response) => {
      if (response.success && response.data) {
        toast.success("Classe créée avec succès !");
        addClassModal.onClose();
        router.push(`/classes/subjects/${response.data.id}/new`);
      }
    },
  });

  const { mutate: updateClass } = useUpdateClass({
    onSuccess: () => {
      toast.success("Classe modifiée avec succès !");
      editClassModal.onClose();
      setSelectedClass(null);
    },
  });

  const { mutate: archiveClass } = useArchiveClass({
    onSuccess: () => {
      toast.success("Classe archivée avec succès !");
      archiveClassModal.onClose();
      setSelectedClass(null);
    },
  });

  const classes: ClassDetails[] = (classesData?.data || []).map((cls) => ({
    ...cls,
    studentsCount: cls.student_count,
    studentEmails: cls.students?.map((s) => s.email) || [],
    plan: "izzzi" as const,
    trialEndsAt: null,
    createdAt: cls.created_at,
    updatedAt: cls.updated_at,
  }));

  const archivedClasses: ClassDetails[] = (archivedClassesData?.data || []).map(
    (cls) => ({
      ...cls,
      studentsCount: cls.student_count,
      studentEmails: cls.students?.map((s) => s.email) || [],
      plan: "izzzi" as const,
      trialEndsAt: null,
      createdAt: cls.created_at,
      updatedAt: cls.updated_at,
    })
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState<ClassDetails | null>(null);

  const addClassModal = useModal();
  const editClassModal = useModal();
  const archiveClassModal = useModal();

  const handleCreateClass = () => {
    addClassModal.onOpen();
  };

  const handleClassClick = (classId: string) => {
    if (activeTab === "archived") {
      router.push(`/classes/archived/${classId}`);
    } else {
      router.push(`/classes/${classId}`);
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
      studentCount: data.studentsCount,
      studentEmails: data.studentEmails,
      description: data.description || undefined,
    };
    createClass({ data: requestData, organizationId: currentOrganizationId });
  };

  const handleEditClassSubmit = (data: ClassModalFormData) => {
    if (!selectedClass) return;

    const requestData: UpdateClassRequest = {
      className: data.name,
      studentCount: data.studentsCount,
      studentEmails: data.studentEmails,
      description: data.description || undefined,
    };
    updateClass({ id: selectedClass.id, data: requestData });
  };

  const handleArchiveClassConfirm = () => {
    if (selectedClass) {
      archiveClass(selectedClass.id);
    }
  };

  const handleViewArchived = () => {
    router.push("/classes?tab=archived");
  };

  const handleViewActive = () => {
    router.push("/classes");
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

  if (loading || loadingArchived) {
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
  const maxClasses: number | null = subscriptionFeatures.maxClasses;

  const hasActiveSubscription = !!activeSubscription;
  console.log("hasActiveSubscription ", hasActiveSubscription);
  console.log("maxClasses ", maxClasses);
  console.log("classes.length ", classes.length);

  const isLimitReached =
    !hasActiveSubscription ||
    maxClasses === 0 ||
    (maxClasses !== null && classes.length >= maxClasses);

  const headerRole: "admin" | "learning_manager" | null =
    role === "admin" || role === "super_admin"
      ? "admin"
      : role === "learning_manager"
      ? "learning_manager"
      : null;

  const hasAnyClasses = classes.length > 0 || archivedClasses.length > 0;

  if (!loading && !hasAnyClasses && activeTab === "active") {
    return (
      <RoleGuard allowedRoles={["admin", "learning_manager"]}>
        <ClassesEmptyPage />
      </RoleGuard>
    );
  }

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
            isLimitReached={isLimitReached}
            hasActiveSubscription={hasActiveSubscription}
            userRole={headerRole}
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
