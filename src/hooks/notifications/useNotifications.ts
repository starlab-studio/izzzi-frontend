import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  NotificationsService,
  MarkAsReadRequest,
} from "@/services/notifications.service";
import { useSocket } from "@/contexts/SocketContext";
import { useSocketNotifications } from "./useSocketNotifications";

export const useNotifications = () => {
  const { isConnected } = useSocket();

  useSocketNotifications();

  return useQuery({
    queryKey: ["notifications"],
    queryFn: () => NotificationsService.getNotifications(),
    staleTime: 1000 * 60,
    refetchInterval: isConnected ? false : 1000 * 60 * 5,
  });
};

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MarkAsReadRequest) =>
      NotificationsService.markAsRead(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};

export const useMarkAllNotificationsAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => NotificationsService.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};
