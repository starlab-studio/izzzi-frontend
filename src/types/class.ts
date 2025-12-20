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
  instructorName: string | null;
  instructorEmail: string | null;
  firstCourseDate: string | null;
  lastCourseDate: string | null;
  formType?: FormType | null;
  feedbackMoments: FeedbackMoment[]; // Legacy, will be replaced by quizzes
  quizzes?: Array<{
    id: string;
    type: "during_course" | "after_course";
    status: "draft" | "active" | "closed";
    publicUrl: string | null;
    qrCodeUrl: string | null;
    responseCount?: number;
    hasBeenSent?: boolean;
    totalStudents?: number;
    newStudentsCount?: number;
    toRemindCount?: number;
  }>;
}

export interface ClassDetails {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  student_count: number;
  status: "active" | "archived";
  created_at: string;
  updated_at: string;
  archived_at: string | null;
  students: Array<{
    id: string;
    email: string;
  }>;
  // Legacy fields for backward compatibility
  archivedAt?: string | null;
  studentsCount?: number;
  studentEmails?: string[];
  plan?: "izzzi" | "super-izzzi";
  trialEndsAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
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
  status: "active" | "archived";
  archivedAt: string | null;
  accessToken: string;
  isActive: boolean;
  organizationId: string;
  userId: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface ClassStudent {
  id: string;
  classId: string;
  email: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface ClassListResponse {
  success: boolean;
  data: ClassDetails[];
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

