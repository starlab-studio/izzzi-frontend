export type AlertType = "negative" | "positive";

export type FormType = "during" | "end";

export interface Alert {
  id: string;
  type: AlertType;
  number: string;
  content: string;
  timestamp: string;
}

export interface FeedbackSubject {
  id: string;
  subjectId?: string;
  name: string;
  className: string;
  teacher: string;
  formType?: FormType;
  feedbackCount: number;
  score: number;
  alerts: Alert[];
  alertsCount: number;
  summary: string;
  trialInfo: string;
  hasVisibleRetours: boolean;
}

export type SortOption = "plus_recent" | "plus_anciens";
export type FilterOption = "tous" | "pendant_cours" | "fin_cours";
