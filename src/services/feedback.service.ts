import { httpClientPrivate } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";
import { FeedbackSubject } from "@/types/feedback";

export type SendReminderRequest = {
  subjectId: string;
  momentId: string;
};

export type SendReminderResponse = {
  success: boolean;
  message?: string;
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

export const FeedbackService = {
  // Get feedback subjects (dashboard)
  getFeedbackSubjects: async (params?: {
    tab?: "ongoing" | "finished";
    search?: string;
    sort?: "plus_recent" | "plus_anciens";
    filter?: "tous" | "pendant_cours" | "fin_cours";
    alertsOnly?: boolean;
  }): Promise<FeedbackSubject[]> => {
    try {
      // const queryParams = new URLSearchParams();
      // if (params?.tab) queryParams.append("tab", params.tab);
      // if (params?.search) queryParams.append("search", params.search);
      // if (params?.sort) queryParams.append("sort", params.sort);
      // if (params?.filter) queryParams.append("filter", params.filter);
      // if (params?.alertsOnly) queryParams.append("alertsOnly", "true");
      // 
      // const response = await httpClientPrivate.get(
      //   `${ApiRoutes.FEEDBACK_SUBJECTS}?${queryParams.toString()}`
      // );
      // return response.data;
      
      // TODO: Implement in backend - GET /feedback/subjects?tab=ongoing&search=...&sort=...
      console.log("getFeedbackSubjects");
      return [];
    } catch (error) {
      console.error(`Error fetching feedback subjects: ${error}`);
      throw error;
    }
  },

  // Get feedback by subject and moment
  getFeedbackBySubject: async (
    subjectId: string,
    momentId: string
  ): Promise<FeedbackResponse> => {
    try {
      // const response = await httpClientPrivate.get(
      //   ApiRoutes.FEEDBACK_BY_SUBJECT(subjectId, momentId)
      // );
      // return response.data;
      
      // TODO: Implement in backend - GET /feedback/subjects/:subjectId/moments/:momentId
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error fetching feedback for subject ${subjectId}, moment ${momentId}: ${error}`);
      throw error;
    }
  },

  // Send reminder to students
  sendReminder: async (data: SendReminderRequest): Promise<SendReminderResponse> => {
    try {
      // const response = await httpClientPrivate.post(
      //   ApiRoutes.FEEDBACK_SEND_REMINDER(data.subjectId, data.momentId)
      // );
      // return response.data;
      
      // TODO: Implement in backend - POST /feedback/subjects/:subjectId/moments/:momentId/remind
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error sending reminder: ${error}`);
      throw error;
    }
  },

  // Get feedback subject by ID (for dashboard)
  getFeedbackSubjectById: async (subjectId: string): Promise<FeedbackSubject> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.FEEDBACK_SUBJECT_BY_ID(subjectId));
      // return response.data;
      
      // TODO: Implement in backend - GET /feedback/subjects/:subjectId
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error fetching feedback subject ${subjectId}: ${error}`);
      throw error;
    }
  },

  // Get QR code URL
  getQRCode: async (subjectId: string, momentId: string): Promise<{ qrCodeUrl: string }> => {
    try {
      // const response = await httpClientPrivate.get(
      //   ApiRoutes.FEEDBACK_QR_CODE(subjectId, momentId)
      // );
      // return response.data;
      
      // TODO: Implement in backend - GET /feedback/subjects/:subjectId/moments/:momentId/qr-code
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error fetching QR code: ${error}`);
      throw error;
    }
  },

  // Get form link
  getFormLink: async (subjectId: string, momentId: string): Promise<{ link: string }> => {
    try {
      // const response = await httpClientPrivate.get(
      //   ApiRoutes.FEEDBACK_FORM_LINK(subjectId, momentId)
      // );
      // return response.data;
      
      // TODO: Implement in backend - GET /feedback/subjects/:subjectId/moments/:momentId/form-link
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error fetching form link: ${error}`);
      throw error;
    }
  },

  // Send reminder from dashboard (without momentId - sends to all moments)
  sendReminderBySubject: async (subjectId: string): Promise<SendReminderResponse> => {
    try {
      // const response = await httpClientPrivate.post(
      //   ApiRoutes.FEEDBACK_SEND_REMINDER_BY_SUBJECT(subjectId)
      // );
      // return response.data;
      
      // TODO: Implement in backend - POST /feedback/subjects/:subjectId/remind
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error sending reminder for subject ${subjectId}: ${error}`);
      throw error;
    }
  },

  // Get full feedback summary
  getFeedbackSummary: async (subjectId: string): Promise<{ summary: string; fullSummary?: string }> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.FEEDBACK_SUMMARY(subjectId));
      // return response.data;
      
      // TODO: Implement in backend - GET /feedback/subjects/:subjectId/summary
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error fetching feedback summary for subject ${subjectId}: ${error}`);
      throw error;
    }
  },

  // Get all alerts for a subject
  getSubjectAlerts: async (subjectId: string): Promise<{ alerts: any[] }> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.FEEDBACK_ALERTS(subjectId));
      // return response.data;
      
      // TODO: Implement in backend - GET /feedback/subjects/:subjectId/alerts
      console.log("getSubjectAlerts", subjectId);
      return { alerts: [] };
    } catch (error) {
      console.error(`Error fetching alerts for subject ${subjectId}: ${error}`);
      throw error;
    }
  },

  // Comment on an alert
  commentOnAlert: async (subjectId: string, alertId: string, comment: string): Promise<{ success: boolean }> => {
    try {
      // const response = await httpClientPrivate.post(
      //   ApiRoutes.FEEDBACK_ALERT_COMMENT(subjectId, alertId),
      //   { comment }
      // );
      // return response.data;
      
      // TODO: Implement in backend - POST /feedback/subjects/:subjectId/alerts/:alertId/comment
      console.log("commentOnAlert", { subjectId, alertId, comment });
      return { success: true };
    } catch (error) {
      console.error(`Error commenting on alert: ${error}`);
      throw error;
    }
  },

  // Send message to students for an alert
  sendMessageForAlert: async (subjectId: string, alertId: string): Promise<{ success: boolean; message?: string }> => {
    try {
      // const response = await httpClientPrivate.post(
      //   ApiRoutes.FEEDBACK_ALERT_SEND_MESSAGE(subjectId, alertId)
      // );
      // return response.data;
      
      // TODO: Implement in backend - POST /feedback/subjects/:subjectId/alerts/:alertId/send-message
      console.log("sendMessageForAlert", { subjectId, alertId });
      return { success: true, message: "Message envoyé avec succès aux étudiants" };
    } catch (error) {
      console.error(`Error sending message for alert: ${error}`);
      throw error;
    }
  },

  // Mark alert as processed
  markAlertAsProcessed: async (subjectId: string, alertId: string, processed: boolean): Promise<{ success: boolean }> => {
    try {
      // const response = await httpClientPrivate.patch(
      //   ApiRoutes.FEEDBACK_ALERT_MARK_PROCESSED(subjectId, alertId),
      //   { processed }
      // );
      // return response.data;
      
      // TODO: Implement in backend - PATCH /feedback/subjects/:subjectId/alerts/:alertId/mark-processed
      console.log("markAlertAsProcessed", { subjectId, alertId, processed });
      return { success: true };
    } catch (error) {
      console.error(`Error marking alert as processed: ${error}`);
      throw error;
    }
  },
};
