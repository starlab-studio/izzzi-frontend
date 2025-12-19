"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { ClassDetails, ClassSubjectDetails } from "@/types/class";
import { ArchivedSubjectRow } from "@/components/classes";
import { MoveUpLeft, Download } from "lucide-react";
import { Button, Spinner } from "@/components/ui";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { useClassById } from "@/hooks/classes/useClassById";
import { useSubjectsByClass } from "@/hooks/subjects";

export default function ArchivedClassDetailPage() {
  const params = useParams();
  const router = useRouter();
  const classId = params.classId as string;

  const { data: classResponse, isLoading: loading, error: fetchError } = useClassById(classId);
  const { data: subjectsData, isLoading: loadingSubjects } = useSubjectsByClass(classId);
  
  // Backend returns ClassDetails without subjects (subjects are retrieved separately)
  // This follows clean architecture: separation of concerns between Class and Subject modules
  const classDetails: ClassDetails | null = classResponse?.data || null;
  
  // Subjects are retrieved from dedicated endpoint (GetSubjectsByClass)
  const subjects: ClassSubjectDetails[] = subjectsData || [];

  const handleBack = () => {
    router.push("/classes?tab=archived");
  };

  const handleCopyLink = (link: string) => {
    console.log("Link copied:", link);
  };

  const handleDownloadQR = (qrUrl: string) => {
    console.log("Download QR code:", qrUrl);
    window.open(qrUrl, "_blank");
  };

  const handleViewFeedback = (subjectId: string, momentId: string) => {
    console.log("View feedback:", { subjectId, momentId });
    router.push(`/classes/archived/${classId}/feedback/${momentId}`);
  };

  const handleExportClass = () => {
    console.log("Export class as PDF:", classId);
    // TODO: Implement PDF export
    alert("Export PDF fonctionnalité à implémenter");
  };

  if (loading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <Spinner message="Chargement des détails de la classe archivée..." />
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
                onClick={() => router.push("/classes?tab=archived")}
                className="px-4 py-2 bg-secondary-dark text-content rounded-lg font-content"
              >
                Retour aux classes archivées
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
          <div className="pt-6 pb-10 sm:pb-14">
            <button
              onClick={handleBack}
              className="flex items-center gap-3 group"
            >
              <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
                <MoveUpLeft className="w-4 h-4 text-content" />
              </div>
              <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
                Retour à mes classes archivées
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-10">
            <div className="flex flex-col gap-2">
              <h1 className="font-title text-[28px] sm:text-[32px] text-content leading-none">
                {classDetails!.name}
              </h1>
              <p className="font-content text-sm sm:text-base text-content">
                {classDetails!.student_count || classDetails!.studentsCount || 0} étudiants
              </p>
            </div>

            <Button
              onClick={handleExportClass}
              variant="outline"
              className="bg-white border-input-default hover:bg-background text-content font-content text-base px-6 py-4 h-auto rounded-lg flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              Exporter la classe (PDF)
              <Download className="w-4 h-4" />
            </Button>
          </div>

          {/* Subjects Table */}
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
                  </tr>
                </thead>
                <tbody>
                  {subjects.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center">
                        <p className="text-sm text-muted-foreground font-content">
                          Aucune matière trouvée dans cette classe archivée.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    subjects.map((subject) => (
                      <ArchivedSubjectRow
                        key={subject.id}
                        subject={subject}
                        onCopyLink={handleCopyLink}
                        onDownloadQR={handleDownloadQR}
                        onViewFeedback={handleViewFeedback}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
