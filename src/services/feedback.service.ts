import { httpClientPrivate } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";
import { FeedbackSubject } from "@/types/feedback";

export type SendReminderRequest = {
  subjectId: string;
  momentId: string;
};

export type SendReminderResponse = {
  success: boolean;
  message: string;
  totalQuizzes: number;
  remindedCount: number;
  newStudentsSentCount: number;
  alreadyRespondedCount: number;
  errors?: string[];
};

export type FeedbackResponse = {
  feedback: any; // TODO: Define proper feedback type
  stats: {
    received: number;
    total: number;
    visible?: number;
    hidden?: number;
  };
};

interface FeedbackSubjectResponse {
  id: string;
  subjectId: string;
  name: string;
  code: string;
  teacher: string;
  formType?: {
    id: string;
    name: string;
    description?: string;
  } | null;
  feedbackCount: number;
  score: number;
  alerts: Array<{
    id: string;
    type: "negative" | "positive";
    number: string;
    content: string;
    timestamp: string;
    isProcessed: boolean;
  }>;
  alertsCount: number;
  summary: string;
  fullSummary?: string;
  summaryMetadata?: {
    hasSummary: boolean;
    isStale: boolean;
    generatedAt: string | null;
    feedbackCountAtGeneration: number | null;
  };
  hasVisibleRetours: boolean;
}

interface BackendGetFeedbackSubjectsResponse {
  success: boolean;
  data: {
    subjects: FeedbackSubjectResponse[];
  };
}

interface BackendGetFeedbackBySubjectResponse {
  success: boolean;
  data: {
    momentId: string;
    subjectId: string;
    responses: Array<{
      id: string;
      submittedAt: string;
      answers: Array<{
        questionId: string;
        questionText: string;
        questionType: "stars" | "radio" | "checkbox" | "textarea";
        valueStars?: number | null;
        valueRadio?: string | null;
        valueCheckbox?: string[] | null;
        valueText?: string | null;
      }>;
    }>;
    totalResponses: number;
    visibleResponses: number;
    hiddenResponses: number;
  };
}

function mapBackendSubjectToFrontend(
  backendSubject: FeedbackSubjectResponse
): FeedbackSubject {
  return {
    id: backendSubject.id,
    subjectId: backendSubject.subjectId, // Mapper le vrai subjectId
    name: backendSubject.name,
    className: backendSubject.code,
    teacher: backendSubject.teacher,
    formType: backendSubject.formType?.id as "during" | "end" | undefined,
    feedbackCount: backendSubject.feedbackCount,
    score: backendSubject.score,
    alerts: backendSubject.alerts || [],
    alertsCount: backendSubject.alertsCount,
    summary: backendSubject.summary || "",
    fullSummary: backendSubject.fullSummary,
    summaryMetadata: backendSubject.summaryMetadata,
    trialInfo: "", // TODO: Calculer depuis subscription si disponible
    hasVisibleRetours: backendSubject.hasVisibleRetours,
  };
}

export const FeedbackService = {
  getFeedbackSubjects: async (
    params?: {
      tab?: "ongoing" | "finished";
      search?: string;
      sort?: "plus_recent" | "plus_anciens";
      filter?: "tous" | "pendant_cours" | "fin_cours";
      alertsOnly?: boolean;
    },
    organizationId?: string
  ): Promise<FeedbackSubject[]> => {
    try {
      const queryParams = new URLSearchParams();
      if (organizationId) queryParams.append("organizationId", organizationId);
      if (params?.tab) queryParams.append("tab", params.tab);
      if (params?.search) queryParams.append("search", params.search);
      if (params?.sort) queryParams.append("sort", params.sort);
      if (params?.filter) queryParams.append("filter", params.filter);
      if (params?.alertsOnly) queryParams.append("alertsOnly", "true");

      const response =
        await httpClientPrivate.get<BackendGetFeedbackSubjectsResponse>(
          `${ApiRoutes.FEEDBACK_SUBJECTS}?${queryParams.toString()}`
        );

      if (response.data.success && response.data.data?.subjects) {
        return response.data.data.subjects.map(mapBackendSubjectToFrontend);
      }

      return [];
    } catch (error) {
      console.error(`Error fetching feedback subjects: ${error}`);
      throw error;
    }
  },

  getFeedbackBySubject: async (
    subjectId: string,
    momentId: string,
    organizationId?: string
  ): Promise<FeedbackResponse> => {
    try {
      const url = organizationId
        ? `${ApiRoutes.FEEDBACK_BY_SUBJECT(
            subjectId,
            momentId
          )}?organizationId=${organizationId}`
        : ApiRoutes.FEEDBACK_BY_SUBJECT(subjectId, momentId);

      const response =
        await httpClientPrivate.get<BackendGetFeedbackBySubjectResponse>(url);

      if (response.data.success && response.data.data) {
        const data = response.data.data;
        return {
          feedback: data.responses,
          stats: {
            received: data.totalResponses,
            total: data.totalResponses,
            visible: data.visibleResponses,
            hidden: data.hiddenResponses,
          },
        };
      }

      throw new Error("Invalid response from backend");
    } catch (error) {
      console.error(
        `Error fetching feedback for subject ${subjectId}, moment ${momentId}: ${error}`
      );
      throw error;
    }
  },

  sendReminder: async (
    data: SendReminderRequest
  ): Promise<SendReminderResponse> => {
    try {
      const response = await httpClientPrivate.post<{
        success: boolean;
        data: SendReminderResponse;
      }>(ApiRoutes.FEEDBACK_SEND_REMINDER(data.subjectId, data.momentId));

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      throw new Error("Failed to send reminder");
    } catch (error) {
      console.error(`Error sending reminder: ${error}`);
      throw error;
    }
  },

  getFeedbackSubjectById: async (
    subjectId: string
  ): Promise<FeedbackSubject> => {
    try {
      const response = await httpClientPrivate.get<{
        success: boolean;
        data: { subject: FeedbackSubject };
      }>(ApiRoutes.FEEDBACK_SUBJECT_BY_ID(subjectId));

      if (response.data.success && response.data.data) {
        return response.data.data.subject;
      }
      throw new Error("Failed to fetch feedback subject");
    } catch (error) {
      console.error(`Error fetching feedback subject ${subjectId}: ${error}`);
      throw error;
    }
  },

  getQRCode: async (
    subjectId: string,
    momentId: string
  ): Promise<{ qrCodeUrl: string }> => {
    try {
      const response = await httpClientPrivate.get<{
        success: boolean;
        data: { qrCodeUrl: string };
      }>(ApiRoutes.FEEDBACK_QR_CODE(subjectId, momentId));

      if (response.data.success && response.data.data) {
        return { qrCodeUrl: response.data.data.qrCodeUrl };
      }

      throw new Error("Failed to fetch QR code");
    } catch (error) {
      console.error(`Error fetching QR code: ${error}`);
      throw error;
    }
  },

  getFormLink: async (
    subjectId: string,
    momentId: string
  ): Promise<{ link: string }> => {
    try {
      const response = await httpClientPrivate.get<{
        success: boolean;
        data: { link: string };
      }>(ApiRoutes.FEEDBACK_FORM_LINK(subjectId, momentId));

      if (response.data.success && response.data.data) {
        return { link: response.data.data.link };
      }

      throw new Error("Failed to fetch form link");
    } catch (error) {
      console.error(`Error fetching form link: ${error}`);
      throw error;
    }
  },

  sendReminderBySubject: async (
    subjectId: string
  ): Promise<SendReminderResponse> => {
    try {
      const response = await httpClientPrivate.post<{
        success: boolean;
        data: SendReminderResponse;
      }>(ApiRoutes.FEEDBACK_SEND_REMINDER_BY_SUBJECT(subjectId));

      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error("Failed to send reminder by subject");
    } catch (error) {
      console.error(
        `Error sending reminder for subject ${subjectId}: ${error}`
      );
      throw error;
    }
  },

  getFeedbackSummary: async (
    subjectId: string,
    organizationId?: string,
    formType?: "during" | "end",
    periodDays?: number
  ): Promise<{ summary: string; fullSummary?: string }> => {
    try {
      const queryParams = new URLSearchParams();
      if (organizationId) queryParams.append("organizationId", organizationId);
      if (formType) queryParams.append("formType", formType);
      if (periodDays) queryParams.append("periodDays", periodDays.toString());

      const response = await httpClientPrivate.get<{
        success: boolean;
        data: { summary: string; fullSummary?: string };
      }>(
        `${ApiRoutes.FEEDBACK_SUMMARY(subjectId)}${
          queryParams.toString() ? `?${queryParams.toString()}` : ""
        }`
      );

      if (response.data.success && response.data.data) {
        return {
          summary: response.data.data.summary,
          fullSummary: response.data.data.fullSummary,
        };
      }

      return { summary: "" };
    } catch (error) {
      console.error(
        `Error fetching feedback summary for subject ${subjectId}: ${error}`
      );
      // En cas d'erreur, retourner un résumé vide plutôt que de faire échouer
      return { summary: "" };
    }
  },

  getSubjectAlerts: async (
    subjectId: string,
    organizationId?: string
  ): Promise<{ alerts: any[] }> => {
    try {
      const queryParams = new URLSearchParams();
      if (organizationId) queryParams.append("organizationId", organizationId);

      const response = await httpClientPrivate.get<{
        success: boolean;
        data: { alerts: any[] };
      }>(
        `${ApiRoutes.FEEDBACK_ALERTS(subjectId)}${
          queryParams.toString() ? `?${queryParams.toString()}` : ""
        }`
      );

      if (response.data.success && response.data.data) {
        return { alerts: response.data.data.alerts };
      }

      return { alerts: [] };
    } catch (error) {
      console.error(`Error fetching alerts for subject ${subjectId}: ${error}`);
      // En cas d'erreur, retourner un tableau vide plutôt que de faire échouer
      return { alerts: [] };
    }
  },

  generateSubjectSummary: async (
    subjectId: string,
    params?: {
      organizationId?: string;
      formType?: "during" | "end";
      periodDays?: number;
    }
  ): Promise<{
    summary: string;
    fullSummary?: string;
    generatedAt: string;
    feedbackCountAtGeneration: number;
  }> => {
    try {
      const queryParams = new URLSearchParams();
      if (params?.organizationId)
        queryParams.append("organizationId", params.organizationId);
      if (params?.formType) queryParams.append("formType", params.formType);
      if (params?.periodDays)
        queryParams.append("periodDays", params.periodDays.toString());

      const response = await httpClientPrivate.post<{
        success: boolean;
        data: {
          summary: string;
          fullSummary?: string;
          generatedAt: string;
          feedbackCountAtGeneration: number;
        };
      }>(
        `${ApiRoutes.FEEDBACK_GENERATE_SUMMARY(subjectId)}${
          queryParams.toString() ? `?${queryParams.toString()}` : ""
        }`
      );

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      throw new Error("Failed to generate summary");
    } catch (error) {
      console.error(
        `Error generating summary for subject ${subjectId}: ${error}`
      );
      throw error;
    }
  },

  commentOnAlert: async (
    organizationId: string,
    subjectId: string,
    alertId: string,
    comment: string
  ): Promise<{ success: boolean }> => {
    try {
      const response = await httpClientPrivate.post<{
        success: boolean;
        data: { success: boolean };
      }>(ApiRoutes.FEEDBACK_ALERT_COMMENT(organizationId, subjectId, alertId), {
        comment,
      });

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      return { success: true };
    } catch (error) {
      console.error(`Error commenting on alert: ${error}`);
      throw error;
    }
  },

  getAlertComments: async (
    organizationId: string,
    subjectId: string,
    alertId: string
  ): Promise<{
    comments: Array<{
      id: string;
      alertId: string;
      subjectId: string;
      organizationId: string;
      userId: string;
      comment: string;
      createdAt: string;
      updatedAt: string;
    }>;
  }> => {
    try {
      const response = await httpClientPrivate.get<{
        success: boolean;
        data: {
          comments: Array<{
            id: string;
            alertId: string;
            subjectId: string;
            organizationId: string;
            userId: string;
            comment: string;
            createdAt: string;
            updatedAt: string;
          }>;
        };
      }>(ApiRoutes.FEEDBACK_ALERT_COMMENTS(organizationId, subjectId, alertId));

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      return { comments: [] };
    } catch (error) {
      console.error(`Error getting alert comments: ${error}`);
      throw error;
    }
  },

  sendMessageForAlert: async (
    organizationId: string,
    subjectId: string,
    alertId: string
  ): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await httpClientPrivate.post<{
        success: boolean;
        data: { success: boolean; message?: string };
      }>(
        ApiRoutes.FEEDBACK_ALERT_SEND_MESSAGE(
          organizationId,
          subjectId,
          alertId
        )
      );

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      return {
        success: true,
        message: "Message envoyé avec succès aux étudiants",
      };
    } catch (error) {
      console.error(`Error sending message for alert: ${error}`);
      throw error;
    }
  },

  markAlertAsProcessed: async (
    organizationId: string,
    subjectId: string,
    alertId: string,
    processed: boolean
  ): Promise<{ success: boolean }> => {
    try {
      const response = await httpClientPrivate.patch<{
        success: boolean;
        data: { success: boolean };
      }>(
        ApiRoutes.FEEDBACK_ALERT_MARK_PROCESSED(
          organizationId,
          subjectId,
          alertId
        ),
        {
          processed,
        }
      );

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      return { success: true };
    } catch (error) {
      console.error(`Error marking alert as processed: ${error}`);
      throw error;
    }
  },
};
