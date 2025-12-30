"use client";

import { useState, useMemo, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { MoveUpLeft } from "lucide-react";
import toast from "react-hot-toast";
import { useQueries } from "@tanstack/react-query";
import { ClassDetails, ClassSubjectDetails } from "@/types/class";
import { ClassPageHeader, SubjectRow } from "@/components/classes";
import { useClassById } from "@/hooks/classes/useClassById";
import { useClasses } from "@/hooks/classes/useClasses";
import { Spinner } from "@/components/ui";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { useCurrentSubscription } from "@/hooks/subscription/useCurrentSubscription";
import { RoleGuard } from "@/components/auth/RoleGuard";
import {
  AddSubjectModal,
  EditSubjectModal,
  DeleteSubjectModal,
  FormTypeModal,
} from "@/components/modals";
import { QuizTemplatePairModal } from "@/components/modals/subjects/QuizTemplatePairModal";
import { useModal } from "@/hooks/useModal";
import { SubjectModalFormData } from "@/components/forms/schemas/subjectModalSchema";
import {
  useCreateSubject,
  useUpdateSubject,
  useDeleteSubject,
  useChooseForm,
  useModifyForm,
  useFormTypes,
  useSubjectsByClass,
  useBulkCreateSubjects,
} from "@/hooks/subjects";
import {
  useAssignQuizPair,
  useReassignQuizPair,
  useRemindQuiz,
  useSendQuiz,
} from "@/hooks/quiz";
import { QuizService } from "@/services/quiz.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { downloadCsvTemplate } from "@/lib/csv/subjects";
import { Subject } from "@/types/subject";

export default function ClassDetailPage() {
  const params = useParams();
  const router = useRouter();
  const classId = params.classId as string;
  const { data: currentSubscription } = useCurrentSubscription();

  const {
    data: classResponse,
    isLoading: loading,
    error: fetchError,
  } = useClassById(classId);
  const {
    data: subjectsData,
    isLoading: loadingSubjects,
    refetch: refetchSubjects,
  } = useSubjectsByClass(classId);
  const { currentOrganizationId } = useCurrentOrganization();
  const { data: classesData } = useClasses(false);
  const classes = classesData?.data || [];

  const classDetails: ClassDetails | null = classResponse?.data || null;

  const subjectsMemoized = useMemo(() => {
    return subjectsData || [];
  }, [subjectsData]);

  const quizzesQueries = useQueries({
    queries: subjectsMemoized.map((subject) => ({
      queryKey: ["quizzes", "subject", subject.id, currentOrganizationId],
      queryFn: () =>
        QuizService.getQuizzesBySubject(subject.id, currentOrganizationId!),
      enabled: !!currentOrganizationId && !!subject.id,
    })),
  });

  const subjectsWithQuizzes: ClassSubjectDetails[] = useMemo(() => {
    return subjectsMemoized.map((subject, index) => {
      const quizzesData = quizzesQueries[index]?.data || [];
      return {
        ...subject,
        quizzes: quizzesData,
      };
    });
  }, [subjectsMemoized, quizzesQueries]);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSubject, setSelectedSubject] =
    useState<ClassSubjectDetails | null>(null);

  const currentPlan: "izzzi" | "super-izzzi" =
    currentSubscription?.plan?.name === "super-izzzi" ? "super-izzzi" : "izzzi";

  const addSubjectModal = useModal();
  const editSubjectModal = useModal();
  const deleteSubjectModal = useModal();
  const formTypeModal = useModal();
  const quizTemplatePairModal = useModal();

  const formTypesQuery = useFormTypes();
  const createSubjectMutation = useCreateSubject(classId, {
    onSuccess: () => {
      addSubjectModal.onClose();
    },
  });

  const bulkCreateSubjectsMutation = useBulkCreateSubjects(classId, {
    onSuccess: () => {
      addSubjectModal.onClose();
      refetchSubjects();
    },
  });

  const updateSubjectMutation = useUpdateSubject({
    onSuccess: () => {
      toast.success("Matière modifiée avec succès !");
      editSubjectModal.onClose();
      setSelectedSubject(null);
    },
  });
  const deleteSubjectMutation = useDeleteSubject({
    onSuccess: () => {
      toast.success("Matière supprimée avec succès !");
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
  const assignQuizPairMutation = useAssignQuizPair({
    onSuccess: () => {
      toast.success("Duo de questionnaires assigné avec succès !");
      quizTemplatePairModal.onClose();
      setSelectedSubject(null);
      refetchSubjects();
      quizzesQueries.forEach((query) => {
        query.refetch();
      });
    },
  });
  const reassignQuizPairMutation = useReassignQuizPair({
    onSuccess: () => {
      toast.success("Duo de questionnaires modifié avec succès !");
      quizTemplatePairModal.onClose();
      setSelectedSubject(null);
      refetchSubjects();
      quizzesQueries.forEach((query) => {
        query.refetch();
      });
    },
  });

  const filteredSubjects = useMemo(() => {
    if (!subjectsWithQuizzes || subjectsWithQuizzes.length === 0) return [];

    if (!searchQuery.trim()) {
      return subjectsWithQuizzes;
    }

    const lowerQuery = searchQuery.toLowerCase();
    return subjectsWithQuizzes.filter((subject) => {
      const teacherName = (subject.instructorName || "").toLowerCase();
      const subjectName = subject.name.toLowerCase();
      return (
        teacherName.includes(lowerQuery) || subjectName.includes(lowerQuery)
      );
    });
  }, [subjectsWithQuizzes, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleBack = () => {
    router.push("/classes");
  };

  const handleAddSubject = () => {
    addSubjectModal.onOpen();
  };

  const handleAddSubjectSubmit = async (data: SubjectModalFormData) => {
    try {
      const requestData = {
        name: data.name,
        instructorName: data.instructorName?.trim() || null,
        instructorEmail: data.instructorEmail?.trim() || null,
        firstCourseDate: data.firstCourseDate || null,
        lastCourseDate: data.lastCourseDate || null,
      };
      await createSubjectMutation.mutateAsync(requestData);
    } catch (error) {
      console.error("Error creating subject:", error);
    }
  };

  const handleChooseForm = (subjectId: string) => {
    const subject = subjectsWithQuizzes.find((s) => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject);
      quizTemplatePairModal.onOpen();
    }
  };

  const handleModifyForm = (subjectId: string) => {
    const subject = subjectsWithQuizzes.find((s) => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject);
      quizTemplatePairModal.onOpen();
    }
  };

  const handleQuizTemplatePairSubmit = (pairId: string) => {
    if (!selectedSubject) return;

    const hasExistingQuizzes = selectedSubject.quizzes && selectedSubject.quizzes.length > 0;
    
    if (hasExistingQuizzes) {
      reassignQuizPairMutation.mutate({

        subjectId: selectedSubject.id,
        data: { templatePairId: pairId },
      });
    } else {
      assignQuizPairMutation.mutate({
        subjectId: selectedSubject.id,
        data: { templatePairId: pairId },
      });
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

  const sendQuizMutation = useSendQuiz({
    onSuccess: (data) => {
      if (data.sentCount > 0) {
        toast.success(`Questionnaire envoyé à ${data.sentCount} étudiant(s) !`);
      } else if (data.alreadySentCount > 0) {
        toast(
          `Le questionnaire a déjà été envoyé à ${data.alreadySentCount} étudiant(s).`,
          { icon: "ℹ️" }
        );
      } else {
        toast("Aucun étudiant n'a pu recevoir le questionnaire.", {
          icon: "ℹ️",
        });
      }
      refetchSubjects();
    },
  });

  const remindQuizMutation = useRemindQuiz({
    onSuccess: (data) => {
      const messages: string[] = [];
      if (data.newStudentsSentCount > 0) {
        messages.push(
          `${data.newStudentsSentCount} nouveau(x) étudiant(s) ont reçu le questionnaire`
        );
      }
      if (data.remindedCount > 0) {
        messages.push(`Relance envoyée à ${data.remindedCount} étudiant(s)`);
      }

      if (messages.length > 0) {
        toast.success(messages.join(". "));
      } else if (data.message) {
        toast(data.message, { icon: "ℹ️" });
      } else {
        toast("Aucun étudiant à relancer.", { icon: "ℹ️" });
      }
      refetchSubjects();
    },
  });

  const handleCopyLink = async (quizId: string) => {
    try {
      if (!currentOrganizationId) {
        toast.error("Organization context required");
        return;
      }
      const linkData = await QuizService.getQuizLink(
        quizId,
        currentOrganizationId
      );
      if (linkData?.publicUrl) {
        await navigator.clipboard.writeText(linkData.publicUrl);
        toast.success("Lien copié dans le presse-papier !");
      }
    } catch (error) {
      console.error("Error copying link:", error);
      toast.error("Erreur lors de la copie du lien");
    }
  };

  const handleDownloadQR = async (quizId: string) => {
    try {
      if (!currentOrganizationId) {
        toast.error("Organization context required");
        return;
      }
      await QuizService.downloadQuizQRCode(quizId, currentOrganizationId);
      toast.success("QR code téléchargé !");
    } catch (error) {
      console.error("Error downloading QR code:", error);
      toast.error("Erreur lors du téléchargement du QR code");
    }
  };

  const handleSendQuiz = async (quizId: string) => {
    try {
      await sendQuizMutation.mutateAsync(quizId);
    } catch (error) {
      console.error("Error sending quiz:", error);
    }
  };

  const handleRemindQuiz = async (quizId: string) => {
    try {
      await remindQuizMutation.mutateAsync(quizId);
    } catch (error) {
      console.error("Error sending reminder:", error);
    }
  };

  const handleViewFeedback = (subjectId: string, momentId: string) => {
    router.push(`/dashboard/quizzes/${momentId}/statistics`);
  };

  const handleViewQuizStatistics = (quizId: string) => {
    router.push(`/dashboard/quizzes/${quizId}/statistics`);
  };

  const handleEditSubject = (subjectId: string) => {
    const subject = subjectsWithQuizzes.find((s) => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject);
      editSubjectModal.onOpen();
    }
  };

  const handleEditSubjectSubmit = async (data: SubjectModalFormData) => {
    if (!selectedSubject) return;

    try {
      const requestData = {
        name: data.name,
        instructorName: data.instructorName?.trim() || null,
        instructorEmail: data.instructorEmail?.trim() || null,
        firstCourseDate: data.firstCourseDate || null,
        lastCourseDate: data.lastCourseDate || null,
      };
      await updateSubjectMutation.mutateAsync({
        id: selectedSubject.id,
        data: requestData,
      });
    } catch (error) {
      console.error("Error updating subject:", error);
    }
  };

  const handleDeleteSubject = (subjectId: string) => {
    const subject = subjectsWithQuizzes.find((s) => s.id === subjectId);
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

  const handleImportCSV = useCallback(
    async (subjects: Subject[]) => {
      if (!classId) {
        toast.error("Classe non trouvée");
        return;
      }

      if (!subjects || subjects.length === 0) {
        toast.error("Aucune matière à importer");
        return;
      }

      try {
        await bulkCreateSubjectsMutation.mutateAsync(subjects);
      } catch {
        // Error is already handled by the hook
      }
    },
    [classId, bulkCreateSubjectsMutation]
  );

  const handleDownloadTemplate = () => {
    downloadCsvTemplate();
  };

  const isLoadingQuizzes = quizzesQueries.some((query) => query.isLoading);

  if (loading || loadingSubjects || isLoadingQuizzes) {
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
              <SubscriptionAlertBanner currentClassesCount={classes.length} />
            </div>
          </div>

          <div className="pb-6">
            <ClassPageHeader
              className={classDetails!.name}
              studentsCount={classDetails!.student_count}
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
                        {searchQuery.trim().length > 0 ? (
                          <div>
                            <p className="text-sm font-title text-content mb-1">
                              Aucune matière trouvée pour cette recherche
                            </p>
                            <p className="text-sm text-muted-foreground font-content">
                              Essayez avec d'autres mots-clés ou vérifiez l'orthographe.
                            </p>
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground font-content">
                            Aucune matière trouvée. Ajoutez votre première matière
                            pour commencer.
                          </p>
                        )}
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
                        onSendQuiz={handleSendQuiz}
                        onRemindQuiz={handleRemindQuiz}
                        onViewFeedback={handleViewFeedback}
                        onViewQuizStatistics={handleViewQuizStatistics}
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

          <QuizTemplatePairModal
            open={quizTemplatePairModal.open}
            onOpenChange={quizTemplatePairModal.onOpenChange}
            selectedPairId={null}
            onSubmit={handleQuizTemplatePairSubmit}
            onCancel={() => {
              quizTemplatePairModal.onClose();
              setSelectedSubject(null);
            }}
            isModifyMode={!!(selectedSubject?.quizzes && selectedSubject.quizzes.length > 0)}
          />
        </div>
      </div>
    </RoleGuard>
  );
}
