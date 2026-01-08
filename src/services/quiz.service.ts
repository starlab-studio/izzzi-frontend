import { httpClientPrivate, httpClientPublic } from '@/lib/axios/clients';
import { Quiz, QuizFormData, SubmitQuizResponse, QuizResponse as QuizResponseType, QuestionType } from '@/types/quiz';
import ApiRoutes from '@/constants/routes';

export interface QuizResponse {
  id: string;
  type: "during_course" | "after_course";
  status: "draft" | "active" | "closed";
  accessToken: string;
  publicUrl: string | null;
  qrCodeUrl: string | null;
  responseCount?: number;
  template: {
    id: string;
    name: string;
  };
}

export interface AssignQuizPairRequest {
  templatePairId: string;
}

export interface AssignQuizPairResponse {
  duringCourse: QuizResponse;
  afterCourse: QuizResponse;
}

export interface CreateQuizTemplatePairRequest {
  name: string;
  description?: string;
  duringCourseTemplate: {
    name: string;
    description?: string;
    questions: Array<{
      text: string;
      type: "stars" | "radio" | "checkbox" | "textarea";
      options?: string[];
      category: "global" | "course" | "instructor";
      orderIndex: number;
    }>;
  };
  afterCourseTemplate: {
    name: string;
    description?: string;
    questions: Array<{
      text: string;
      type: "stars" | "radio" | "checkbox" | "textarea";
      options?: string[];
      category: "global" | "course" | "instructor";
      orderIndex: number;
    }>;
  };
}

export interface CreateQuizTemplatePairResponse {
  id: string;
  name: string;
  description: string | null;
  duringCourseTemplateId: string;
  afterCourseTemplateId: string;
}

export const QuizService = {

  async getQuizByAccessToken(accessToken: string): Promise<Quiz> {
    try {
      const response = await httpClientPublic.get(ApiRoutes.QUIZ_BY_ACCESS_TOKEN(accessToken));
      return response.data?.data || null;
    } catch (error) {
      console.error(`Error fetching quiz by access token ${accessToken}:`, error);
      throw error;
    }
  },

  async getQuizzesBySubject(subjectId: string, organizationId: string): Promise<QuizResponse[]> {
    try {
      const response = await httpClientPrivate.get(
        `${ApiRoutes.QUIZ_BY_SUBJECT_NEW(subjectId)}?organizationId=${organizationId}`
      );
      return response.data?.data?.quizzes || [];
    } catch (error) {
      console.error(`Error fetching quizzes for subject ${subjectId}:`, error);
      throw error;
    }
  },


  async assignQuizPairToSubject(
    subjectId: string,
    data: AssignQuizPairRequest,
    organizationId: string,
  ): Promise<AssignQuizPairResponse> {
    try {
      const response = await httpClientPrivate.post(
        `${ApiRoutes.QUIZ_ASSIGN_TO_SUBJECT(subjectId)}?organizationId=${organizationId}`,
        data,
      );
      return response.data?.data || null;
    } catch (error) {
      console.error(`Error assigning quiz pair to subject ${subjectId}:`, error);
      throw error;
    }
  },


  async createQuiz(data: QuizFormData, organizationId: string): Promise<Quiz> {
    try {
      if (!organizationId) {
        throw new Error("Organization context required");
      }

      const mapQuestionType = (type: QuestionType): "stars" | "radio" | "checkbox" | "textarea" => {
        switch (type) {
          case "rating":
            return "stars";
          case "single_choice":
            return "radio";
          case "multiple_choice":
            return "checkbox";
          case "text":
            return "textarea";
          default:
            return "textarea";
        }
      };

      const requestData = {
        name: data.title,
        type: data.type,
        description: null,
        previewImageUrl: null,
        questions: data.questions.map((q, idx) => {
          const validationRules: {
            required?: boolean;
            min_length?: number;
            max_length?: number;
          } | null = (() => {
            if (!q.isRequired && q.type !== "text") {
              return null;
            }
            
            const rules: {
              required?: boolean;
              min_length?: number;
              max_length?: number;
            } = {};
            
            if (q.isRequired) {
              rules.required = true;
            }
            
            if (q.type === "text") {
              rules.max_length = 1000;
            }
            
            return Object.keys(rules).length > 0 ? rules : null;
          })();

          return {
            text: q.text,
            type: mapQuestionType(q.type),
            options: (q.type === "single_choice" || q.type === "multiple_choice") 
              ? (q.options?.map(opt => opt.label) || []) 
              : null,
            validationRules,
            orderIndex: idx + 1,
            category: q.category || "course",
          };
        }),
      };

      const response = await httpClientPrivate.post(
        ApiRoutes.QUIZ_TEMPLATE_CREATE(organizationId),
        requestData,
      );
      
      const template = response.data?.data;
      if (!template) {
        throw new Error("No template data returned");
      }

      return {
        id: template.id,
        type: template.type,
        status: 'draft',
        subject: {
          id: "template-subject-id",
          name: "Template Subject",
          class: {
            id: "template-class-id",
            name: "Template Class",
          },
          organization: {
            id: "template-org-id",
            name: "Template Organization",
          },
        },
        template: {
          id: template.id,
          name: template.name,
          questions: template.questions || [],
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        subjectId: 0, // Not applicable for templates
        classId: 0, // Not applicable for templates
        userId: 0, // Not applicable for templates
        questions: template.questions?.map((q: any, idx: number) => ({
          id: idx + 1,
          text: q.text,
          type: q.type === 'stars' ? 'rating' : q.type === 'radio' ? 'single_choice' : q.type === 'checkbox' ? 'multiple_choice' : 'text',
          options: q.options ? q.options.map((opt: string) => ({ id: opt, label: opt, value: opt.toLowerCase().replace(/\s+/g, '_') })) : undefined,
          orderIndex: q.orderIndex,
          isRequired: q.validationRules?.required || false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })) || [],
      };
    } catch (error) {
      console.error("Error creating quiz template:", error);
      throw error;
    }
  },


  async updateQuiz(quizId: number, data: Partial<QuizFormData>): Promise<Quiz> {
    const response = await httpClientPrivate.patch(ApiRoutes.QUIZ_UPDATE(quizId), data);
    return response.data;
  },


  async checkQuizResponseStatus(quizId: string): Promise<{ hasResponded: boolean; responseId: string | null }> {
    try {
      const response = await httpClientPublic.get(ApiRoutes.QUIZ_RESPONSE_STATUS(String(quizId)));
      return response.data?.data || { hasResponded: false, responseId: null };
    } catch (error) {
      console.error(`Error checking quiz response status for ${quizId}:`, error);
      throw error;
    }
  },


  async submitQuiz(quizId: string | number, responses: QuizResponseType[], studentToken?: string | null): Promise<SubmitQuizResponse> {
    const response = await httpClientPublic.post(ApiRoutes.QUIZ_SUBMIT(String(quizId)), { 
      responses,
      studentToken: studentToken || null,
    });
    return response.data;
  },


  async deleteQuiz(quizId: number): Promise<{ success: boolean }> {
    await httpClientPrivate.delete(ApiRoutes.QUIZ_DELETE(quizId));
    return { success: true };
  },


  async reassignQuizPairToSubject(
    subjectId: string,
    data: AssignQuizPairRequest,
    organizationId: string,
  ): Promise<AssignQuizPairResponse> {
    try {
      const response = await httpClientPrivate.put(
        `${ApiRoutes.QUIZ_REASSIGN_TO_SUBJECT(subjectId)}?organizationId=${organizationId}`,
        data,
      );
      return response.data?.data || null;
    } catch (error) {
      console.error(`Error reassigning quiz pair to subject ${subjectId}:`, error);
      throw error;
    }
  },


  async getQuizLink(quizId: string, organizationId: string): Promise<{ publicUrl: string; qrCodeUrl: string | null }> {
    try {
      const response = await httpClientPrivate.get(
        `${ApiRoutes.QUIZ_LINK(quizId)}?organizationId=${organizationId}`
      );
      return response.data?.data || { publicUrl: "", qrCodeUrl: null };
    } catch (error) {
      console.error(`Error fetching quiz link for ${quizId}:`, error);
      throw error;
    }
  },

  async downloadQuizQRCode(quizId: string, organizationId: string): Promise<void> {
    try {
      const linkData = await this.getQuizLink(quizId, organizationId);
      
      if (!linkData.qrCodeUrl) {
        throw new Error("QR code URL not available");
      }

      const response = await fetch(linkData.qrCodeUrl);
      if (!response.ok) {
        throw new Error("Failed to fetch QR code image");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `qrcode-quiz-${quizId}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error downloading QR code for ${quizId}:`, error);
      throw error;
    }
  },


  async sendQuizToStudents(quizId: string, organizationId: string): Promise<{ sentCount: number; alreadySentCount: number }> {
    try {
      const response = await httpClientPrivate.post(
        `${ApiRoutes.QUIZ_SEND(quizId)}?organizationId=${organizationId}`
      );
      return response.data?.data || null;
    } catch (error) {
      console.error(`Error sending quiz ${quizId} to students:`, error);
      throw error;
    }
  },


  async remindQuizToStudents(quizId: string, organizationId: string): Promise<{ remindedCount: number; newStudentsSentCount: number; alreadyRespondedCount: number; message?: string }> {
    try {
      const response = await httpClientPrivate.post(
        `${ApiRoutes.QUIZ_REMIND(quizId)}?organizationId=${organizationId}`
      );
      return response.data?.data || null;
    } catch (error) {
      console.error(`Error reminding students for quiz ${quizId}:`, error);
      throw error;
    }
  },


  async getQuizStatistics(quizId: string, organizationId: string): Promise<any> {
    try {
      const response = await httpClientPrivate.get(
        `/quizzes/${quizId}/statistics?organizationId=${organizationId}`
      );
      return response.data?.data || null;
    } catch (error) {
      console.error(`Error fetching statistics for quiz ${quizId}:`, error);
      throw error;
    }
  },

  async exportQuizStatistics(quizId: string, organizationId: string, format: "csv" | "xlsx" = "csv"): Promise<void> {
    try {
      const response = await httpClientPrivate.get(
        `/quizzes/${quizId}/export?organizationId=${organizationId}&format=${format}`,
        {
          responseType: "blob",
        }
      );

      const contentType = format === "xlsx" 
        ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        : "text/csv;charset=utf-8;";
      const blob = new Blob([response.data], { type: contentType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      const contentDisposition = response.headers["content-disposition"];
      const defaultExtension = format === "xlsx" ? "xlsx" : "csv";
      let filename = `retours_quiz_${quizId}.${defaultExtension}`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        if (filenameMatch && filenameMatch[1]) {
          filename = decodeURIComponent(filenameMatch[1].replace(/['"]/g, ""));
        }
      }

      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error exporting statistics for quiz ${quizId}:`, error);
      throw error;
    }
  },

  async createQuizTemplatePair(
    organizationId: string,
    data: CreateQuizTemplatePairRequest
  ): Promise<CreateQuizTemplatePairResponse> {
    try {
      const response = await httpClientPrivate.post(
        ApiRoutes.QUIZ_TEMPLATE_PAIRS(organizationId),
        data
      );
      return response.data?.data || null;
    } catch (error) {
      console.error("Error creating quiz template pair:", error);
      throw error;
    }
  },
};
