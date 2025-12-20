export type QuestionType = 'text' | 'single_choice' | 'multiple_choice' | 'rating';
export type QuizType = 'during_course' | 'after_course';
export type QuizStatus = 'draft' | 'active' | 'archived';

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
}

export interface Question {
  id: number;
  text: string;
  type: QuestionType;
  options?: QuestionOption[]; 
  orderIndex: number;
  isRequired: boolean;
  category: "global" | "course" | "instructor";
  createdAt: string;
  updatedAt: string;
}

export interface Quiz {
  id: string;
  type: QuizType;
  status: "draft" | "active" | "closed";
  subject: {
    id: string;
    name: string;
    class: {
      id: string;
      name: string;
    };
    organization: {
      id: string;
      name: string;
    };
  };
  template: {
    id: string;
    name: string;
    questions: Array<{
      id: string;
      text: string;
      type: "stars" | "radio" | "checkbox" | "textarea";
      options: string[] | null;
      validationRules: {
        required?: boolean;
        min_length?: number;
        max_length?: number;
      } | null;
      orderIndex: number;
      category: "global" | "course" | "instructor";
    }>;
  };
  title?: string;
  slug?: string;
  qrCodeUrl?: string;
  publicUrl?: string;
  activatedAt?: string;
  expiresAt?: string;
  createdAt?: string;
  updatedAt?: string;
  subjectId?: number;
  classId?: number;
  userId?: number;
  questions?: Question[];
}

export interface QuizFormData {
  title: string;
  type: QuizType;
  questions: Omit<Question, 'id' | 'createdAt' | 'updatedAt'>[];
}

export interface SubmitQuizResponse {
  responseId: number;
  success: boolean;
  message?: string;
}

export interface QuizResponse {
  questionId: string | number;
  valueText?: string;
  valueNumber?: number;
  valueBoolean?: boolean;
  valueJson?: any;
}

