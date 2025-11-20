import { httpClientPrivate } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";

export type NotificationType = "negative" | "positive";

export interface Notification {
  id: string;
  type: NotificationType;
  courseName: string;
  teacherName: string;
  timestamp: string;
  isRead: boolean;
}

export type GetNotificationsResponse = {
  notifications: Notification[];
  unreadCount: number;
};

export type MarkAsReadRequest = {
  notificationId: string;
  read: boolean;
};

export type MarkAsReadResponse = {
  success: boolean;
  message?: string;
};

export const NotificationsService = {
  // Get all notifications
  getNotifications: async (): Promise<GetNotificationsResponse> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.NOTIFICATIONS);
      // return response.data;
      
      // TODO: Implement in backend - GET /notifications
      console.log("getNotifications");
      
      // Mock data for now
      return {
        notifications: [],
        unreadCount: 0,
      };
    } catch (error) {
      console.error(`Error fetching notifications: ${error}`);
      throw error;
    }
  },

  // Mark notification as read/unread
  markAsRead: async (data: MarkAsReadRequest): Promise<MarkAsReadResponse> => {
    try {
      // const response = await httpClientPrivate.patch(
      //   ApiRoutes.NOTIFICATION_MARK_READ(data.notificationId),
      //   { read: data.read }
      // );
      // return response.data;
      
      // TODO: Implement in backend - PATCH /notifications/:notificationId/mark-read
      console.log("markAsRead", data);
      return { success: true };
    } catch (error) {
      console.error(`Error marking notification as read: ${error}`);
      throw error;
    }
  },

  // Mark all notifications as read
  markAllAsRead: async (): Promise<MarkAsReadResponse> => {
    try {
      // const response = await httpClientPrivate.post(ApiRoutes.NOTIFICATIONS_MARK_ALL_READ);
      // return response.data;
      
      // TODO: Implement in backend - POST /notifications/mark-all-read
      console.log("markAllAsRead");
      return { success: true };
    } catch (error) {
      console.error(`Error marking all notifications as read: ${error}`);
      throw error;
    }
  },
};

