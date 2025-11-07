// Types pour la gestion des classes et matières

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface FormType {
  id: string;
  name: string;
  description?: string;
}

export interface FeedbackMoment {
  id: string;
  type: "during" | "end";
  label: string;
  icon: "clock" | "check";
  formLink: string;
  qrCodeUrl?: string;
  feedbackStats: {
    received: number;
    total: number;
    visible?: number;
    hidden?: number;
  };
  canEdit: boolean;
  lastReminderSent?: string | null;
}

export interface Subject {
  id: string;
  name: string;
  teacher: Teacher;
  startDate: string;
  endDate: string;
  formType?: FormType | null;
  feedbackMoments: FeedbackMoment[];
}

export interface ClassDetails {
  id: string;
  name: string;
  code: string;
  studentsCount: number;
  subjects: Subject[];
  plan: "izzzi" | "super-izzzi";
  trialEndsAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ClassAlert {
  type: "info" | "warning" | "success" | "error";
  title: string;
  message: string;
  dismissible?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}





