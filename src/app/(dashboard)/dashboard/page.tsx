"use client";

import * as React from "react";
import { Info, Search } from "lucide-react";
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
import { FeedbackSubject, SortOption, FilterOption } from "@/types/feedback";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = React.useState<"ongoing" | "finished">("ongoing");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortOption>("plus_recent");
  const [filterBy, setFilterBy] = React.useState<FilterOption>("tous");
  const [showAlertsOnly, setShowAlertsOnly] = React.useState(false);
  
  // Simulated data - replace with actual API call
  const [subjects, setSubjects] = React.useState<FeedbackSubject[]>([
    {
      id: "1",
      name: "UI design",
      code: "A3UI",
      teacher: "Zoé Doe",
      formType: "end",
      feedbackCount: 17,
      score: 7.8,
      alertsCount: 3,
      alerts: [
        {
          id: "1",
          type: "negative",
          number: "1/3",
          content:
            "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
          timestamp: "Il y a 2 heures",
        },
      ],
      summary:
        "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
      trialInfo:
        "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
      hasVisibleRetours: true,
    },
    {
      id: "2",
      name: "UI design",
      code: "A3UI",
      teacher: "Zoé Doe",
      formType: "during",
      feedbackCount: 17,
      score: 7.8,
      alertsCount: 3,
      alerts: [
        {
          id: "1",
          type: "positive",
          number: "1/2",
          content:
            "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
          timestamp: "Il y a 2 heures",
        },
      ],
      summary:
        "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
      trialInfo:
        "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
      hasVisibleRetours: true,
    },
    {
      id: "3",
      name: "UI design",
      code: "A3UI",
      teacher: "Zoé Doe",
      formType: "end",
      feedbackCount: 17,
      score: 7.8,
      alertsCount: 3,
      alerts: [
        {
          id: "1",
          type: "negative",
          number: "1/3",
          content:
            "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
          timestamp: "Il y a 2 heures",
        },
      ],
      summary:
        "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
      trialInfo:
        "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
      hasVisibleRetours: true,
    },
    {
      id: "4",
      name: "UI design",
      code: "A3UI",
      teacher: "Zoé Doe",
      formType: "during",
      feedbackCount: 17,
      score: 7.8,
      alertsCount: 0,
      alerts: [],
      summary:
        "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
      trialInfo:
        "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
      hasVisibleRetours: true,
    },
    {
      id: "5",
      name: "UI design",
      code: "A3UI",
      teacher: "Zoé Doe",
      formType: "end",
      feedbackCount: 17,
      score: 7.8,
      alertsCount: 0,
      alerts: [],
      summary:
        "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
      trialInfo:
        "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
      hasVisibleRetours: true,
    },
    {
      id: "6",
      name: "UI design",
      code: "A3UI",
      teacher: "Zoé Doe",
      formType: "during",
      feedbackCount: 17,
      score: 7.8,
      alertsCount: 0,
      alerts: [],
      summary:
        "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
      trialInfo:
        "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
      hasVisibleRetours: true,
    },
  ]);

  const trialEndDate = "18 septembre 2025";
  const isTrialActive = true; // Change to false for "trial ended" banner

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
        {isTrialActive ? (
          <div className="pt-0 pb-6">
            <div className="bg-primary-light/20 border border-primary-light rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Info className="w-[26px] h-[26px] text-primary-light flex-shrink-0" />
                <p className="text-[12px] font-bold font-content text-primary-light">
                  Période d'essai en cours :<br />
                  tout est illimité jusqu'au {trialEndDate}.
                </p>
              </div>
              <button className="flex items-center gap-2.5 text-sm sm:text-base font-content text-primary-light hover:opacity-80 transition-opacity whitespace-nowrap">
                Je passe au plan Super Izzzi
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-shrink-0"
                >
                  <path
                    d="M3.67 11.06L11.06 3.67M11.06 3.67H5.61M11.06 3.67V9.12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        ) : (
          <div className="pt-0 pb-6">
            <div className="bg-primary-dark/20 border border-primary-dark rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Info className="w-[26px] h-[26px] text-primary-dark flex-shrink-0" />
                <p className="text-[12px] font-bold font-content text-primary-dark">
                  Période d'essai terminée :<br />
                  changez de plan pour débloquer les retours illimités
                </p>
              </div>
              <button className="flex items-center gap-2.5 text-sm sm:text-base font-content text-primary-dark hover:opacity-80 transition-opacity whitespace-nowrap">
                Je passe au plan Super Izzzi
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-shrink-0"
                >
                  <path
                    d="M3.67 11.06L11.06 3.67M11.06 3.67H5.61M11.06 3.67V9.12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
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
