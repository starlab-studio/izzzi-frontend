"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { SubjectCard, EmptyFeedbackState } from "@/components/dashboard";
import { SearchBar } from "@/components/ui/searchbar";
import { ToggleSwitch } from "@/components/ui/toggle-switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { RoleGuard } from "@/components/auth/RoleGuard";
import {
  FeedbackSummaryModal,
  AlertsModal,
  CommentModal,
  AlertCommentsModal,
} from "@/components/modals";
import { useModal } from "@/hooks/useModal";
import { SortOption, FilterOption } from "@/types/feedback";
import { cn } from "@/lib/utils";
import ErrorAlert from "@/components/ErrorAlert";
import { getErrorMessage } from "@/lib/helpers/errorHandler";
import {
  useFeedbackSubjects,
  useSendReminderBySubject,
} from "@/hooks/feedback";
import {
  useCommentOnAlert,
  useSendMessageForAlert,
  useMarkAlertAsProcessed,
} from "@/hooks/feedback/useFeedbackAlerts";
import { useGenerateSummary } from "@/hooks/feedback/useGenerateSummary";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { QuizService } from "@/services/quiz.service";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useRoleAccess } from "@/hooks/auth/useRoleAccess";
import { useEffect } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const { currentOrganizationId } = useCurrentOrganization();
  const analytics = useAnalytics();
  const { role } = useRoleAccess();
  const [activeTab, setActiveTab] = React.useState<"ongoing" | "finished">(
    "ongoing"
  );

  // Track dashboard viewed
  useEffect(() => {
    const dashboardType =
      role === "admin" || role === "super_admin"
        ? "admin"
        : role === "learning_manager"
        ? "teacher"
        : "admin";
    analytics.reports.dashboardViewed(dashboardType);
  }, [analytics, role]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortOption>("plus_recent");
  const [filterBy, setFilterBy] = React.useState<FilterOption>("tous");
  const [showAlertsOnly, setShowAlertsOnly] = React.useState(false);

  const {
    data: subjectsData,
    isLoading,
    error,
  } = useFeedbackSubjects({
    tab: activeTab,
    search: searchQuery,
    sort: sortBy,
    filter: filterBy,
  });

  const feedbackSummaryModal = useModal();
  const alertsModal = useModal();
  const commentModal = useModal();
  const alertCommentsModal = useModal();
  const [selectedSubjectId, setSelectedSubjectId] = React.useState<
    string | null
  >(null);
  const [selectedAlertId, setSelectedAlertId] = React.useState<string | null>(
    null
  );
  const [selectedAlertIdForComments, setSelectedAlertIdForComments] =
    React.useState<string | null>(null);
  const [showSuccessToast, setShowSuccessToast] = React.useState(false);
  const [reminderError, setReminderError] = React.useState<string | null>(null);

  const sendMessageMutation = useSendMessageForAlert();
  const markProcessedMutation = useMarkAlertAsProcessed();
  const commentMutation = useCommentOnAlert();
  const generateSummaryMutation = useGenerateSummary();

  const sendReminderBySubjectMutation = useSendReminderBySubject({
    onSuccess: (data) => {
      if (data.success) {
        toast.success(
          data.message ||
            `Rappels envoyés pour ${data.totalQuizzes} quiz${
              data.totalQuizzes > 1 ? "s" : ""
            }`
        );
        setReminderError(null);
      } else {
        const errorMessage =
          data.message || "Erreur lors de l'envoi des rappels";
        setReminderError(errorMessage);
        if (data.errors && data.errors.length > 0) {
          setReminderError(data.errors.join(", "));
        }
      }
    },
    onError: (error) => {
      const errorMessage =
        getErrorMessage(error) || "Erreur lors de l'envoi des rappels";
      setReminderError(errorMessage);
      console.error("Error sending reminder by subject:", error);
    },
  });

  const filteredSubjects = React.useMemo(() => {
    const subjects = subjectsData || [];

    if (showAlertsOnly) {
      return subjects.filter((subject) => subject.alertsCount > 0);
    }

    return subjects;
  }, [subjectsData, showAlertsOnly]);

  const selectedSubject = selectedSubjectId
    ? filteredSubjects.find((s) => s.id === selectedSubjectId)
    : null;

  const handleViewFeedback = async (subjectId: string) => {
    if (!currentOrganizationId) {
      toast.error("Organisation non disponible");
      return;
    }

    const subject = filteredSubjects.find((s) => s.id === subjectId);
    if (!subject) {
      toast.error("Matière non trouvée");
      return;
    }

    const realSubjectId =
      subject.subjectId ||
      (subjectId.includes("_") ? subjectId.split("_")[0] : subjectId);

    try {
      const quizzes = await QuizService.getQuizzesBySubject(
        realSubjectId,
        currentOrganizationId
      );

      if (!quizzes || quizzes.length === 0) {
        toast.error("Aucun quiz disponible pour cette matière");
        return;
      }

      let selectedQuiz: (typeof quizzes)[0] | undefined;

      if (subject.formType === "end") {
        selectedQuiz = quizzes.find((q) => q.type === "after_course");
      } else if (subject.formType === "during") {
        selectedQuiz = quizzes.find((q) => q.type === "during_course");
      }

      if (!selectedQuiz) {
        selectedQuiz = quizzes[0];
      }

      router.push(`/dashboard/quizzes/${selectedQuiz.id}/statistics`);
    } catch (error) {
      toast.error("Erreur lors de la récupération des quiz");
      console.error("Error fetching quizzes:", error);
    }
  };

  const handleRemindStudents = async (subjectId: string) => {
    const subject = filteredSubjects.find((s) => s.id === subjectId);
    if (!subject) {
      toast.error("Matière non trouvée");
      return;
    }

    const realSubjectId =
      subject.subjectId ||
      (subjectId.includes("_") ? subjectId.split("_")[0] : subjectId);

    try {
      await sendReminderBySubjectMutation.mutateAsync(realSubjectId);
    } catch (error) {
      // Error handling is done in onError callback
      console.error("Error in handleRemindStudents:", error);
    }
  };

  const handleViewAllAlerts = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    alertsModal.onOpen();
  };

  const handleViewMore = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    feedbackSummaryModal.onOpen();
  };

  const handleGenerateSummary = async (
    subjectIdOrFullId: string,
    formType?: string
  ) => {
    try {
      let subjectId = subjectIdOrFullId;
      if (subjectIdOrFullId.includes("_")) {
        subjectId = subjectIdOrFullId.split("_")[0];
      }

      await generateSummaryMutation.mutateAsync({
        subjectId,
        formType: formType as "during" | "end" | undefined,
      });
    } catch (error) {
      console.error("Error in handleGenerateSummary:", error);
    }
  };

  const handleComment = (alertId: string) => {
    if (!selectedSubjectId) return;
    setSelectedAlertId(alertId);
    commentModal.onOpen();
  };

  const handleViewComments = (alertId: string) => {
    if (!selectedSubjectId) return;
    setSelectedAlertIdForComments(alertId);
    alertCommentsModal.onOpen();
  };

  const handleCommentSubmit = async (comment: string) => {
    if (
      !selectedSubjectId ||
      !selectedAlertId ||
      !selectedSubject ||
      !currentOrganizationId
    )
      return;
    const realSubjectId =
      selectedSubject.subjectId ||
      (selectedSubjectId.includes("_")
        ? selectedSubjectId.split("_")[0]
        : selectedSubjectId);
    try {
      await commentMutation.mutateAsync({
        organizationId: currentOrganizationId,
        subjectId: realSubjectId,
        alertId: selectedAlertId,
        comment,
      });
      toast.success("Commentaire ajouté avec succès");
      commentModal.onClose();
      setSelectedAlertId(null);
    } catch (error) {
      console.error("Error commenting on alert:", error);
      toast.error("Erreur lors de l'ajout du commentaire");
    }
  };

  const handleSendMessage = async (alertId: string) => {
    if (!selectedSubjectId || !selectedSubject || !currentOrganizationId)
      return;
    const realSubjectId =
      selectedSubject.subjectId ||
      (selectedSubjectId.includes("_")
        ? selectedSubjectId.split("_")[0]
        : selectedSubjectId);
    try {
      await sendMessageMutation.mutateAsync({
        organizationId: currentOrganizationId,
        subjectId: realSubjectId,
        alertId,
      });
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleMarkAsProcessed = async (alertId: string, processed: boolean) => {
    if (!selectedSubjectId || !selectedSubject || !currentOrganizationId)
      return;
    const realSubjectId =
      selectedSubject.subjectId ||
      (selectedSubjectId.includes("_")
        ? selectedSubjectId.split("_")[0]
        : selectedSubjectId);
    try {
      await markProcessedMutation.mutateAsync({
        organizationId: currentOrganizationId,
        subjectId: realSubjectId,
        alertId,
        processed,
      });
      toast.success(
        processed
          ? "Alerte marquée comme traitée"
          : "Alerte marquée comme non traitée"
      );
    } catch (error) {
      console.error("Error marking alert as processed:", error);
      toast.error("Erreur lors de la mise à jour de l'alerte");
    }
  };

  const handleCreateSubject = () => {
    router.push("/classes/subjects/new");
  };

  const handleCreateClass = () => {
    router.push("/classes/create-class");
  };

  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <div>
        <div>
          <div className="pt-0 pb-6">
            <SubscriptionAlertBanner />
          </div>

          {/* Error Alert */}
          {reminderError && (
            <div className="mb-6">
              <ErrorAlert message={reminderError} />
            </div>
          )}

          {/* Tabs */}
          <div className="flex items-end gap-5 mb-10">
            <button
              onClick={() => setActiveTab("ongoing")}
              className={cn(
                "text-base font-content text-content",
                activeTab === "ongoing" && "font-bold underline"
              )}
            >
              Matières en cours
            </button>
            <button
              onClick={() => setActiveTab("finished")}
              className={cn(
                "text-base font-content text-content",
                activeTab === "finished" && "font-bold underline"
              )}
            >
              Matières terminées
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
            <SearchBar
              placeholder="Rechercher par classe, intervenant, cours..."
              onChange={setSearchQuery}
              containerClassName="w-full lg:w-[425px]"
              height={45}
            />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 lg:gap-5">
              <Select
                value={sortBy}
                onValueChange={(value: string) =>
                  setSortBy(value as SortOption)
                }
              >
                <SelectTrigger className="w-full sm:w-[230px]">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="plus_recent">Plus récent</SelectItem>
                  <SelectItem value="plus_anciens">Plus anciens</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={filterBy}
                onValueChange={(value: string) =>
                  setFilterBy(value as FilterOption)
                }
              >
                <SelectTrigger className="w-full sm:w-[230px]">
                  <SelectValue placeholder="Filtrer par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tous">Tous</SelectItem>
                  <SelectItem value="pendant_cours">
                    Pendant le cours
                  </SelectItem>
                  <SelectItem value="fin_cours">Fin du cours</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center gap-2.5">
                <ToggleSwitch
                  checked={showAlertsOnly}
                  onCheckedChange={setShowAlertsOnly}
                />
                <p className="font-semibold text-[10px] text-content">
                  Afficher les alertes uniquement
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="flex items-center justify-center py-10">
              <p className="text-content">Chargement...</p>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-10">
              <p className="text-red-500">
                Erreur lors du chargement des données
              </p>
            </div>
          ) : filteredSubjects.length === 0 ? (
            <EmptyFeedbackState
              onCreateSubject={handleCreateSubject}
              onCreateClass={handleCreateClass}
            />
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {filteredSubjects.map((subject) => (
                <SubjectCard
                  key={subject.id}
                  subject={subject}
                  onViewFeedback={handleViewFeedback}
                  onRemindStudents={handleRemindStudents}
                  onViewAllAlerts={handleViewAllAlerts}
                  onViewMore={handleViewMore}
                  onGenerateSummary={handleGenerateSummary}
                />
              ))}
            </div>
          )}

          {/* Modals */}
          <FeedbackSummaryModal
            open={feedbackSummaryModal.open}
            onOpenChange={feedbackSummaryModal.onOpenChange}
            summary={
              selectedSubject?.fullSummary || selectedSubject?.summary || ""
            }
            onClose={feedbackSummaryModal.onClose}
          />

          <AlertsModal
            open={alertsModal.open}
            onOpenChange={alertsModal.onOpenChange}
            courseName={selectedSubject?.name || ""}
            courseCode={selectedSubject?.className || ""}
            teacherName={selectedSubject?.teacher || ""}
            alerts={
              selectedSubject?.alerts?.map((alert) => ({
                id: alert.id,
                number: alert.number,
                content: alert.content,
                timestamp: alert.timestamp,
                isProcessed: alert.isProcessed || false,
              })) || []
            }
            showSuccessToast={showSuccessToast}
            onComment={handleComment}
            onViewComments={handleViewComments}
            onSendMessage={handleSendMessage}
            onMarkAsProcessed={handleMarkAsProcessed}
          />

          <AlertCommentsModal
            open={alertCommentsModal.open}
            onOpenChange={alertCommentsModal.onOpenChange}
            alertId={selectedAlertIdForComments}
            subjectId={
              selectedSubject?.subjectId ||
              (selectedSubjectId?.includes("_")
                ? selectedSubjectId.split("_")[0]
                : selectedSubjectId)
            }
          />

          <CommentModal
            open={commentModal.open}
            onOpenChange={commentModal.onOpenChange}
            onComment={handleCommentSubmit}
            isLoading={commentMutation.isPending}
          />
        </div>
      </div>
    </RoleGuard>
  );
}
