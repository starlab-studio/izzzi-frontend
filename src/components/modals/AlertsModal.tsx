"use client";

import * as React from "react";
import { AlertTriangle, MessageSquare, Mail, Check } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  number: string;
  content: string;
  timestamp: string;
  isProcessed: boolean;
}

interface AlertsModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  courseName?: string;
  courseCode?: string;
  teacherName?: string;
  alerts?: Alert[];
  showSuccessToast?: boolean;
  onComment?: (alertId: string) => void;
  onViewComments?: (alertId: string) => void;
  onSendMessage?: (alertId: string) => void;
  onMarkAsProcessed?: (alertId: string, processed: boolean) => void;
}

export function AlertsModal({
  open,
  onOpenChange,
  className,
  courseName = "UI Design",
  courseCode = "B3UI",
  teacherName = "Kathleen Alcini",
  alerts = [],
  showSuccessToast = false,
  onComment,
  onViewComments,
  onSendMessage,
  onMarkAsProcessed,
}: AlertsModalProps) {
  const [activeTab, setActiveTab] = React.useState<"unprocessed" | "processed">(
    "unprocessed"
  );
  const [localAlerts, setLocalAlerts] = React.useState<Alert[]>(alerts);

  React.useEffect(() => {
    setLocalAlerts(alerts);
  }, [alerts]);

  const processedAlerts = localAlerts.filter((a) => a.isProcessed);
  const unprocessedAlerts = localAlerts.filter((a) => !a.isProcessed);

  const alertsWithNumbers = localAlerts.map((alert) => {
    if (alert.isProcessed) {
      const index = processedAlerts.findIndex((a) => a.id === alert.id);
      return {
        ...alert,
        number: `Alerte ${index + 1}/${processedAlerts.length}`,
      };
    } else {
      const index = unprocessedAlerts.findIndex((a) => a.id === alert.id);
      return {
        ...alert,
        number: `Alerte ${index + 1}/${unprocessedAlerts.length}`,
      };
    }
  });

  const filteredAlerts = alertsWithNumbers.filter((alert) =>
    activeTab === "unprocessed" ? !alert.isProcessed : alert.isProcessed
  );

  const handleMarkAsProcessed = (alertId: string, processed: boolean) => {
    // Mise à jour optimiste de l'état local
    setLocalAlerts((prevAlerts) =>
      prevAlerts.map((alert) =>
        alert.id === alertId ? { ...alert, isProcessed: processed } : alert
      )
    );

    // Basculer automatiquement vers l'onglet "traitées" si on marque comme traitée
    if (processed && activeTab === "unprocessed") {
      setActiveTab("processed");
    }

    // Appeler le callback parent
    onMarkAsProcessed?.(alertId, processed);
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[733px] p-12 gap-7", className)}
    >
      <div className="flex items-center gap-4 mb-4">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Alertes
        </DialogTitle>
        <div className="flex items-center gap-2 px-4 py-4 border border-input-normal rounded-8px">
          <span className="text-[12px] font-bold font-content text-content">
            {courseName}
          </span>
          <div className="w-px h-[9px] bg-input-normal rotate-90" />
          <span className="text-[12px] font-content text-content">
            {courseCode}
          </span>
          <div className="w-px h-[9px] bg-input-normal rotate-90" />
          <span className="text-[12px] font-content text-content">
            {teacherName}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[14px] font-bold font-content text-content">
          {filteredAlerts.length} alertes disponibles
        </p>
        <div className="flex gap-2.5">
          <button
            onClick={() => setActiveTab("unprocessed")}
            className={cn(
              "text-base font-content text-content",
              activeTab === "unprocessed" && "underline"
            )}
          >
            Non traitées
          </button>
          <button
            onClick={() => setActiveTab("processed")}
            className={cn(
              "text-base font-content text-content",
              activeTab === "processed" && "underline"
            )}
          >
            traitées
          </button>
        </div>
      </div>

      <Separator className="bg-input-normal h-px my-6" />

      {showSuccessToast && (
        <div className="flex items-center gap-2 px-4 py-4 border border-tertiary rounded-8px bg-tertiary/20">
          <Check className="h-4 w-4 text-tertiary" />
          <p className="text-[12px] font-bold font-content text-tertiary">
            Message envoyé avec succès aux étudiants
          </p>
        </div>
      )}

      <div className="flex flex-col gap-6 h-[570px] overflow-y-auto overflow-x-hidden scrollbar-hide">
        {filteredAlerts.length === 0 ? (
          <div className="flex items-center justify-center h-[92px] text-base font-content text-content">
            {activeTab === "unprocessed"
              ? "Aucune alerte non traitée"
              : "Aucune alerte traitée"}
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className="relative border border-input-normal rounded-8px p-6 flex flex-col gap-6"
            >
              <div className="flex gap-4 items-center">
                <div className="flex items-center gap-2">
                  <div className="bg-primary-dark p-2 rounded-full">
                    <AlertTriangle className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-[12px] font-bold font-content text-content">
                    {alert.number}
                  </span>
                </div>
                <div
                  className={cn(
                    "px-4 py-1 rounded-full",
                    alert.isProcessed ? "bg-tertiary" : "bg-primary-dark"
                  )}
                >
                  <span className="text-[14px] font-bold font-content text-white">
                    {alert.isProcessed ? "traitée" : "à traiter"}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-base font-content text-content leading-normal max-w-[589px]">
                  {alert.content}
                </p>
                <p className="text-[10px] font-content text-content leading-normal">
                  {alert.timestamp}
                </p>
              </div>

              <div className="flex gap-4 items-center">
                <CustomButton
                  onClick={() => onComment?.(alert.id)}
                  className="flex items-center justify-center gap-7 px-[26px] py-3 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
                >
                  Commenter
                  <MessageSquare className="h-4 w-4" />
                </CustomButton>
                {onViewComments && (
                  <button
                    onClick={() => onViewComments(alert.id)}
                    className="flex items-center justify-center p-3 rounded-md border border-input-default hover:bg-gray-50 transition-colors"
                    title="Voir les commentaires"
                  >
                    <MessageSquare className="h-4 w-4 text-content" />
                  </button>
                )}
                <CustomButton
                  onClick={() => onSendMessage?.(alert.id)}
                  variant="outline"
                  className="flex items-center justify-center gap-7 px-[26px] py-3 bg-white border-input-default h-auto font-content text-base text-content"
                >
                  Envoyer un message aux étudiants
                  <Mail className="h-4 w-4" />
                </CustomButton>
              </div>

              <button
                onClick={() =>
                  handleMarkAsProcessed(alert.id, !alert.isProcessed)
                }
                className="absolute right-6 top-6 flex items-center gap-2"
              >
                <span className="text-[14px] font-content text-content">
                  Marqué comme traitée
                </span>
                <div
                  className={cn(
                    "w-[18px] h-[18px] rounded-full border border-content flex items-center justify-center transition-colors",
                    alert.isProcessed && "bg-white"
                  )}
                >
                  {alert.isProcessed && (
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
