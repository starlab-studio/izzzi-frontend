"use client";

import * as React from "react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { Separator } from "@/components/ui/separator";
import { Loader2, MessageSquare } from "lucide-react";

import {
  useAlertComments,
  type AlertComment,
} from "@/hooks/feedback/useAlertComments";

interface AlertCommentsModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  alertId: string | null;
  subjectId: string | null;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function AlertCommentsModal({
  open,
  onOpenChange,
  alertId,
  subjectId,
}: AlertCommentsModalProps) {
  const { data, isLoading, error } = useAlertComments(alertId, subjectId);

  const comments = data?.comments || [];

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className="sm:max-w-[600px] p-12 gap-7"
    >
      <div className="flex items-center gap-3 mb-4">
        <MessageSquare className="w-5 h-5 text-content" />
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Commentaires de l'alerte
        </DialogTitle>
      </div>

      <Separator className="bg-input-normal h-px mb-6" />

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-content" />
        </div>
      ) : error ? (
        <div className="flex items-center justify-center py-12 text-base font-content text-content">
          Erreur lors du chargement des commentaires
        </div>
      ) : comments.length === 0 ? (
        <div className="flex items-center justify-center py-12 text-base font-content text-content">
          Aucun commentaire pour cette alerte
        </div>
      ) : (
        <div className="flex flex-col gap-4 max-h-[500px] overflow-y-auto overflow-x-hidden scrollbar-hide">
          {comments.map((comment: AlertComment) => (
            <div
              key={comment.id}
              className="border border-input-normal rounded-8px p-4 flex flex-col gap-3"
            >
              <p className="text-base font-content text-content leading-normal whitespace-pre-wrap">
                {comment.comment}
              </p>
              <p className="text-[10px] font-content text-content/60">
                {formatDate(comment.createdAt)}
              </p>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
