"use client";

import * as React from "react";
import { AlertTriangle, Heart, CheckCheck, Check } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type NotificationType = "negative" | "positive";

interface Notification {
  id: string;
  type: NotificationType;
  courseName: string;
  teacherName: string;
  timestamp: string;
  isRead: boolean;
}

interface NotificationsModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  notifications?: Notification[];
  onMarkAsRead?: (notificationId: string, read: boolean) => void;
  onMarkAllAsRead?: () => void;
}

export function NotificationsModal({
  open,
  onOpenChange,
  className,
  notifications = [],
  onMarkAsRead,
  onMarkAllAsRead,
}: NotificationsModalProps) {
  const [activeTab, setActiveTab] = React.useState<"unread" | "read">("unread");
  const [localNotifications, setLocalNotifications] =
    React.useState<Notification[]>(notifications);

  React.useEffect(() => {
    setLocalNotifications(notifications);
  }, [notifications]);

  const filteredNotifications = localNotifications.filter((notification) =>
    activeTab === "unread" ? !notification.isRead : notification.isRead
  );

  const handleMarkAsRead = (notificationId: string, read: boolean) => {
    setLocalNotifications((prevNotifications) =>
      prevNotifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: read }
          : notification
      )
    );

    onMarkAsRead?.(notificationId, read);
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[529px] p-12 gap-7", className)}
    >
      <div className="flex items-center justify-between">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Notifications
        </DialogTitle>
        <div className="flex gap-2.5">
          <button
            onClick={() => setActiveTab("unread")}
            className={cn(
              "text-base font-content text-content",
              activeTab === "unread" && "underline"
            )}
          >
            Non lues
          </button>
          <button
            onClick={() => setActiveTab("read")}
            className={cn(
              "text-base font-content text-content",
              activeTab === "read" && "underline"
            )}
          >
            Lues
          </button>
        </div>
      </div>

      <Separator className="bg-input-normal h-px my-6" />

      {activeTab === "unread" && filteredNotifications.length > 0 && (
        <button
          onClick={onMarkAllAsRead}
          className="flex items-center gap-2 pb-4"
        >
          <CheckCheck className="h-4 w-4 text-content" />
          <span className="text-base font-content text-content">
            Marquer comme lues
          </span>
        </button>
      )}

      <div className="flex flex-col gap-6 h-[570px] overflow-y-auto overflow-x-hidden scrollbar-hide">
        {filteredNotifications.length === 0 ? (
          <div className="flex items-center justify-center py-8 text-base font-content text-content">
            Aucune notification {activeTab === "unread" ? "non lue" : "lue"}
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className="flex items-start gap-4 relative"
            >
              <div
                className={cn(
                  "flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center",
                  notification.type === "negative"
                    ? "bg-primary-dark"
                    : "bg-tertiary"
                )}
              >
                {notification.type === "negative" ? (
                  <AlertTriangle className="h-4 w-4 text-white" />
                ) : (
                  <Heart className="h-4 w-4 text-white fill-white" />
                )}
              </div>

              <div className="flex-1 flex flex-col gap-2.5">
                <p className="text-base font-content text-content leading-normal">
                  Alerte{" "}
                  {notification.type === "negative" ? "négative" : "positive"}{" "}
                  détectée sur le cours{" "}
                  <span className="font-bold">{notification.courseName}</span>{" "}
                  de{" "}
                  <span className="font-bold">{notification.teacherName}</span>
                </p>
                <p className="text-[12px] font-content text-content opacity-30 leading-normal">
                  {notification.timestamp}
                </p>
              </div>

              <button
                onClick={() =>
                  handleMarkAsRead(notification.id, !notification.isRead)
                }
                className="flex-shrink-0"
              >
                <div
                  className={cn(
                    "w-[18px] h-[18px] rounded-full border border-content flex items-center justify-center transition-colors",
                    notification.isRead && "bg-white"
                  )}
                >
                  {notification.isRead && (
                    <Check className="h-2.5 w-2.5 text-content stroke-[3]" />
                  )}
                </div>
              </button>
            </div>
          ))
        )}
      </div>
    </Modal>
  );
}
