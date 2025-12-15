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

export interface ClassSubjectDetails {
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
  description?: string | null;
  studentsCount: number;
  studentEmails?: string[];
  subjects: ClassSubjectDetails[];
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

export interface CreateClassRequest {
  className: string;
  studentCount: number;
  studentEmails: string;
  description?: string;
}

export type UpdateClassRequest = Partial<CreateClassRequest>;

export interface CreateClassResponse {
  success: boolean;
  data?: {
    id: string;
    name: string;
    code: string;
    description: string | null;
    numberOfStudents: number;
    studentEmails: string[];
    accessToken: string;
    isActive: boolean;
    organizationId: string;
    userId: string;
    createdAt: string | null;
    updatedAt: string | null;
  };
  errors?: { message: string; context?: Record<string, any> }[];
}

export interface Class {
  id: string;
  name: string;
  code: string;
  description: string | null;
  numberOfStudents: number;
  studentEmails: string[];
  accessToken: string;
  isActive: boolean;
  organizationId: string;
  userId: string;
  createdAt: string | null;
  updatedAt: string | null;
}
export interface ClassListResponse {
  success: boolean;
  data: Class[];
  errors?: { message: string; context?: Record<string, any> }[];
}

export interface ArchiveClassResponse {
  success: boolean;
  message?: string;
}

export interface ExportClassResponse {
  success: boolean;
  pdfUrl?: string;
  message?: string;
}

export interface ClassSubject {
  id: number;
  name: string;
  is_active: boolean;
  user_classes_id: number;
  created_at: string;
  updated_at: string;
}

