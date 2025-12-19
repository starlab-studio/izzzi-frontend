"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { Table, type Column } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ClassSubjectDetails } from "@/types/class";
import { MoveUpRight, Plus, ArrowUpLeft, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useSubjectsByClass } from "@/hooks/subjects/useSubjectsByClass";
import { useClassById } from "@/hooks/classes/useClassById";
import { useUpdateSubject } from "@/hooks/subjects/useUpdateSubject";
import { useDeleteSubject } from "@/hooks/subjects/useDeleteSubject";
import { DeleteSubjectModal } from "@/components/modals/subjects/DeleteSubjectModal";
import { AddSubjectModal } from "@/components/modals/subjects/AddSubjectModal";
import { SubjectModalFormData } from "@/components/forms/schemas/subjectModalSchema";
import { useCreateSubject } from "@/hooks/subjects/useCreateSubject";
import { useBulkCreateSubjects } from "@/hooks/subjects/useBulkCreateSubjects";
import { useModal } from "@/hooks/useModal";
import toast from "react-hot-toast";
import { Spinner } from "@/components/ui";
import { downloadCsvTemplate } from "@/lib/csv/subjects";
import { Subject } from "@/types/subject";

export default function SubjectsPage() {
  const params = useParams();
  const router = useRouter();
  const classId = params.classId as string;
  
  const { data: classResponse, isLoading: loadingClass } = useClassById(classId);
  const { data: subjectsData, isLoading: loadingSubjects, refetch } = useSubjectsByClass(classId);
  
  const classDetails = classResponse?.data || null;
  const subjects: ClassSubjectDetails[] = subjectsData || [];
  
  const [selectedSubject, setSelectedSubject] = useState<ClassSubjectDetails | null>(null);
  const deleteModal = useModal();
  const addSubjectModal = useModal();

  const updateSubjectMutation = useUpdateSubject({
    onSuccess: () => {
      toast.success("Matière modifiée avec succès !");
    },
  });

  const deleteSubjectMutation = useDeleteSubject({
    onSuccess: () => {
      toast.success("Matière supprimée avec succès !");
      deleteModal.onClose();
      setSelectedSubject(null);
    },
  });

  const createSubjectMutation = useCreateSubject(classId || "", {
    onSuccess: () => {
      toast.success("Matière créée avec succès !");
      addSubjectModal.onClose();
      refetch();
    },
  });

  const bulkCreateSubjectsMutation = useBulkCreateSubjects(classId || "", {
    onSuccess: () => {
      addSubjectModal.onClose();
      refetch();
    },
  });

  const handleEdit = async (row: EditableSubject, index: number) => {
    if (!row.id) return;

    // Dates are already in YYYY-MM-DD format from the table
    const requestData = {
      name: row.name,
      instructorName: row.instructorName?.trim() || null,
      instructorEmail: row.instructorEmail?.trim() || null,
      firstCourseDate: row.firstCourseDate || null,
      lastCourseDate: row.lastCourseDate || null,
    };

    await updateSubjectMutation.mutateAsync({
      id: row.id,
      data: requestData,
    });
  };

  const handleDeleteRequest = (row: EditableSubject) => {
    const subject: ClassSubjectDetails = {
      ...row,
    };
    setSelectedSubject(subject);
    deleteModal.onOpen();
  };

  const handleConfirmDelete = async () => {
    if (selectedSubject?.id) {
      await deleteSubjectMutation.mutateAsync(selectedSubject.id);
    }
  };

  const handleAddSubjectSubmit = async (data: SubjectModalFormData) => {
    if (!classId) {
      toast.error("Classe non trouvée");
      return;
    }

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

  const handleValidate = () => {
    router.push("/classes");
  };

  const handleBackToUploads = () => {
    if (classId) {
      router.push(`/classes/subjects/new?classId=${classId}`);
    } else {
      router.push("/classes");
    }
  };

  const handleDownloadTemplate = () => {
    downloadCsvTemplate();
  };

  const handleImportCSVCallback = useCallback(async (subjects: Subject[]) => {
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
    } catch (error) {
      // Error is already handled by the hook
    }
  }, [classId, bulkCreateSubjectsMutation]);

  // Use refs to keep stable references
  const mutationRef = useRef(bulkCreateSubjectsMutation);
  const classIdRef = useRef(classId);
  
  useEffect(() => {
    mutationRef.current = bulkCreateSubjectsMutation;
    classIdRef.current = classId;
  }, [bulkCreateSubjectsMutation, classId]);

  // Listen for CSV import event from modal
  useEffect(() => {
    const handleCsvImport = async (event: Event) => {
      const customEvent = event as CustomEvent<Subject[]>;
      console.log("Received csv-subjects-imported event with subjects:", customEvent.detail);
      
      if (!customEvent.detail || !Array.isArray(customEvent.detail)) {
        console.error("Invalid event data:", customEvent.detail);
        toast.error("Erreur: données invalides reçues");
        return;
      }

      const subjects = customEvent.detail;
      const currentClassId = classIdRef.current;
      
      if (!currentClassId) {
        toast.error("Classe non trouvée");
        return;
      }

      if (subjects.length === 0) {
        toast.error("Aucune matière à importer");
        return;
      }

      console.log("Calling bulkCreateSubjectsMutation with", subjects.length, "subjects");
      try {
        await mutationRef.current.mutateAsync(subjects);
        console.log("Import completed successfully");
      } catch (error) {
        console.error("Error importing subjects:", error);
        // Error is already handled by the hook
      }
    };

    console.log("Setting up csv-subjects-imported event listener for classId:", classId);
    window.addEventListener('csv-subjects-imported', handleCsvImport);
    return () => {
      console.log("Removing csv-subjects-imported event listener");
      window.removeEventListener('csv-subjects-imported', handleCsvImport);
    };
  }, []); // Empty deps - listener is always active, refs are updated separately

  type EditableSubject = ClassSubjectDetails;
  const editableSubjects: EditableSubject[] = subjects;

  const columns: Column<EditableSubject>[] = [
    { 
      key: "name", 
      label: "Matière",
      editable: true,
    },
    { 
      key: "instructorName",
      label: "Nom de l'intervenant",
      editable: true,
    },
    { 
      key: "instructorEmail",
      label: "Email de l'intervenant",
      editable: true,
    },
    {
      key: "firstCourseDate",
      label: "Date du premier cours",
      editable: true,
      render: (value) => <span>{value ? formatDate(value) : "-"}</span>,
    },
    {
      key: "lastCourseDate",
      label: "Date du dernier cours",
      editable: true,
      render: (value) => <span>{value ? formatDate(value) : "-"}</span>,
    },
  ];

  if (loadingClass || loadingSubjects) {
    return (
      <div className="bg-background min-h-screen">
        <main className="pt-24 px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <Spinner message="Chargement des matières..." />
          </div>
        </main>
      </div>
    );
  }

  if (!classDetails) {
    return (
      <div className="bg-background min-h-screen">
        <main className="px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <h1 className="text-2xl font-title text-content mb-2">
                Classe non trouvée
              </h1>
              <p className="text-sm text-muted-foreground font-content mb-6">
                La classe que vous recherchez n'existe pas ou a été supprimée.
              </p>
              <Button
                onClick={() => router.push("/classes")}
                className="px-4 py-2 bg-secondary-dark text-content rounded-lg font-content"
              >
                Retour aux classes
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background ">
      <main>
        <button
          onClick={handleBackToUploads}
          className="flex items-center gap-[13px] mb-6 group"
        >
          <div className="relative w-[43px] h-[43px]">
            <div className="absolute inset-0 bg-white rounded-full border border-gris-10 flex items-center justify-center group-hover:bg-gray-50 transition-colors">
              <ArrowUpLeft className="w-4 h-4 text-content" />
            </div>
          </div>
          <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
            Retour aux uploads des matières
          </span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
          <h1 className="text-2xl font-title text-subtitle flex items-baseline gap-2">
            Mes matières
            <span className="font-content text-base font-regular">{classDetails.name}</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <Button
              variant="outline"
              onClick={() => addSubjectModal.onOpen()}
              className="w-full sm:w-auto h-[56px] px-[26px] gap-[29px] rounded-lg border bg-white border-gris-10 bg-gris-2 hover:bg-gris-2/80"
            >
              <span>Ajouter une matière</span>
              <Plus className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleValidate}
              className="w-full sm:w-auto h-[56px] px-[26px] gap-[29px] rounded-lg bg-secondary-dark hover:bg-secondary-dark/90 text-content"
            >
              <span>Valider</span>
              <MoveUpRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="mt-4">
          {subjects.length === 0 ? (
            <div className="bg-white p-8 text-center rounded-lg border border-input-normal">
              <p className="text-content/60">Aucune matière trouvée. Ajoutez votre première matière pour commencer.</p>
            </div>
          ) : (
            <Table<EditableSubject>
              data={editableSubjects}
              columns={columns}
              onEdit={handleEdit}
              onDelete={handleDeleteRequest}
              editableRows={true}
              className="bg-white"
            />
          )}
        </div>

        <AddSubjectModal
          open={addSubjectModal.open}
          onOpenChange={addSubjectModal.onOpenChange}
          onSubmit={handleAddSubjectSubmit}
          onCancel={() => addSubjectModal.onClose()}
          onImportCSV={handleImportCSVCallback}
          onDownloadTemplate={handleDownloadTemplate}
          classId={classId}
        />

        <DeleteSubjectModal
          open={deleteModal.open}
          onOpenChange={deleteModal.onOpenChange}
          onDelete={handleConfirmDelete}
          onCancel={() => {
            deleteModal.onClose();
            setSelectedSubject(null);
          }}
        />
      </main>
    </div>
  );
}

