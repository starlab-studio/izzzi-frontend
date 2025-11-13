"use client";

import * as React from "react";
import { AlertBanner } from "@/components/ui/alert-banner";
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
import {
  feedbackSubjects,
  feedbackTrial,
} from "@/data/feedbackData";
import { FeedbackSubject, SortOption, FilterOption } from "@/types/feedback";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = React.useState<"ongoing" | "finished">("ongoing");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortOption>("plus_recent");
  const [filterBy, setFilterBy] = React.useState<FilterOption>("tous");
  const [showAlertsOnly, setShowAlertsOnly] = React.useState(false);
  const [subjects] = React.useState<FeedbackSubject[]>(feedbackSubjects);
  const { trialEndDate, isTrialActive } = feedbackTrial;

  // Filter subjects
  const filteredSubjects = React.useMemo(() => {
    let filtered = subjects;

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(
        (subject) =>
          subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          subject.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
          subject.code.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by form type
    if (filterBy === "pendant_cours") {
      filtered = filtered.filter((subject) => subject.formType === "during");
    } else if (filterBy === "fin_cours") {
      filtered = filtered.filter((subject) => subject.formType === "end");
    }

    // Filter by alerts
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
    console.log("View all alerts:", subjectId);
  };

  const handleViewMore = (subjectId: string) => {
    console.log("View more:", subjectId);
  };

  const handleCreateSubject = () => {
    console.log("Create subject");
  };

  const handleCreateClass = () => {
    console.log("Create class");
  };

  return (
    <div className="bg-background min-h-screen pb-12">
      <div className="px-4 sm:px-[50px]">
        {/* Trial Banner */}
        <div className="pt-0 pb-6">
          <AlertBanner
            variant={isTrialActive ? "trial-active" : "trial-ended"}
            message={
              isTrialActive
                ? `Période d'essai en cours :<br />tout est illimité jusqu'au ${trialEndDate}.`
                : "Période d'essai terminée :<br />changez de plan pour débloquer les retours illimités"
            }
          />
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
            <Select value={sortBy} onValueChange={(value: string) => setSortBy(value as SortOption)}>
              <SelectTrigger className="w-full sm:w-[230px]">
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plus_recent">Plus récent</SelectItem>
                <SelectItem value="plus_anciens">Plus anciens</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterBy} onValueChange={(value: string) => setFilterBy(value as FilterOption)}>
              <SelectTrigger className="w-full sm:w-[230px]">
                <SelectValue placeholder="Filtrer par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tous">Tous</SelectItem>
                <SelectItem value="pendant_cours">Pendant le cours</SelectItem>
                <SelectItem value="fin_cours">Fin du cours</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2.5">
              <ToggleSwitch checked={showAlertsOnly} onCheckedChange={setShowAlertsOnly} />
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
      </div>
    </div>
  );
}
