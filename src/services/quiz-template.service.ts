import { httpClientPrivate } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";

export interface QuizTemplatePair {
  id: string;
  name: string;
  description: string | null;
  duringCourse: {
    id: string;
    name: string;
    type: "during_course";
    previewImageUrl: string | null;
    questionsCount: number;
  };
  afterCourse: {
    id: string;
    name: string;
    type: "after_course";
    previewImageUrl: string | null;
    questionsCount: number;
  };
}

export interface QuizTemplateQuestion {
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
}

export interface QuizTemplate {
  id: string;
  name: string;
  type: "during_course" | "after_course";
  description: string | null;
  previewImageUrl: string | null;
  questions: QuizTemplateQuestion[];
}

export const QuizTemplateService = {
  async getTemplatePairs(organizationId: string): Promise<QuizTemplatePair[]> {
    try {
      const response = await httpClientPrivate.get(ApiRoutes.QUIZ_TEMPLATE_PAIRS(organizationId));
      return response.data?.data?.pairs || [];
    } catch (error) {
      console.error("Error fetching quiz template pairs:", error);
      throw error;
    }
  },

  async getTemplateById(organizationId: string, templateId: string): Promise<QuizTemplate> {
    try {
      const response = await httpClientPrivate.get(ApiRoutes.QUIZ_TEMPLATE_BY_ID(organizationId, templateId));
      return response.data?.data || null;
    } catch (error) {
      console.error(`Error fetching quiz template ${templateId}:`, error);
      throw error;
    }
  },
};

