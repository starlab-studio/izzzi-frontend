"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ClassDetails, Subject } from "@/types/class";
import { fetchClassDetails } from "@/data/classData";
import { ClassPageHeader, SubjectRow } from "@/components/classes";
import { AlertBanner } from "@/components/ui/alert-banner";
import { Loader2 } from "lucide-react";

export default function ClassDetailPage() {
  const params = useParams();
  const router = useRouter();
  const classId = params.classId as string;

  const [classDetails, setClassDetails] = useState<ClassDetails | null>(null);
  const [filteredSubjects, setFilteredSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadClassDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchClassDetails(classId);
        
        if (!data) {
          setError("Classe non trouvée");
          return;
        }
        
        setClassDetails(data);
        setFilteredSubjects(data.subjects);
      } catch (err) {
        setError("Erreur lors du chargement des détails de la classe");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadClassDetails();
  }, [classId]);

  const handleSearch = (query: string) => {
    if (!classDetails) return;
    
    const lowerQuery = query.toLowerCase();
    const filtered = classDetails.subjects.filter((subject) => {
      const teacherName = `${subject.teacher.firstName} ${subject.teacher.lastName}`.toLowerCase();
      const subjectName = subject.name.toLowerCase();
      return teacherName.includes(lowerQuery) || subjectName.includes(lowerQuery);
    });
    
    setFilteredSubjects(filtered);
  };

  const handleBack = () => {
    router.push("/dashboard/classes");
  };

  const handleAddSubject = () => {
    // TODO: Open modal to add new subject
    console.log("Add subject for class:", classId);
  };

  const handleChooseForm = (subjectId: string) => {
    // TODO: Open modal to choose form type
    console.log("Choose form for subject:", subjectId);
  };

  const handleModifyForm = (subjectId: string) => {
    // TODO: Open modal to modify form type
    console.log("Modify form for subject:", subjectId);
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
    router.push(`/dashboard/classes/${classId}/feedback/${momentId}`);
  };

  const handleEditSubject = (subjectId: string) => {
    // TODO: Open modal to edit subject
    console.log("Edit subject:", subjectId);
  };

  const handleDeleteSubject = (subjectId: string) => {
    // TODO: Confirm and delete subject
    console.log("Delete subject:", subjectId);
  };

  const getTrialAlert = () => {
    if (!classDetails?.trialEndsAt) return null;

    const trialEndDate = new Date(classDetails.trialEndsAt);
    const now = new Date();
    const isTrialEnded = trialEndDate.getTime() < now.getTime();

    const formattedDate = trialEndDate.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    if (isTrialEnded) {
      return (
        <AlertBanner
          variant="trial-ended"
          message="Période d'essai terminée :<br />changez de plan pour débloquer les retours illimités"
        />
      );
    }

    return (
      <AlertBanner
        variant="trial-active"
        message={`Période d'essai en cours :<br />tout est illimité jusqu'au ${formattedDate}.`}
      />
    );
  };

  if (loading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-8 h-8 animate-spin text-primary-dark" />
              <p className="text-sm text-muted-foreground font-content text-center">
                Chargement des détails de la classe...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !classDetails) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
            <div className="text-center">
              <h1 className="text-2xl font-title text-content mb-2">
                {error || "Classe non trouvée"}
              </h1>
              <p className="text-sm text-muted-foreground font-content mb-6">
                La classe que vous recherchez n&apos;existe pas ou a été supprimée.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const trialAlert = getTrialAlert();

  return (
    <div className="bg-background min-h-screen pb-12">
      <div className="px-4 sm:px-[50px]">
        {/* Trial Alert */}
        {trialAlert && <div className="pt-0 pb-6">{trialAlert}</div>}

        {/* Class Header */}
        <div className="pb-6">
          <ClassPageHeader
            className={classDetails.name}
            studentsCount={classDetails.studentsCount}
            onBack={handleBack}
            onAddSubject={handleAddSubject}
            onSearch={handleSearch}
          />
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
                  <th className="px-4 sm:px-6 py-5 sm:py-6 text-center font-title text-xs sm:text-sm text-content leading-tight w-[80px]">
                    {/* Actions */}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSubjects.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center">
                      <p className="text-sm text-muted-foreground font-content">
                        Aucune matière trouvée. Ajoutez votre première matière pour commencer.
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredSubjects.map((subject) => (
                    <SubjectRow
                      key={subject.id}
                      subject={subject}
                      plan={classDetails.plan}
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
      </div>
    </div>
  );
}
