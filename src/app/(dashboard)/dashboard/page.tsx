"use client";

import * as React from "react";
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
import { FeedbackSummaryModal, AlertsModal } from "@/components/modals";
import { useModal } from "@/hooks/useModal";
import { feedbackSubjects } from "@/data/feedbackData";
import { FeedbackSubject, SortOption, FilterOption } from "@/types/feedback";
import { cn } from "@/lib/utils";
import { useFeedbackSummary, useSubjectAlerts } from "@/hooks/feedback";
import {
  useCommentOnAlert,
  useSendMessageForAlert,
  useMarkAlertAsProcessed,
} from "@/hooks/feedback/useFeedbackAlerts";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = React.useState<"ongoing" | "finished">(
    "ongoing"
  );
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortOption>("plus_recent");
  const [filterBy, setFilterBy] = React.useState<FilterOption>("tous");
  const [showAlertsOnly, setShowAlertsOnly] = React.useState(false);
  const [subjects] = React.useState<FeedbackSubject[]>(feedbackSubjects);

  // Modals
  const feedbackSummaryModal = useModal();
  const alertsModal = useModal();
  const [selectedSubjectId, setSelectedSubjectId] = React.useState<
    string | null
  >(null);
  const [showSuccessToast, setShowSuccessToast] = React.useState(false);

  const { data: feedbackSummary } = useFeedbackSummary(selectedSubjectId || "");
  const { data: alertsData } = useSubjectAlerts(
    selectedSubjectId || "",
    !!selectedSubjectId
  );
  const commentMutation = useCommentOnAlert();
  const sendMessageMutation = useSendMessageForAlert();
  const markProcessedMutation = useMarkAlertAsProcessed();

  const filteredSubjects = React.useMemo(() => {
    let filtered = subjects;

    if (searchQuery) {
      filtered = filtered.filter(
        (subject) =>
          subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          subject.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
          subject.code.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterBy === "pendant_cours") {
      filtered = filtered.filter((subject) => subject.formType === "during");
    } else if (filterBy === "fin_cours") {
      filtered = filtered.filter((subject) => subject.formType === "end");
    }

    if (showAlertsOnly) {
      filtered = filtered.filter((subject) => subject.alertsCount > 0);
    }

    // Sort
    if (sortBy === "plus_recent") {
      // Sort by most recent (reverse order for now)
      filtered = [...filtered].reverse();
    }

    return filtered;
  }, [subjects, searchQuery, filterBy, showAlertsOnly, sortBy]);

  const handleViewFeedback = (subjectId: string) => {
    console.log("View feedback:", subjectId);
  };

  const handleRemindStudents = (subjectId: string) => {
    console.log("Remind students:", subjectId);
  };

  const handleViewAllAlerts = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    alertsModal.onOpen();
  };

  const handleViewMore = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    feedbackSummaryModal.onOpen();
  };

  const handleComment = (alertId: string) => {
    if (!selectedSubjectId) return;
    // TODO: Ouvrir un modal de commentaire ou implémenter la logique
    console.log("Comment on alert:", alertId);
  };

  const handleSendMessage = async (alertId: string) => {
    if (!selectedSubjectId) return;
    try {
      await sendMessageMutation.mutateAsync({
        subjectId: selectedSubjectId,
        alertId,
      });
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleMarkAsProcessed = async (alertId: string, processed: boolean) => {
    if (!selectedSubjectId) return;
    try {
      await markProcessedMutation.mutateAsync({
        subjectId: selectedSubjectId,
        alertId,
        processed,
      });
    } catch (error) {
      console.error("Error marking alert as processed:", error);
    }
  };

  const selectedSubject = selectedSubjectId
    ? subjects.find((s) => s.id === selectedSubjectId)
    : null;

  const handleCreateSubject = () => {
    console.log("Create subject");
  };

  const handleCreateClass = () => {
    console.log("Create class");
  };

  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <div>
        <div>
          <div className="pt-0 pb-6">
            <SubscriptionAlertBanner />
          </div>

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
          {filteredSubjects.length === 0 ? (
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
                />
              ))}
            </div>
          )}

          {/* Modals */}
          <FeedbackSummaryModal
            open={feedbackSummaryModal.open}
            onOpenChange={feedbackSummaryModal.onOpenChange}
            summary={feedbackSummary?.summary || selectedSubject?.summary || ""}
            onClose={feedbackSummaryModal.onClose}
          />

          <AlertsModal
            open={alertsModal.open}
            onOpenChange={alertsModal.onOpenChange}
            courseName={selectedSubject?.name || ""}
            courseCode={selectedSubject?.code || ""}
            teacherName={selectedSubject?.teacher || ""}
            alerts={
              alertsData?.alerts?.map((alert: any) => ({
                id: alert.id || String(Math.random()),
                number: alert.number || "1/1",
                content: alert.content || alert.text || "",
                timestamp: alert.timestamp || "Il y a quelques instants",
                isProcessed: alert.isProcessed || false,
              })) ||
              selectedSubject?.alerts?.map((alert) => ({
                id: alert.id,
                number: alert.number,
                content: alert.content,
                timestamp: alert.timestamp,
                isProcessed: false,
              })) ||
              []
            }
            showSuccessToast={showSuccessToast}
            onComment={handleComment}
            onSendMessage={handleSendMessage}
            onMarkAsProcessed={handleMarkAsProcessed}
          />
        </div>
      </div>
    </RoleGuard>
  );
}
