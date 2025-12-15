"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { MoveUpLeft } from "lucide-react";
import { ClassDetails, ClassSubjectDetails, Class } from "@/types/class";
import { ClassPageHeader, SubjectRow } from "@/components/classes";
import { useClassById } from "@/hooks/classes/useClassById";
import { Spinner } from "@/components/ui";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { useActiveSubscription } from "@/hooks/subscription/useActiveSubscription";
import { RoleGuard } from "@/components/auth/RoleGuard";
import {
  AddSubjectModal,
  EditSubjectModal,
  DeleteSubjectModal,
  FormTypeModal,
} from "@/components/modals";
import { useModal } from "@/hooks/useModal";
import { SubjectModalFormData } from "@/components/forms/schemas/subjectModalSchema";
import {
  mapSubjectModalToCreateRequest,
  mapSubjectModalToUpdateRequest,
} from "@/utils/subjectMapper.utils";
import {
  useCreateSubject,
  useUpdateSubject,
  useDeleteSubject,
  useChooseForm,
  useModifyForm,
  useFormTypes,
} from "@/hooks/subjects";

// Helper function to convert API Class to ClassDetails for UI
function classToClassDetails(cls: Class): ClassDetails {
  return {
    id: cls.id,
    name: cls.name,
    code: cls.code,
    description: cls.description,
    studentsCount: cls.numberOfStudents,
    studentEmails: cls.studentEmails,
    subjects: [],
    plan: "izzzi",
    trialEndsAt: null,
    createdAt: cls.createdAt || new Date().toISOString(),
    updatedAt: cls.updatedAt || new Date().toISOString(),
  };
}

export default function ClassDetailPage() {
  const params = useParams();
  const router = useRouter();
  const classId = params.classId as string;
  const { data: activeSubscription } = useActiveSubscription();

  // Fetch class from API
  const { data: classResponse, isLoading: loading, error: fetchError } = useClassById(classId);
  
  // Convert API data to UI format
  const classDetails: ClassDetails | null = classResponse?.data 
    ? classToClassDetails(classResponse.data as unknown as Class)
    : null;
  
  const [filteredSubjects, setFilteredSubjects] = useState<
    ClassSubjectDetails[]
  >([]);
  const [selectedSubject, setSelectedSubject] =
    useState<ClassSubjectDetails | null>(null);

  // Récupérer le plan depuis l'abonnement actif
  const currentPlan: "izzzi" | "super-izzzi" =
    activeSubscription?.planId === "super-izzzi" ? "super-izzzi" : "izzzi";

  const addSubjectModal = useModal();
  const editSubjectModal = useModal();
  const deleteSubjectModal = useModal();
  const formTypeModal = useModal();

  const formTypesQuery = useFormTypes();
  const createSubjectMutation = useCreateSubject(classId, {
    onSuccess: () => {
      addSubjectModal.onClose();
    },
  });
  const updateSubjectMutation = useUpdateSubject({
    onSuccess: () => {
      editSubjectModal.onClose();
      setSelectedSubject(null);
    },
  });
  const deleteSubjectMutation = useDeleteSubject({
    onSuccess: () => {
      deleteSubjectModal.onClose();
      setSelectedSubject(null);
    },
  });
  const chooseFormMutation = useChooseForm({
    onSuccess: () => {
      formTypeModal.onClose();
      setSelectedSubject(null);
    },
  });
  const modifyFormMutation = useModifyForm({
    onSuccess: () => {
      formTypeModal.onClose();
      setSelectedSubject(null);
    },
  });

  const handleSearch = (query: string) => {
    if (!classDetails) return;

    const lowerQuery = query.toLowerCase();
    const filtered = classDetails.subjects.filter((subject) => {
      const teacherName =
        `${subject.teacher.firstName} ${subject.teacher.lastName}`.toLowerCase();
      const subjectName = subject.name.toLowerCase();
      return (
        teacherName.includes(lowerQuery) || subjectName.includes(lowerQuery)
      );
    });

    setFilteredSubjects(filtered);
  };

  const handleBack = () => {
    router.push("/classes");
  };

  const handleAddSubject = () => {
    addSubjectModal.onOpen();
  };

  const handleAddSubjectSubmit = async (data: SubjectModalFormData) => {
    try {
      // TODO: Create or get teacher first, for now using a temporary ID
      // In a real app, you'd create the teacher or fetch existing one by email
      const teacherId = `teacher-${Date.now()}`; // Temporary ID

      const requestData = mapSubjectModalToCreateRequest(
        data,
        classId,
        teacherId
      );
      await createSubjectMutation.mutateAsync(requestData);
    } catch (error) {
      console.error("Error creating subject:", error);
    }
  };

  const handleChooseForm = (subjectId: string) => {
    const subject = classDetails?.subjects.find((s) => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject);
      formTypeModal.onOpen();
    }
  };

  const handleModifyForm = (subjectId: string) => {
    const subject = classDetails?.subjects.find((s) => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject);
      formTypeModal.onOpen();
    }
  };

  const handleFormTypeSubmit = (formTypeId: string) => {
    if (!selectedSubject) return;

    const isNewForm = !selectedSubject.formType;
    const requestData = { formTypeId };

    if (isNewForm) {
      chooseFormMutation.mutate({
        subjectId: selectedSubject.id,
        data: requestData,
      });
    } else {
      modifyFormMutation.mutate({
        subjectId: selectedSubject.id,
        data: requestData,
      });
    }
  };

  const handleCopyLink = (link: string) => {
    console.log("Link copied:", link);
  };

  const handleDownloadQR = (qrUrl: string) => {
    // TODO: Implement QR code download
    console.log("Download QR code:", qrUrl);
    window.open(qrUrl, "_blank");
  };

  const handleSendReminder = async (subjectId: string, momentId: string) => {
    // TODO: Call API to send reminder
    console.log("Send reminder:", { subjectId, momentId });
  };

  const handleViewFeedback = (subjectId: string, momentId: string) => {
    // TODO: Navigate to feedback page
    console.log("View feedback:", { subjectId, momentId });
    router.push(`/classes/${classId}/feedback/${momentId}`);
  };

  const handleEditSubject = (subjectId: string) => {
    const subject = classDetails?.subjects.find((s) => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject);
      editSubjectModal.onOpen();
    }
  };

  const handleEditSubjectSubmit = async (data: SubjectModalFormData) => {
    if (!selectedSubject) return;

    try {
      // TODO: Create or get teacher first, for now using existing teacher ID or generate one
      const teacherId = selectedSubject.teacher.id || `teacher-${Date.now()}`;

      const requestData = mapSubjectModalToUpdateRequest(data, teacherId);
      await updateSubjectMutation.mutateAsync({
        id: selectedSubject.id,
        data: requestData,
      });
    } catch (error) {
      console.error("Error updating subject:", error);
    }
  };

  const handleDeleteSubject = (subjectId: string) => {
    const subject = classDetails?.subjects.find((s) => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject);
      deleteSubjectModal.onOpen();
    }
  };

  const handleDeleteSubjectConfirm = async () => {
    if (!selectedSubject) return;

    try {
      await deleteSubjectMutation.mutateAsync(selectedSubject.id);
    } catch (error) {
      console.error("Error deleting subject:", error);
    }
  };

  const handleImportCSV = () => {
    // TODO: Implement CSV import
    console.log("Import CSV");
  };

  const handleDownloadTemplate = () => {
    // TODO: Implement CSV template download
    console.log("Download CSV template");
  };

  if (loading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <Spinner message="Chargement des détails de la classe..." />
          </div>
        </div>
      </div>
    );
  }

  if (fetchError || (!loading && !classDetails)) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
            <div className="text-center">
              <h1 className="text-2xl font-title text-content mb-2">
                Classe non trouvée
              </h1>
              <p className="text-sm text-muted-foreground font-content mb-6">
                La classe que vous recherchez n&apos;existe pas ou a été
                supprimée.
              </p>
              <button
                onClick={() => router.push("/classes")}
                className="px-4 py-2 bg-secondary-dark text-content rounded-lg font-content"
              >
                Retour aux classes
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <div>
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 pb-6">
            <button
              onClick={handleBack}
              className="flex items-center gap-3 group w-fit"
            >
              <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
                <MoveUpLeft className="w-4 h-4 text-content" />
              </div>
              <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
                Retour à mes classes
              </span>
            </button>

            <div className="w-full sm:w-auto">
              <SubscriptionAlertBanner />
            </div>
          </div>

          <div className="pb-6">
            <ClassPageHeader
              className={classDetails!.name}
              studentsCount={classDetails!.studentsCount}
              onAddSubject={handleAddSubject}
              onSearch={handleSearch}
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[720px]">
                <thead className="sticky top-0 z-10 bg-white">
                  <tr>
                    <th className="px-4 sm:px-6 py-5 sm:py-6 text-left font-title text-xs sm:text-sm text-content leading-tight w-[220px]">
                      Les matières
                    </th>
                    <th className="px-4 sm:px-6 py-5 sm:py-6 text-left font-title text-xs sm:text-sm text-content leading-tight">
                      Lien des formulaires de retours
                    </th>
                    <th className="px-4 sm:px-6 py-5 sm:py-6 text-left font-title text-xs sm:text-sm text-content leading-tight">
                      QR code
                    </th>
                    <th className="px-4 sm:px-6 py-5 sm:py-6 text-left font-title text-xs sm:text-sm text-content leading-tight">
                      Accès aux résultats
                    </th>
                    <th className="px-4 sm:px-6 py-5 sm:py-6 text-center font-title text-xs sm:text-sm text-content leading-tight w-[80px]"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubjects.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center">
                        <p className="text-sm text-muted-foreground font-content">
                          Aucune matière trouvée. Ajoutez votre première matière
                          pour commencer.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredSubjects.map((subject) => (
                      <SubjectRow
                        key={subject.id}
                        subject={subject}
                        plan={currentPlan}
                        onChooseForm={handleChooseForm}
                        onModifyForm={handleModifyForm}
                        onCopyLink={handleCopyLink}
                        onDownloadQR={handleDownloadQR}
                        onSendReminder={handleSendReminder}
                        onViewFeedback={handleViewFeedback}
                        onEditSubject={handleEditSubject}
                        onDeleteSubject={handleDeleteSubject}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <AddSubjectModal
            open={addSubjectModal.open}
            onOpenChange={addSubjectModal.onOpenChange}
            onSubmit={handleAddSubjectSubmit}
            onCancel={() => {
              addSubjectModal.onClose();
            }}
            onImportCSV={handleImportCSV}
            onDownloadTemplate={handleDownloadTemplate}
            classId={classId}
          />

          <EditSubjectModal
            open={editSubjectModal.open}
            onOpenChange={editSubjectModal.onOpenChange}
            subjectData={selectedSubject}
            onSubmit={handleEditSubjectSubmit}
            onCancel={() => {
              editSubjectModal.onClose();
              setSelectedSubject(null);
            }}
          />

          <DeleteSubjectModal
            open={deleteSubjectModal.open}
            onOpenChange={deleteSubjectModal.onOpenChange}
            onDelete={handleDeleteSubjectConfirm}
            onCancel={() => {
              deleteSubjectModal.onClose();
              setSelectedSubject(null);
            }}
          />

          <FormTypeModal
            open={formTypeModal.open}
            onOpenChange={formTypeModal.onOpenChange}
            formTypes={formTypesQuery.data || []}
            selectedFormTypeId={selectedSubject?.formType?.id || null}
            onSubmit={handleFormTypeSubmit}
            onCancel={() => {
              formTypeModal.onClose();
              setSelectedSubject(null);
            }}
          />
        </div>
      </div>
    </RoleGuard>
  );
}
