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

export const QuizService = {
  /**
   * Récupère un quiz par son access token (pour le formulaire public)
   */
  async getQuizByAccessToken(accessToken: string): Promise<Quiz> {
    try {
      const response = await httpClientPublic.get(ApiRoutes.QUIZ_BY_ACCESS_TOKEN(accessToken));
      return response.data?.data || null;
    } catch (error) {
      console.error(`Error fetching quiz by access token ${accessToken}:`, error);
      throw error;
    }
  },
  /**
   * Récupère les quiz d'une matière
   */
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

  /**
   * Assigner une paire de templates à une matière
   */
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

  /**
   * Crée un nouveau template de quiz personnalisé
   */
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

  /**
   * Met à jour un quiz
   */
  async updateQuiz(quizId: number, data: Partial<QuizFormData>): Promise<Quiz> {
    const response = await httpClientPrivate.patch(ApiRoutes.QUIZ_UPDATE(quizId), data);
    return response.data;
  },

  /**
   * Vérifie si un quiz a déjà été répondu
   */
  async checkQuizResponseStatus(quizId: string): Promise<{ hasResponded: boolean; responseId: string | null }> {
    try {
      const response = await httpClientPublic.get(ApiRoutes.QUIZ_RESPONSE_STATUS(String(quizId)));
      return response.data?.data || { hasResponded: false, responseId: null };
    } catch (error) {
      console.error(`Error checking quiz response status for ${quizId}:`, error);
      throw error;
    }
  },

  /**
   * Soumet une réponse au quiz (formulaire public)
   */
  async submitQuiz(quizId: string | number, responses: QuizResponseType[]): Promise<SubmitQuizResponse> {
    const response = await httpClientPublic.post(ApiRoutes.QUIZ_SUBMIT(String(quizId)), { responses });
    return response.data;
  },

  /**
   * Supprime un quiz
   */
  async deleteQuiz(quizId: number): Promise<{ success: boolean }> {
    await httpClientPrivate.delete(ApiRoutes.QUIZ_DELETE(quizId));
    return { success: true };
  },

  /**
   * Réassigner une paire de templates à une matière
   */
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

  /**
   * Récupérer le lien et le QR code d'un quiz
   */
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

  /**
   * Télécharger le QR code d'un quiz
   */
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

  /**
   * Envoyer le questionnaire à tous les étudiants
   */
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

  /**
   * Relancer les étudiants n'ayant pas répondu
   */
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

  /**
   * Récupérer les statistiques d'un quiz
   */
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
};
