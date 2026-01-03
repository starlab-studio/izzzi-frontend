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
  getNotifications: async (): Promise<GetNotificationsResponse> => {
    try {
      const response = await httpClientPrivate.get<{
        success: boolean;
        data: GetNotificationsResponse;
      }>(ApiRoutes.NOTIFICATIONS);

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      return {
        notifications: [],
        unreadCount: 0,
      };
    } catch (error) {
      console.error(`Error fetching notifications: ${error}`);
      throw error;
    }
  },

  markAsRead: async (data: MarkAsReadRequest): Promise<MarkAsReadResponse> => {
    try {
      const response = await httpClientPrivate.patch<{
        success: boolean;
        data: MarkAsReadResponse;
      }>(ApiRoutes.NOTIFICATION_MARK_READ(data.notificationId), {
        read: data.read,
      });

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      return { success: true };
    } catch (error) {
      console.error(`Error marking notification as read: ${error}`);
      throw error;
    }
  },

  markAllAsRead: async (): Promise<MarkAsReadResponse> => {
    try {
      const response = await httpClientPrivate.post<{
        success: boolean;
        data: MarkAsReadResponse;
      }>(ApiRoutes.NOTIFICATIONS_MARK_ALL_READ);

      if (response.data.success && response.data.data) {
        return response.data.data;
      }

      return { success: true };
    } catch (error) {
      console.error(`Error marking all notifications as read: ${error}`);
      throw error;
    }
  },
};
