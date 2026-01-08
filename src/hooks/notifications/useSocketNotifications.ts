import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/contexts/SocketContext";
import { Notification } from "@/services/notifications.service";

export function useSocketNotifications() {
  const { socket, isConnected } = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket || !isConnected) {
      return;
    }

    const handleNewNotification = (notification: Notification) => {
      console.log("[Socket] New notification received:", notification);

      queryClient.setQueryData<{
        notifications: Notification[];
        unreadCount: number;
      }>(["notifications"], (oldData) => {
        if (!oldData) {
          return {
            notifications: [notification],
            unreadCount: 1,
          };
        }

        const exists = oldData.notifications.some(
          (n) => n.id === notification.id
        );
        if (exists) {
          return oldData;
        }

        return {
          notifications: [notification, ...oldData.notifications],
          unreadCount: oldData.unreadCount + (notification.isRead ? 0 : 1),
        };
      });
    };

    socket.on("notification:new", handleNewNotification);

    return () => {
      socket.off("notification:new", handleNewNotification);
    };
  }, [socket, isConnected, queryClient]);
}
